require('dotenv').config({ path: '../.env' });
const { startConsumer } = require('./consumers/kafkaConsumer');

const startService = async () => {
    console.log('Starting Consumer Service...');
    await startConsumer();
};

startService();
