import { useEffect, useState } from "react";
import api from "./api";
import type { WeatherCity } from "./types";

function DataQuality() {
    const [weatherData, setWeatherData] = useState<WeatherCity[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchData = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/api/weather/latest?limit=100");
            setWeatherData(response.data.data ?? []);
        } catch (err) {
            console.error("Failed to fetch data quality metrics:", err);
            setError("Unable to load data quality metrics.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (loading) {
        return <div className="analytics-loading">Loading data quality metrics...</div>;
    }

    if (error) {
        return <div className="analytics-error">{error}</div>;
    }

    const totalRecords = weatherData.length;

    const completeRecords = weatherData.filter(
        (record) =>
            record.city &&
            record.observation_time &&
            record.temperature_2m !== null &&
            record.relative_humidity_2m !== null &&
            record.wind_speed_10m !== null,
    ).length;

    const incompleteRecords = totalRecords - completeRecords;

    const completenessScore =
        totalRecords > 0 ? (completeRecords / totalRecords) * 100 : 0;

    const uniqueCities = new Set(weatherData.map((record) => record.city)).size;

    return (
        <div className="data-quality-page">
            <div className="data-quality-header">
                <h1>Data Quality</h1>
                <p>Monitor data completeness, validity, and reliability.</p>
            </div>

            <div className="data-quality-grid">
                <div className="data-quality-card">
                    <h3>Total Records</h3>
                    <p>{totalRecords}</p>
                </div>

                <div className="data-quality-card">
                    <h3>Complete Records</h3>
                    <p>{completeRecords}</p>
                </div>

                <div className="data-quality-card">
                    <h3>Incomplete Records</h3>
                    <p>{incompleteRecords}</p>
                </div>

                <div className="data-quality-card">
                    <h3>Completeness Score</h3>
                    <p>{completenessScore.toFixed(1)}%</p>
                </div>

                <div className="data-quality-card">
                    <h3>Cities Covered</h3>
                    <p>{uniqueCities}</p>
                </div>
            </div>
        </div>
    );
}

export default DataQuality;