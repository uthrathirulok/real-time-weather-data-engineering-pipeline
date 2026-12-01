# Real-Time Weather Data Engineering & Quality Monitoring Pipeline

A production-style data engineering project that collects real-time weather data from multiple cities, processes and validates records, stores them in PostgreSQL, and monitors pipeline execution, reliability, anomalies, and data quality through a modern web dashboard.

The project combines a Python ETL pipeline with a FastAPI backend and a React + TypeScript frontend called **WeatherPulse**.

---

## Project Overview

WeatherPulse is an end-to-end data engineering and monitoring system designed to demonstrate automated data ingestion, data quality validation, database management, pipeline observability, and dashboard development.

Weather data is collected from the Open-Meteo API, processed through a Python ETL pipeline, validated against quality rules, and stored in PostgreSQL. The system tracks pipeline executions and exposes operational metrics through a REST API and an interactive dashboard.

### Key Features

- Real-time weather data ingestion from Open-Meteo
- Automated multi-city data collection
- ETL pipeline built with Python
- Data transformation, validation, and duplicate detection
- Rejected-record tracking with rejection reasons
- PostgreSQL database storage
- Scheduled pipeline execution
- Pipeline run history and monitoring
- Failure logging, alerts, and anomaly detection
- Data quality metrics and analytics
- FastAPI REST backend
- React + TypeScript dashboard
- Interactive charts and analytics using Recharts
- Docker-based database and service management
- Database backup and recovery validation
- Automated unit testing with pytest

---

## Technology Stack

| Category | Technologies |
|---|---|
| Programming | Python 3.11 |
| Data Processing | Pandas |
| API Integration | Requests, Open-Meteo API |
| Backend | FastAPI, Uvicorn |
| Frontend | React 19, TypeScript |
| Frontend Tooling | Vite |
| HTTP Client | Axios |
| Visualization | Recharts |
| Icons | Lucide React |
| Database | PostgreSQL 16 |
| Database Integration | SQLAlchemy, Psycopg |
| Scheduling | APScheduler |
| Monitoring & Logging | Python logging, custom monitoring, anomaly detection |
| Testing | Pytest |
| Containers | Docker, Docker Compose |
| Code Quality | ESLint, Prettier |
| Version Control | Git, GitHub |

---

## Architecture

```mermaid
flowchart TD
    A[Open-Meteo Weather API] --> B[Python Data Extraction]
    B --> C[Transformation and Validation]
    C --> D{Data Quality Check}
    D -->|Valid Records| E[PostgreSQL]
    D -->|Rejected Records| F[Rejected Records Table]
    E --> G[FastAPI REST API]
    E --> H[Pipeline Monitoring]
    H --> I[Run History and Anomaly Detection]
    G --> J[WeatherPulse React Dashboard]
    I --> J
    K[APScheduler] --> B
    E --> L[Database Backup and Recovery]
```

---

## Pipeline Workflow

1. **Extraction** – Fetch weather data from Open-Meteo for Chennai, Bengaluru, Mumbai, Delhi, and Hyderabad.
2. **Transformation** – Normalize, clean, and prepare extracted data.
3. **Validation** – Apply data quality rules to identify valid and invalid records.
4. **Duplicate Detection** – Prevent duplicate records based on city and observation timestamp.
5. **Loading** – Insert validated records into PostgreSQL.
6. **Rejection Handling** – Store invalid records separately with rejection reasons.
7. **Monitoring** – Record execution status, duration, quality metrics, and pipeline errors.
8. **Anomaly Detection** – Monitor pipeline performance and data quality against configured thresholds.
9. **Visualization** – Display weather information, pipeline statistics, analytics, and quality metrics through WeatherPulse.
10. **Scheduling** – Execute data collection automatically at configured intervals.

---

## WeatherPulse Dashboard

WeatherPulse is the modern web interface built with React and TypeScript, connected to the FastAPI backend.

### Dashboard Modules

