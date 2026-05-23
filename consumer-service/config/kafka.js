const { Kafka } = require('kafkajs');
require('dotenv').config({ path: '../.env' });

const kafka = new Kafka({
    clientId: 'consumer-' + (process.env.KAFKA_CLIENT_ID || 'api-monitoring-system'),
    brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
});

module.exports = kafka;
