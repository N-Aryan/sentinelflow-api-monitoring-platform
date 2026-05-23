# Real-Time API Monitoring & Incident Detection Platform

Backend system that monitors external APIs, streams monitoring events using Kafka, stores monitoring data in MySQL, and visualizes system metrics using Grafana.

## Features
- **API Monitoring**: Periodically monitors endpoints every 30 seconds.
- **Kafka Integration**: Streams event data (`endpoint`, `response_time`, `status_code`, `timestamp`) to Kafka topics.
- **Data Persistence**: Consumer service reads from Kafka and stores into MySQL.
- **Visualization**: Grafana dashboard showing metrics like response time trends and uptime history.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Kafka, MySQL, Zookeeper, and Grafana via Docker
```bash
docker-compose -f docker/docker-compose.yml up -d
```

### 3. Initialize Database
Connect to the MySQL instance (`localhost:3306`, user: `root`, pass: `root`) and run the queries found in:
- `database/schema.sql`
- `database/seed.sql`

### 4. Run the Platform

#### Start Monitoring Service
```bash
npm run start:monitor
```

#### Start Consumer Service
```bash
npm run start:consumer
```

### 5. Setup Grafana
1. Open http://localhost:3000 (username: `admin`, password: `admin`).
2. Add MySQL as a Datasource using `grafana/datasources/mysql-datasource.yaml` config logic.
3. Import Dashboard from `grafana/dashboards/api-monitor-dashboard.json`.
