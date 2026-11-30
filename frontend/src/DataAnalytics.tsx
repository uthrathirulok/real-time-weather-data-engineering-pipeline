import { useEffect, useState } from "react";
import api from "./api";
import type { WeatherCity } from "./types";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

const DataAnalytics = () => {
    const [weatherData, setWeatherData] = useState<WeatherCity[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const averageTemperature =
    weatherData.length > 0
        ? Number(
              (
                  weatherData.reduce(
                      (sum, record) => sum + record.temperature_2m,
                      0,
                  ) / weatherData.length
              ).toFixed(1),
          )
        : 0;

const averageHumidity =
    weatherData.length > 0
        ? Number(
              (
                  weatherData.reduce(
                      (sum, record) => sum + record.relative_humidity_2m,
                      0,
                  ) / weatherData.length
              ).toFixed(1),
          )
        : 0;

const citiesMonitored = new Set(weatherData.map((record) => record.city)).size;

const totalPrecipitation = Number(
    weatherData
        .reduce((sum, record) => sum + record.precipitation, 0)
        .toFixed(1),
);
    const cityTemperatureData = Object.values(
        weatherData.reduce(
            (acc, record) => {
                if (!acc[record.city]) {
                    acc[record.city] = {
                        city: record.city,
                        totalTemperature: 0,
                        count: 0,
                    };
                }

                acc[record.city].totalTemperature += record.temperature_2m;
                acc[record.city].count += 1;

                return acc;
            },
            {} as Record<
                string,
                { city: string; totalTemperature: number; count: number }
            >,
        ),
    ).map((city) => ({
        city: city.city,
        temperature: Number(
            (city.totalTemperature / city.count).toFixed(1),
        ),
    }));
    
    const cityHumidityData = Object.values(
    weatherData.reduce(
        (acc, record) => {
            if (!acc[record.city]) {
                acc[record.city] = {
                    city: record.city,
                    totalHumidity: 0,
                    count: 0,
                };
            }

            acc[record.city].totalHumidity +=
                record.relative_humidity_2m;
            acc[record.city].count += 1;

            return acc;
        },
        {} as Record<
            string,
            { city: string; totalHumidity: number; count: number }
        >,
    ),
).map((city) => ({
    city: city.city,
    humidity: Number((city.totalHumidity / city.count).toFixed(1)),
}));

    useEffect(() => {
        const fetchWeatherData = async () => {
            try {
                 const response = await api.get("/api/weather/latest?limit=100");

                setWeatherData(response.data.data ?? []);
            } catch {
                setError("Failed to load analytics data.");
            } finally {
                setLoading(false);
            }
        };

        fetchWeatherData();
    }, []);

    return (
        <div className="data-analytics-page">
            <div className="analytics-page-header">
                <div>
                    <h1>Data Analytics</h1>
                    <p>Analyze weather trends and city-level insights.</p>
                </div>
            </div>

            {loading ? (
                <div className="analytics-loading">Loading analytics data...</div>
            ) : error ? (
                <div className="analytics-error">{error}</div>
            ) : (
                <div className="analytics-content">
                    <div className="analytics-kpi-grid">
    <div className="analytics-kpi-card">
        <h3>Average Temperature</h3>
        <p>{averageTemperature}°C</p>
    </div>

    <div className="analytics-kpi-card">
        <h3>Average Humidity</h3>
        <p>{averageHumidity}%</p>
    </div>

    <div className="analytics-kpi-card">
        <h3>Cities Monitored</h3>
        <p>{citiesMonitored}</p>
    </div>

    <div className="analytics-kpi-card">
        <h3>Total Precipitation</h3>
        <p>{totalPrecipitation} mm</p>
    </div>
</div>
                    <div className="analytics-summary">
                        <h3>Total Records Analyzed</h3>
                        <p>{weatherData.length}</p>
                    </div>
                    <div className="analytics-chart-card">
    <h3>Average Temperature by City</h3>

    <ResponsiveContainer width="100%" height={300}>
        <BarChart data={cityTemperatureData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="city" stroke="#94a3b8" />
            <YAxis
                stroke="#94a3b8"
                label={{
                    value: "Temperature (°C)",
                    angle: -90,
                    position: "insideLeft",
                }}
            />
            <Tooltip />
            <Bar
                dataKey="temperature"
                fill="#38bdf8"
                radius={[6, 6, 0, 0]}
            />
        </BarChart>
    </ResponsiveContainer>
</div>
                    <div className="analytics-chart-card">
    <h3>Average Relative Humidity by City</h3>

    <ResponsiveContainer width="100%" height={300}>
        <BarChart data={cityHumidityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="city" stroke="#94a3b8" />
            <YAxis
                stroke="#94a3b8"
                domain={[0, 100]}
                label={{
                    value: "Humidity (%)",
                    angle: -90,
                    position: "insideLeft",
                }}
            />
            <Tooltip />
            <Bar
                dataKey="humidity"
                fill="#a78bfa"
                radius={[6, 6, 0, 0]}
            />
        </BarChart>
    </ResponsiveContainer>
</div>
                </div>
            )}
        </div>
    );
};

export default DataAnalytics;