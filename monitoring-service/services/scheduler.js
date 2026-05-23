const cron = require('node-cron');
const { monitorApi } = require('./apiMonitor');
const logger = require('../utils/logger');

// Hardcoded endpoints for demonstration. 
// Additional endpoints could be fetched from DB
const endpoints = [
    'https://api.github.com',
    'https://jsonplaceholder.typicode.com/posts/1',
    'https://httpstat.us/200',
    'https://httpstat.us/500', // To simulate error
    'https://httpstat.us/200?sleep=3000' // To simulate slow response
];

const startScheduler = () => {
    logger.info('Starting API monitoring scheduler... (every 30 seconds)');
    
    // cron string: every 30 seconds
    cron.schedule('*/30 * * * * *', async () => {
        logger.info('Running monitoring cycle...');
        
        // Map all requests to promises and execute concurrently
        const monitorPromises = endpoints.map(endpoint => monitorApi(endpoint));
        
        await Promise.allSettled(monitorPromises);
        logger.info('Monitoring cycle completed.');
    });
};

const addEndpointToMonitor = (url) => {
    if (!endpoints.includes(url)) {
        endpoints.push(url);
        return true;
    }
    return false;
};

const getMonitoredEndpoints = () => {
    return endpoints;
};

module.exports = {
    startScheduler,
    addEndpointToMonitor,
    getMonitoredEndpoints
};
