require('dotenv').config({ path: '../.env' });

const app = require('./app');
const { startScheduler } = require('./services/scheduler');
const { connectProducer } = require('./producers/kafkaProducer');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 3000;

// Health check route (important for deployment)
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        service: 'Real-Time API Monitoring Platform',
        timestamp: new Date()
    });
});

const startServer = async () => {
    try {
        // Connect Kafka producer
        await connectProducer();
        logger.info("Kafka producer connected");

        // Start monitoring scheduler
        startScheduler();
        logger.info("Monitoring scheduler started");

    } catch (error) {
        logger.error("Kafka connection failed. Starting server without Kafka.");
    }

    // Start Express server
    app.listen(PORT, () => {
        logger.info(`Monitoring service running on port ${PORT}`);
    });
};

startServer();