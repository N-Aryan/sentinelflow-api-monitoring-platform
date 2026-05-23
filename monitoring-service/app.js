const express = require('express');
const monitorRoutes = require('./routes/monitorRoutes');

const app = express();

app.use(express.json());

// Routes
app.use('/api/monitors', monitorRoutes);

// Health check
app.get('/health', (req, res) => res.status(200).json({ status: 'OK' }));

module.exports = app;
