const express = require('express');
const router = express.Router();
const { addEndpointToMonitor, getMonitoredEndpoints } = require('../services/scheduler');

// Get all currently monitored endpoints
router.get('/', (req, res) => {
    const endpoints = getMonitoredEndpoints();
    res.json({ endpoints });
});

// Add a new endpoint to monitor
router.post('/', (req, res) => {
    const { url } = req.body;
    if (!url) {
        return res.status(400).json({ error: 'URL is required' });
    }

    const added = addEndpointToMonitor(url);
    if (added) {
        res.status(201).json({ message: 'Endpoint added for monitoring', url });
    } else {
        res.status(409).json({ message: 'Endpoint is already being monitored' });
    }
});

module.exports = router;
