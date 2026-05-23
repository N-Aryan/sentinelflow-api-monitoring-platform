const db = require('../config/db');

const processEvent = async (eventData) => {
    try {
        const { endpoint, response_time, status_code, timestamp } = eventData;
        
        // ensure timestamp handles potentially different formats
        let dbTimestamp;
        try {
             dbTimestamp = new Date(timestamp).toISOString().slice(0, 19).replace('T', ' ');
        } catch (e) {
            dbTimestamp = new Date().toISOString().slice(0, 19).replace('T', ' ');
        }
        
        const query = `
            INSERT INTO api_logs (endpoint, response_time, status_code, timestamp)
            VALUES (?, ?, ?, ?)
        `;
        
        await db.execute(query, [endpoint, response_time, status_code, dbTimestamp]);
        console.log(`[Processor] Inserted event for ${endpoint} to DB`);
    } catch (error) {
        console.error('[Processor] Error saving event to database', error);
    }
};

module.exports = {
    processEvent
};
