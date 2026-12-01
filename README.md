# WeatherPulse — Real-Time Weather Data Engineering & Quality Monitoring Pipeline

A cloud-deployed data engineering pipeline that collects real-time weather data, validates and transforms records, stores them in PostgreSQL, and provides interactive dashboards for pipeline monitoring, analytics, and data quality.

## Live Demo

- **Dashboard:** https://real-time-weather-data-engineering-pipeline.uthrathirulok.workers.dev
- **Backend API:** https://real-time-weather-data-engineering.onrender.com
- **API Documentation:** https://real-time-weather-data-engineering.onrender.com/docs

## Overview

WeatherPulse is an end-to-end data engineering project designed to automate weather data ingestion and monitor data reliability.

The pipeline retrieves weather data from the Open-Meteo API for multiple Indian cities, processes and validates the data, loads records into PostgreSQL, and tracks pipeline performance and data quality.

A modern React dashboard provides insights into weather conditions, pipeline executions, data quality metrics, and historical analytics.

## Architecture

Open-Meteo API → Extraction → Transformation & Validation → PostgreSQL → FastAPI → React Dashboard

- **Extraction:** Fetch weather data from an external API.
- **Transformation:** Validate, clean, and deduplicate incoming records.
- **Loading:** Store valid records in PostgreSQL.
- **Monitoring:** Track execution status, failures, duration, and data quality.
- **Analytics:** Analyze historical trends and pipeline performance.
- **Visualization:** Present insights through a web dashboard.

## Tech Stack

| Category | Technologies |
|---|---|
| Language | Python 3.11 |
| Data Processing | Pandas |
| Backend | FastAPI |
| Frontend | React, TypeScript, Vite |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| API Client | Axios |
| Visualization | Recharts |
| Scheduling | APScheduler |
| Containerization | Docker, Docker Compose |
| Cloud Database | Neon |
| Backend Hosting | Render |
| Frontend Hosting | Cloudflare Workers |
| Testing | Pytest |
| Version Control | Git, GitHub |

## Dashboard Preview

### Overview
![WeatherPulse Overview](screenshots/overview.png)

### Weather Data
![Weather Data Dashboard](screenshots/weather-data.png)

### Pipeline Monitor
![Pipeline Monitoring Dashboard](screenshots/pipeline-monitor.png)

### Data Analytics
![Weather Analytics Dashboard](screenshots/data-analytics.png)

### Data Quality
![Data Quality Dashboard](screenshots/data-quality.png)

## Features

- Automated weather data ingestion
- Multi-city weather monitoring
- Data validation and deduplication
- Rejected-record tracking
- PostgreSQL storage
- Scheduled pipeline execution
- Pipeline run monitoring
- Data quality metrics
- Anomaly detection and alerting
- Weather trends and historical analytics
- REST API built with FastAPI
- Interactive React dashboard
- Dockerized infrastructure
- Cloud deployment

## Monitored Cities

- Chennai
- Bengaluru
- Mumbai
- Delhi
- Hyderabad

## Dashboard Modules

- **Overview:** Pipeline health and current weather summary.
- **Weather Data:** City-level weather records and metrics.
- **Pipeline Monitor:** Execution status, run history, and performance.
- **Data Analytics:** Historical trends and analytical insights.
- **Data Quality:** Validation results, rejected records, and quality metrics.

## API Endpoints

| Endpoint | Description |
|---|---|
| `/health` | API health status |
| `/health/database` | Database connectivity |
| `/api/weather/latest` | Latest weather records |
| `/api/weather/cities` | City weather data |
| `/api/pipeline/runs` | Pipeline execution history |
| `/api/analytics/summary` | Analytics summary |

## Data Quality & Monitoring

The pipeline monitors:

- Missing and invalid values
- Duplicate records
- Rejected records
- Pipeline execution status
- Data quality score
- Execution duration
- Record extraction and insertion metrics
- Anomalies and operational alerts

## Project Structure

```text
real-time-weather-data-engineering-pipeline/
├── api/
│   └── main.py
├── src/
│   ├── extract.py
│   ├── transform.py
│   ├── load.py
│   ├── database.py
│   ├── logger.py
│   ├── monitoring.py
│   ├── scheduler.py
│   └── anomaly_detection.py
├── frontend/
│   ├── src/
│   ├── public/
│   ├── worker.ts
│   └── wrangler.jsonc
├── dashboard/
├── scripts/
│   └── backup_database.py
├── tests/
├── analytics/
├── docker-compose.yml
├── main.py
├── requirements.txt
└── README.md
```

## Running Locally

### 1. Clone the repository

```bash
git clone https://github.com/uthrathirulok/real-time-weather-data-engineering-pipeline.git
cd real-time-weather-data-engineering-pipeline
```

### 2. Create a virtual environment

```bash
python -m venv .venv311
```

Activate it in Windows PowerShell:

```powershell
.\.venv311\Scripts\Activate.ps1
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file and configure your database credentials and required environment settings.

**Never commit secrets or database credentials.**

### 5. Start the infrastructure

```bash
docker compose up -d db
```

### 6. Run the pipeline

```bash
python main.py
```

### 7. Start the backend

```bash
python -m uvicorn api.main:app --reload --port 8000
```

Backend API documentation:

http://localhost:8000/docs

### 8. Start the frontend

```powershell
cd frontend
npm install
npm run dev
```

## Future Improvements

- Advanced alerting and notifications
- Expanded city coverage
- Improved historical visualizations
- CI/CD automation
- More comprehensive API and integration testing
- Performance optimization for large datasets

## Author

**Uthra Thirulogasundar**

GitHub: [@uthrathirulok](https://github.com/uthrathirulok)

---

*Built as a hands-on project to explore data engineering, pipeline reliability, data quality monitoring, analytics, and cloud deployment.*