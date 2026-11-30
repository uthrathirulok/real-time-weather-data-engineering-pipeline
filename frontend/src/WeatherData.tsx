import { useEffect, useState } from "react";
import {
    Search,
    RefreshCw,
    Thermometer,
    Droplets,
    Wind,
    CloudRain,
} from "lucide-react";
import api from "./api";
import type { WeatherCity } from "./types";

function getWeatherDescription(code: number): string {
    if (code === 0) return "Clear Sky";
    if (code === 1) return "Mainly Clear";
    if (code === 2) return "Partly Cloudy";
    if (code === 3) return "Overcast";
    if (code === 45 || code === 48) return "Fog";
    if (code >= 51 && code <= 57) return "Drizzle";
    if (code >= 61 && code <= 67) return "Rain";
    if (code >= 71 && code <= 77) return "Snow";
    if (code >= 80 && code <= 82) return "Rain Showers";
    if (code === 85 || code === 86) return "Snow Showers";
    if (code >= 95) return "Thunderstorm";

    return "Unknown";
}

export default function WeatherData() {
    const [records, setRecords] = useState<WeatherCity[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [selectedCity, setSelectedCity] = useState("All Cities");
    const [error, setError] = useState("");

    const fetchWeather = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/api/weather/latest?limit=100");

            setRecords(response.data.data ?? []);
        } catch (err) {
            console.error("Weather data error:", err);
            setError("Failed to fetch weather records.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWeather();
    }, []);

    const cities = Array.from(
        new Set(records.map((record) => record.city)),
    ).sort();

    const filteredRecords = records.filter((record) => {
        const matchesSearch = record.city
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCity =
            selectedCity === "All Cities" || record.city === selectedCity;

        return matchesSearch && matchesCity;
    });

    const averageTemperature =
        records.length > 0
            ? records.reduce((sum, record) => sum + record.temperature_2m, 0) /
              records.length
            : 0;

    const averageHumidity =
        records.length > 0
            ? records.reduce(
                  (sum, record) => sum + record.relative_humidity_2m,
                  0,
              ) / records.length
            : 0;

    const averageWind =
        records.length > 0
            ? records.reduce((sum, record) => sum + record.wind_speed_10m, 0) /
              records.length
            : 0;

    return (
        <div className="weather-data-page">
            {/* Page Heading */}
            <div className="weather-data-heading">
                <div>
                    <h1>Weather Data</h1>
                    <p>Explore and monitor collected weather records.</p>
                </div>

                <button
                    className="refresh-button"
                    onClick={fetchWeather}
                    disabled={loading}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            {/* Statistics Cards */}
            <div className="weather-data-stats">
                <div className="weather-data-stat">
                    <CloudRain size={20} />
                    <div>
                        <span>Total Records</span>
                        <strong>{records.length}</strong>
                    </div>
                </div>

                <div className="weather-data-stat">
                    <Thermometer size={20} />
                    <div>
                        <span>Avg Temperature</span>
                        <strong>
                            {loading
                                ? "..."
                                : `${averageTemperature.toFixed(1)}°C`}
                        </strong>
                    </div>
                </div>

                <div className="weather-data-stat">
                    <Droplets size={20} />
                    <div>
                        <span>Avg Humidity</span>
                        <strong>
                            {loading ? "..." : `${averageHumidity.toFixed(1)}%`}
                        </strong>
                    </div>
                </div>

                <div className="weather-data-stat">
                    <Wind size={20} />
                    <div>
                        <span>Avg Wind</span>
                        <strong>
                            {loading ? "..." : `${averageWind.toFixed(1)} km/h`}
                        </strong>
                    </div>
                </div>
            </div>

            {/* Weather Records Table */}
            <div className="weather-data-table-panel">
                {/* Search and Filter */}
                <div className="weather-data-toolbar">
                    <div className="weather-search">
                        <Search size={16} />

                        <input
                            type="text"
                            placeholder="Search city..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={selectedCity}
                        onChange={(e) => setSelectedCity(e.target.value)}
                    >
                        <option value="All Cities">All Cities</option>

                        {cities.map((city) => (
                            <option key={city} value={city}>
                                {city}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Error Message */}
                {error && <div className="error-message">{error}</div>}

                {/* Loading State */}
                {loading ? (
                    <div className="loading-state">
                        Loading weather records...
                    </div>
                ) : (
                    <div className="weather-table-wrapper">
                        <table className="weather-data-table">
                            <thead>
                                <tr>
                                    <th>City</th>
                                    <th>Condition</th>
                                    <th>Temperature</th>
                                    <th>Feels Like</th>
                                    <th>Humidity</th>
                                    <th>Precipitation</th>
                                    <th>Wind Speed</th>
                                    <th>Observation Time</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredRecords.map((record, index) => (
                                    <tr
                                        key={`${record.city}-${record.observation_time}-${index}`}
                                    >
                                        <td className="weather-city-cell">
                                            {record.city}
                                        </td>

                                        <td>
                                            {getWeatherDescription(
                                                record.weather_code,
                                            )}
                                        </td>

                                        <td>
                                            {record.temperature_2m.toFixed(1)}
                                            °C
                                        </td>

                                        <td>
                                            {record.apparent_temperature.toFixed(
                                                1,
                                            )}
                                            °C
                                        </td>

                                        <td>{record.relative_humidity_2m}%</td>

                                        <td>
                                            {record.precipitation.toFixed(1)}
                                            mm
                                        </td>

                                        <td>
                                            {record.wind_speed_10m.toFixed(1)}
                                            km/h
                                        </td>

                                        <td>
                                            {new Date(
                                                record.observation_time,
                                            ).toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* Empty State */}
                        {filteredRecords.length === 0 && (
                            <div className="empty-state">
                                No records match your search.
                            </div>
                        )}
                    </div>
                )}

                {/* Table Footer */}
                <div className="weather-table-footer">
                    Showing {filteredRecords.length} of {records.length} records
                </div>
            </div>
        </div>
    );
}
