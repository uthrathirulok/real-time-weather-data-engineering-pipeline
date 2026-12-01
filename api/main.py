from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text

from src.database import get_database_engine

app = FastAPI(
    title="WeatherPulse API",
    description="API for the Real-Time Weather Data Engineering Pipeline",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:8787",
        "http://127.0.0.1:8787",
        "https://real-time-weather-data-engineering-pipeline.uthrathirulok.workers.dev",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "application": "WeatherPulse API",
        "status": "running",
        "docs": "/docs"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "WeatherPulse API"
    }


@app.get("/health/database")
def database_health():
    engine = None

    try:
        engine = get_database_engine()

        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "healthy",
            "database": "connected"
        }

    except Exception as error:
        raise HTTPException(
            status_code=503,
            detail=f"Database connection failed: {str(error)}"
        )

    finally:
        if engine is not None:
            engine.dispose()
@app.get("/api/weather/latest")
def get_latest_weather(limit: int = Query(default=10, ge=1, le=100)):
    engine = None

    try:
        engine = get_database_engine()

        with engine.connect() as connection:
            result = connection.execute(
                text("""
                    SELECT
                        city,
                        observation_time,
                        temperature_2m,
                        relative_humidity_2m,
                        apparent_temperature,
                        precipitation,
                        weather_code,
                        wind_speed_10m
                    FROM weather_records
                    ORDER BY observation_time DESC
                    LIMIT :limit
                """),
                {"limit": limit}
            )

            records = [dict(row) for row in result.mappings()]

        return {
            "count": len(records),
            "data": records
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to retrieve weather records: {str(error)}"
        )

    finally:
        if engine is not None:
            engine.dispose()
@app.get("/api/weather/cities")
def get_city_weather():
    engine = None

    try:
        engine = get_database_engine()

        with engine.connect() as connection:
            result = connection.execute(
                text("""
                    SELECT DISTINCT ON (city)
                        city,
                        observation_time,
                        temperature_2m,
                        relative_humidity_2m,
                        apparent_temperature,
                        precipitation,
                        weather_code,
                        wind_speed_10m
                    FROM weather_records
                    ORDER BY city, observation_time DESC
                """)
            )

            records = [dict(row) for row in result.mappings()]

        return {
            "count": len(records),
            "data": records
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to retrieve city weather: {str(error)}"
        )

    finally:
        if engine is not None:
            engine.dispose()
@app.get("/api/pipeline/runs")
def get_pipeline_runs(limit: int = Query(default=20, ge=1, le=100)):
    engine = None

    try:
        engine = get_database_engine()

        with engine.connect() as connection:
            result = connection.execute(
                text("""
                    SELECT
                        id,
                        started_at,
                        finished_at,
                        execution_duration_seconds,
                        records_extracted,
                        records_valid,
                        records_rejected,
                        records_inserted,
                        data_quality_score,
                        status,
                        error_message
                    FROM pipeline_runs
                    ORDER BY started_at DESC
                    LIMIT :limit
                """),
                {"limit": limit}
            )

            records = [dict(row) for row in result.mappings()]

        return {
            "count": len(records),
            "data": records
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to retrieve pipeline runs: {str(error)}"
        )

    finally:
        if engine is not None:
            engine.dispose()
@app.get("/api/analytics/summary")
def get_dashboard_summary():
    engine = None

    try:
        engine = get_database_engine()

        with engine.connect() as connection:
            weather_count = connection.execute(
                text("SELECT COUNT(*) FROM weather_records")
            ).scalar()

            pipeline_stats = connection.execute(
                text("""
                    SELECT
                        COUNT(*) AS total_runs,
                        COUNT(*) FILTER (WHERE status = 'SUCCESS') AS successful_runs,
                        COUNT(*) FILTER (WHERE status = 'FAILED') AS failed_runs,
                        COALESCE(SUM(records_rejected), 0) AS total_rejected,
                        (
                            SELECT data_quality_score
                            FROM pipeline_runs
                            ORDER BY started_at DESC
                            LIMIT 1
                        ) AS latest_quality_score
                    FROM pipeline_runs
                """)
            ).mappings().first()

        return {
            "total_weather_records": weather_count,
            "total_pipeline_runs": pipeline_stats["total_runs"],
            "successful_runs": pipeline_stats["successful_runs"],
            "failed_runs": pipeline_stats["failed_runs"],
            "total_rejected_records": pipeline_stats["total_rejected"],
            "latest_quality_score": pipeline_stats["latest_quality_score"]
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to retrieve analytics summary: {str(error)}"
        )

    finally:
        if engine is not None:
            engine.dispose()