| Module | Description |
|---|---|
| Overview | Pipeline summary, system health, and weather overview |
| Weather Data | City-level weather records with searchable data |
| Pipeline Monitor | Execution history, success/failure metrics, duration, and quality |
| Data Analytics | Weather trends, city comparisons, and interactive charts |
| Data Quality | Quality metrics, validation results, and rejected-data monitoring |

### Frontend Highlights

- Modern dark-themed interface
- Sidebar navigation
- Responsive dashboard layout
- Metric cards
- Interactive charts
- Weather data tables
- Pipeline execution history
- Data quality indicators
- API-driven data updates

---

## Data Quality & Validation

Incoming weather records are checked against validation rules before loading into the database.

| Field | Validation |
|---|---|
| City | Must be a valid, non-empty value |
| Latitude | Between -90 and 90 |
| Longitude | Between -180 and 180 |
| Observation Time | Must be a valid timestamp |
| Temperature | Within configured valid range |
| Relative Humidity | 0–100% |
| Apparent Temperature | Within configured valid range |
| Precipitation | Non-negative and within configured limit |
| Weather Code | Valid numeric weather code |
| Wind Speed | Non-negative and within configured limit |

Invalid records are rejected and saved separately along with their validation reason.

### Data Quality Score

The pipeline calculates a quality score based on the percentage of valid records after duplicate removal.

`Data Quality Score = (Valid Records / Records After Deduplication) × 100`

---

## Database Schema

The project uses PostgreSQL with the following primary tables.

### 1. weather_records

Stores successfully validated weather records.

- Record ID
- City
- Latitude and longitude
- Observation timestamp
- Temperature
- Relative humidity
- Apparent temperature
- Precipitation
- Weather code
- Wind speed
- Record creation timestamp

A unique constraint on city and observation time helps prevent duplicate records.

### 2. rejected_weather_records

Stores records that fail data quality validation.

- Weather fields
- Rejection reason
- Rejection timestamp

### 3. pipeline_runs

Stores pipeline execution information.

- Run ID
- Start and end timestamps
- Execution duration
- Extracted record count
- Valid record count
- Rejected record count
- Inserted record count
- Data quality score
- Execution status
- Error information

---

## API Endpoints

The FastAPI backend provides REST endpoints for health checks, weather records, pipeline execution history, and analytics.

| Endpoint | Description |
|---|---|
| `GET /health` | API health status |
| `GET /health/database` | Database connection health |
| `GET /api/weather/latest` | Retrieve latest weather records |
| `GET /api/weather/cities` | Retrieve weather data grouped by city |
| `GET /api/pipeline/runs` | Retrieve pipeline execution history |
| `GET /api/analytics/summary` | Retrieve dashboard analytics summary |

Interactive API documentation is available through Swagger UI:

`http://127.0.0.1:8000/docs`

---

## Project Structure

```text
real-time-data-engineering-pipeline/
│
├── api/
│   └── main.py
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── WeatherData.tsx
│   │   ├── PipelineMonitor.tsx
│   │   ├── DataAnalytics.tsx
│   │   ├── DataQuality.tsx
│   │   └── ...
│   ├── package.json
│   └── vite.config.ts
│
├── dashboard/
│   └── app.py
│
├── src/
│   ├── extract.py
│   ├── transform.py
│   ├── load.py
│   ├── database.py
│   ├── logger.py
│   ├── monitoring.py
│   ├── scheduler.py
│   └── anomaly_detection.py
│
├── sql/
│   ├── schema.sql
│   └── analytics/
│
├── scripts/
│   └── backup_database.py
│
├── tests/
│
├── screenshots/
│
├── main.py
├── scheduler.py
├── docker-compose.yml
├── requirements.txt
├── requirements.in
├── README.md
└── .gitignore
```

---

## Installation & Setup

### Prerequisites

- Python 3.11
- Node.js 22+
- npm
- Docker Desktop
- Git
- PostgreSQL tools (if using local PostgreSQL outside Docker)

