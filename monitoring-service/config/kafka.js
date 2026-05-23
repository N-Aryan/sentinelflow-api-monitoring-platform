const { Kafka } = require('kafkajs');
require('dotenv').config({ path: '../.env' });

const kafka = new Kafka({
    clientId: process.env.KAFKA_CLIENT_ID || 'api-monitoring-system',
    brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
    retry: {
        initialRetryTime: 100,
        retries: 8
    }
});

module.exports = kafka;
