const kafka = require('../config/kafka');
const logger = require('../utils/logger');

const producer = kafka.producer();

const connectProducer = async () => {
    try {
        await producer.connect();
        logger.info('Kafka Producer connected');
    } catch (error) {
        logger.error('Error connecting Kafka Producer', error);
    }
};

const sendMonitoringEvent = async (eventData) => {
    try {
        const topic = process.env.KAFKA_TOPIC || 'api-monitor-events';
        await producer.send({
            topic,
            messages: [
                { value: JSON.stringify(eventData) }
            ]
        });
        logger.info(`Event published to Kafka for ${eventData.endpoint}`);
    } catch (error) {
        logger.error('Failed to send event to Kafka', error);
    }
};

module.exports = {
    connectProducer,
    sendMonitoringEvent
};