### 1. Clone the Repository

```bash
git clone https://github.com/uthrathirulok/real-time-weather-data-engineering-pipeline.git
cd real-time-data-engineering-pipeline
```

### 2. Setup Python Environment

```powershell
python -m venv .venv311
```

Activate the virtual environment:

```powershell
.\.venv311\Scripts\Activate.ps1
```

Install dependencies:

```powershell
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file in the project root and configure the database credentials and application settings required by the project.

Never commit `.env` files or credentials to GitHub.

For local Docker development, keep using the `DB_HOST`, `DB_PORT`, `DB_NAME`,
`DB_USER`, and `DB_PASSWORD` settings shown in `.env.example`. For a hosted
PostgreSQL provider such as Neon, set `DATABASE_URL` to the provider's
PostgreSQL connection URL in the deployment environment or secret manager.
When `DATABASE_URL` is set, the application uses it instead of the individual
`DB_*` settings; otherwise, the existing local configuration is used. Keep
provider credentials out of committed files.

### 4. Start Docker Services

Start the PostgreSQL database and supporting services:

```powershell
docker compose up -d
```

Verify the containers:

```powershell
docker compose ps
```

### 5. Run the ETL Pipeline

From the project root, execute:

```powershell
python main.py
```

The pipeline will fetch weather data, validate and transform records, load data into PostgreSQL, and record monitoring metrics.

### 6. Start the FastAPI Backend

In a separate terminal, from the project root:

```powershell
.\.venv311\Scripts\python.exe -m uvicorn api.main:app --reload --port 8000
```

Backend URL:

`http://127.0.0.1:8000`

Swagger documentation:

`http://127.0.0.1:8000/docs`

### 7. Start the WeatherPulse Frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the frontend in your browser:

`http://localhost:5173`

---

## Running the Scheduler

The pipeline supports automated execution using APScheduler.

Run the scheduler using:

```powershell
python scheduler.py
```

The scheduler executes the pipeline at its configured interval.

---

## Testing

The project includes automated tests for core pipeline functionality.

Test modules cover:

- Database operations
- API extraction and retries
- Data loading
- Logging
- Main pipeline execution
- Monitoring
- Scheduling
- Data transformation and validation

Run tests from the project root:

```powershell
pytest -v
```

---

## Monitoring & Reliability

The project incorporates several reliability mechanisms:

- API retries for transient failures
- HTTP error handling
- Data validation
- Duplicate prevention
- Database transaction handling
- Pipeline execution logging
- Success and failure monitoring
- Rejected-record tracking
- Data quality metrics
- Anomaly detection thresholds
- Scheduled execution
- Backup verification
- Recovery testing

---

## Database Backup & Recovery

The project includes a database backup utility:

```powershell
.\.venv311\Scripts\python.exe scripts/backup_database.py
```

Backups use PostgreSQL dump functionality and include validation and checksum verification.

The backup process is designed to support recovery testing and data integrity checks.

---

## Screenshots

Screenshots of the WeatherPulse dashboard can be added to the `screenshots/` folder.

Suggested screenshots:

- `screenshots/overview.png`
- `screenshots/weather_data.png`
- `screenshots/pipeline_monitor.png`
- `screenshots/data_analytics.png`
- `screenshots/data_quality.png`

Example:

```markdown
![WeatherPulse Overview](screenshots/overview.png)
```

---

## Future Improvements

- Cloud deployment
- CI/CD integration
- Advanced alerting integrations
- Expanded city coverage
- Historical weather trend forecasting
- Improved dashboard filtering
- Role-based authentication
- Infrastructure monitoring

---

## Author

**Uthra Thirulogasundar**

GitHub: [uthrathirulok](https://github.com/uthrathirulok)

Project Repository: [Real-Time Weather Data Engineering & Quality Monitoring Pipeline](https://github.com/uthrathirulok/real-time-weather-data-engineering-pipeline)