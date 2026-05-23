const kafka = require('../config/kafka');
const { processEvent } = require('../services/eventProcessor');

const consumer = kafka.consumer({ groupId: 'monitoring-group' });

const startConsumer = async () => {
    try {
        await consumer.connect();
        console.log('[Kafka Consumer] connected.');
        
        const topic = process.env.KAFKA_TOPIC || 'api-monitor-events';
        await consumer.subscribe({ topic, fromBeginning: true });
        console.log(`[Kafka Consumer] Subscribed to topic: ${topic}`);

        await consumer.run({
            eachMessage: async ({ topic, partition, message }) => {
                const eventValue = message.value.toString();
                try {
                    const eventData = JSON.parse(eventValue);
                    console.log(`[Kafka Consumer] Received event from ${eventData.endpoint}`);
                    await processEvent(eventData);
                } catch (error) {
                    console.error('[Kafka Consumer] Error processing message:', error);
                }
            },
        });
    } catch (error) {
        console.error('[Kafka Consumer] Failed to start:', error);
    }
};

module.exports = {
    startConsumer
};
