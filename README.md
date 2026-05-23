# SentinelFlow – Real-Time API Monitoring & Incident Detection Platform

SentinelFlow is a backend monitoring platform that tracks external API health in real time, streams monitoring events through Kafka, persists results in MySQL, and visualizes operational metrics using Grafana.

The system is designed to demonstrate event-driven backend architecture, distributed monitoring workflows, asynchronous data processing, and observability for API reliability.

---

## Overview

Modern backend systems depend on multiple internal and external APIs. If one API becomes slow, unavailable, or starts returning errors, teams need fast visibility into the issue.

SentinelFlow solves this by continuously monitoring configured API endpoints and converting every API check into an event stream. These events are processed asynchronously, stored for historical analysis, and visualized through Grafana dashboards.

---

## Key Features

- **Real-Time API Monitoring**  
  Periodically monitors configured endpoints and records response time, status code, uptime, and failure states.

- **Kafka-Based Event Streaming**  
  Monitoring events are published to Kafka topics for asynchronous processing and decoupled service communication.

- **Consumer-Based Processing**  
  A separate consumer service reads events from Kafka and persists monitoring records into the database.

- **SQL-Based Persistence**  
  Stores API health data, response times, status codes, timestamps, and monitoring history in MySQL.

- **Grafana Dashboards**  
  Visualizes API latency trends, uptime history, status codes, and service reliability metrics.

- **Dockerized Infrastructure**  
  Kafka, Zookeeper, MySQL, and Grafana are managed through Docker Compose for easier local setup.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend Runtime | Node.js |
| Event Streaming | Apache Kafka |
| Message Broker Support | Zookeeper |
| Database | MySQL |
| Visualization | Grafana |
| Infrastructure | Docker, Docker Compose |
| Language | JavaScript |

---

## System Architecture

```text
Configured API Endpoints
        |
        v
Monitoring Service
        |
        | Publishes API health events
        v
Kafka Topic
        |
        | Consumes monitoring events
        v
Consumer Service
        |
        | Stores processed records
        v
MySQL Database
        |
        | Reads metrics
        v
Grafana Dashboard
````

---

## Event Flow

1. The monitoring service periodically checks configured API endpoints.
2. For every API check, it captures:

   * endpoint URL
   * response time
   * HTTP status code
   * timestamp
   * availability status
3. The monitoring service publishes this data as an event to Kafka.
4. The consumer service reads events from Kafka.
5. The consumer stores processed monitoring records in MySQL.
6. Grafana reads from MySQL and displays API reliability metrics.

---

## Project Structure

```text
sentinelflow-api-monitoring-platform/
│
├── consumer-service/        # Kafka consumer service
├── monitoring-service/      # API monitoring and event producer service
├── database/                # SQL schema and seed files
├── docker/                  # Docker Compose setup
├── grafana/                 # Grafana dashboards and datasource configs
├── scripts/                 # Utility scripts
├── package.json
├── package-lock.json
└── README.md
```

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/N-Aryan/sentinelflow-api-monitoring-platform.git
cd sentinelflow-api-monitoring-platform
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Start Infrastructure

Run Kafka, Zookeeper, MySQL, and Grafana using Docker Compose:

```bash
docker-compose -f docker/docker-compose.yml up -d
```

---

### 4. Initialize the Database

Connect to the MySQL container using:

```text
Host: localhost
Port: 3306
User: root
Password: root
```

Then run the SQL files:

```text
database/schema.sql
database/seed.sql
```

---

### 5. Start the Monitoring Service

```bash
npm run start:monitor
```

This service monitors configured API endpoints and publishes monitoring events to Kafka.

---

### 6. Start the Consumer Service

Open another terminal and run:

```bash
npm run start:consumer
```

This service consumes Kafka events and stores processed monitoring records in MySQL.

---

### 7. Open Grafana

Visit:

```text
http://localhost:3000
```

Default credentials:

```text
Username: admin
Password: admin
```

Add MySQL as a data source and import the dashboard from:

```text
grafana/dashboards/api-monitor-dashboard.json
```

---

## Example Monitoring Event

```json
{
  "endpoint": "https://api.example.com/health",
  "response_time": 184,
  "status_code": 200,
  "status": "UP",
  "timestamp": "2026-05-24T10:30:00.000Z"
}
```

---

## Use Cases

* API health monitoring
* Incident detection
* Service uptime tracking
* Latency trend analysis
* Backend observability
* Event-driven monitoring pipelines
* Distributed systems learning

---

## Why This Project Matters

This project demonstrates backend engineering concepts commonly used in production systems:

* asynchronous event processing
* service decoupling using Kafka
* monitoring and observability
* SQL-based analytics storage
* Dockerized infrastructure
* real-time operational dashboards

It is especially relevant for backend, data engineering, platform engineering, and infrastructure-focused roles.

---

## Future Improvements

Planned improvements include:

* Redis-based live counters and caching
* retry and dead-letter queue handling for failed events
* alerting service for high latency and repeated failures
* Slack/email notification integration
* anomaly detection for unusual traffic spikes
* service-level incident classification
* Prometheus metrics integration
* deployment on cloud infrastructure

---

## Author

**Aryan Narang**

* GitHub: [N-Aryan](https://github.com/N-Aryan)
* LinkedIn: [Aryan Narang](https://www.linkedin.com/in/aryan-narang-cs/)
* LeetCode: [cmonaryan](https://leetcode.com/cmonaryan)

---

## License

This project is built for learning, portfolio, and backend systems demonstration purposes.

```
```
