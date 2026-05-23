CREATE DATABASE IF NOT EXISTS monitoring_db;

USE monitoring_db;

CREATE TABLE IF NOT EXISTS api_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    endpoint VARCHAR(255),
    response_time INT,
    status_code INT,
    timestamp DATETIME
);
