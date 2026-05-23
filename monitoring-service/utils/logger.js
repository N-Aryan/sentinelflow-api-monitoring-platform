const fs = require('fs');
const path = require('path');

const logsDir = path.join(__dirname, '../../logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
}

const logFile = path.join(logsDir, 'monitoring.log');

const logger = {
    info: (message) => {
        const logData = `[INFO] ${new Date().toISOString()} - ${message}\n`;
        fs.appendFileSync(logFile, logData);
        console.log(logData.trim());
    },
    error: (message, err) => {
        const logData = `[ERROR] ${new Date().toISOString()} - ${message} - ${err ? err.message : ''}\n`;
        fs.appendFileSync(logFile, logData);
        console.error(logData.trim());
    },
    warn: (message) => {
        const logData = `[WARN] ${new Date().toISOString()} - ${message}\n`;
        fs.appendFileSync(logFile, logData);
        console.warn(logData.trim());
    }
};

module.exports = logger;
