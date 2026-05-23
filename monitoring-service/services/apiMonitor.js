const axios = require('axios');
const logger = require('../utils/logger');
const { detectSlowResponse } = require('../utils/responseAnalyzer');
const { sendMonitoringEvent } = require('../producers/kafkaProducer');

const monitorApi = async (endpoint) => {
    const startTime = Date.now();
    let responseTime = 0;
    let statusCode = 500;

    try {
        const response = await axios.get(endpoint, { timeout: 10000 });
        statusCode = response.status;
        responseTime = Date.now() - startTime;
    } catch (error) {
        responseTime = Date.now() - startTime;
        if (error.response) {
            statusCode = error.response.status;
        } else {
            // Net work error or timeout
            statusCode = error.code === 'ECONNABORTED' ? 408 : 503; 
        }
    }

    const event = {
        endpoint,
        response_time: responseTime,
        status_code: statusCode,
        timestamp: new Date().toISOString()
    };

    if (detectSlowResponse(responseTime)) {
        logger.warn(`Slow response detected for ${endpoint}: ${responseTime}ms`);
    }

    if (statusCode >= 400) {
        logger.error(`API Error for ${endpoint}: Status ${statusCode}`);
    }

    // Send to Kafka
    await sendMonitoringEvent(event);
};

module.exports = {
    monitorApi
};
