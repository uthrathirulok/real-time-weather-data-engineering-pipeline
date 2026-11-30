import { useEffect, useState } from "react";
import {
    LayoutDashboard,
    CloudSun,
    Activity,
    Database,
    ShieldCheck,
    Search,
    Bell,
    ArrowUpRight,
    Droplets,
    Wind,
    Thermometer,
} from "lucide-react";
import api from "./api";
import type { AnalyticsSummary, WeatherCity } from "./types";
import WeatherData from "./WeatherData";
import PipelineMonitor from "./PipelineMonitor";
import DataAnalytics from "./DataAnalytics";
import DataQuality from "./DataQuality";
import "./App.css";

function getWeatherDescription(code: number): string {
    if (code === 0) return "Clear sky";
    if (code === 1) return "Mainly clear";
    if (code === 2) return "Partly cloudy";
    if (code === 3) return "Overcast";
    if (code === 45 || code === 48) return "Fog";
    if ([51, 53, 55].includes(code)) return "Drizzle";
    if ([56, 57].includes(code)) return "Freezing drizzle";
    if ([61, 63, 65].includes(code)) return "Rain";
    if ([66, 67].includes(code)) return "Freezing rain";
    if ([71, 73, 75, 77].includes(code)) return "Snow";
    if ([80, 81, 82].includes(code)) return "Rain showers";
    if ([85, 86].includes(code)) return "Snow showers";
    if (code === 95) return "Thunderstorm";
    if ([96, 99].includes(code)) return "Thunderstorm & hail";
    return "Unknown conditions";
}

function App() {
    const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
    const [activePage, setActivePage] = useState("Overview");
    const [loading, setLoading] = useState(true);
    const [apiError, setApiError] = useState(false);
    const [cities, setCities] = useState<WeatherCity[]>([]);
    const [weatherLoading, setWeatherLoading] = useState(true);

    useEffect(() => {
        const fetchSummary = async () => {
            try {
                const response = await api.get<AnalyticsSummary>(
                    "/api/analytics/summary",
                );
                setSummary(response.data);
                setApiError(false);
            } catch (error) {
                console.error("Failed to fetch dashboard summary:", error);
                setApiError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchSummary();
    }, []);

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const response = await api.get<{
                    count: number;
                    data: WeatherCity[];
                }>("/api/weather/cities");
                setCities(response.data.data);
            } catch (error) {
                console.error("Failed to fetch weather data:", error);
            } finally {
                setWeatherLoading(false);
            }
        };

        fetchWeather();
    }, []);

    const displayValue = (value: number | undefined) => {
        if (loading) return "...";
        if (value === undefined) return "--";
        return value.toLocaleString();
    };

    const pipelineReliability =
        summary && summary.total_pipeline_runs > 0
            ? Math.round(
                  (summary.successful_runs / summary.total_pipeline_runs) * 100,
              )
            : 0;

    return (
        <div className="app-container">
            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon">
                        <CloudSun size={23} />
                    </div>
                    <span>WeatherPulse</span>
                </div>

                <div className="nav-label">WORKSPACE</div>

                <nav className="nav-menu">
                    <div
                        className={`nav-item ${activePage === "Overview" ? "active" : ""}`}
                        onClick={() => setActivePage("Overview")}
                    >
                        <LayoutDashboard size={18} />
                        <span>Overview</span>
                    </div>

                    <div
                        className={`nav-item ${activePage === "Weather Data" ? "active" : ""}`}
                        onClick={() => setActivePage("Weather Data")}
                    >
                        <CloudSun size={18} />
                        <span>Weather Data</span>
                    </div>

                    <div
                        className={`nav-item ${activePage === "Pipeline Monitor" ? "active" : ""}`}
                        onClick={() => setActivePage("Pipeline Monitor")}
                    >
                        <Activity size={18} />
                        <span>Pipeline Monitor</span>
                    </div>
                     
                    <div
                        className={`nav-item ${activePage === "Data Analytics" ? "active" : ""}`}
                        onClick={() => setActivePage("Data Analytics")}
                    >
                        <Database size={18} />
                        <span>Data Analytics</span>
                    </div> 
                    
                    <div
    className={`nav-item ${activePage === "Data Quality" ? "active" : ""}`}
    onClick={() => setActivePage("Data Quality")}
>
    <ShieldCheck size={18} />
    <span>Data Quality</span>
</div>
                </nav>

                <div className="sidebar-bottom">
                    <div className="system-status">
                        <span className="status-dot"></span>
                        All systems operational
                    </div>
                </div>
            </aside>

            <main className="main-content">
                <header className="topbar">
                    <div className="breadcrumb">
                        Workspace <span>/</span> <strong>{activePage}</strong>
                    </div>

                    <div className="topbar-actions">
                        <button className="icon-button">
                            <Search size={18} />
                        </button>
                        <button className="icon-button notification">
                            <Bell size={18} />
                        </button>
                        <div className="profile">
                            <div className="avatar">U</div>
                            <div className="profile-info">
                                <span className="profile-name">Admin</span>
                                <span className="profile-role">
                                    Data Engineer
                                </span>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="dashboard-content">
                    {activePage === "Weather Data" ? (
                        <WeatherData />
                    ) : activePage === "Pipeline Monitor" ? (
                        <PipelineMonitor />
                    ) : activePage === "Data Analytics" ? (
                        <DataAnalytics />
                    ) : activePage === "Data Quality" ? (
                        <DataQuality />
                    ) : (
                        <>
                            <section className="page-heading">
                                <div>
                                    <h1>Dashboard Overview</h1>
                                    <p>
                                        Monitor your real-time weather data
                                        pipeline and data quality.
                                    </p>
                                </div>
                                <div className="live-badge">
                                    <span className="status-dot"></span>
                                    Live Monitoring
                                </div>
                            </section>

                            {apiError && (
                                <div className="api-error">
                                    Unable to connect to the backend. Please
                                    check that FastAPI is running.
                                </div>
                            )}

                            <section className="metrics-grid">
                                <div className="metric-card">
                                    <div className="metric-top">
                                        <span>Total Weather Records</span>
                                        <div className="metric-icon blue">
                                            <Database size={19} />
                                        </div>
                                    </div>
                                    <h2>
                                        {displayValue(
                                            summary?.total_weather_records,
                                        )}
                                    </h2>
                                    <div className="metric-foot">
                                        <span className="metric-positive">
                                            <ArrowUpRight size={14} />
                                            Live database
                                        </span>
                                        <span>Total stored</span>
                                    </div>
                                </div>

                                <div className="metric-card">
                                    <div className="metric-top">
                                        <span>Pipeline Runs</span>
                                        <div className="metric-icon purple">
                                            <Activity size={19} />
                                        </div>
                                    </div>
                                    <h2>
                                        {displayValue(
                                            summary?.total_pipeline_runs,
                                        )}
                                    </h2>
                                    <div className="metric-foot">
                                        <span className="metric-positive">
                                            {displayValue(
                                                summary?.successful_runs,
                                            )}{" "}
                                            successful
                                        </span>
                                        <span>All executions</span>
                                    </div>
                                </div>

                                <div className="metric-card">
                                    <div className="metric-top">
                                        <span>Data Quality Score</span>
                                        <div className="metric-icon green">
                                            <ShieldCheck size={19} />
                                        </div>
                                    </div>
                                    <h2>
                                        {displayValue(
                                            summary?.latest_quality_score,
                                        )}
                                        <span className="metric-unit">%</span>
                                    </h2>
                                    <div className="metric-foot">
                                        <span className="metric-positive">
                                            {loading
                                                ? "..."
                                                : summary?.latest_quality_score ===
                                                    100
                                                  ? "Excellent"
                                                  : "Quality monitored"}
                                        </span>
                                        <span>Latest pipeline</span>
                                    </div>
                                </div>

                                <div className="metric-card">
                                    <div className="metric-top">
                                        <span>Rejected Records</span>
                                        <div className="metric-icon orange">
                                            <Activity size={19} />
                                        </div>
                                    </div>
                                    <h2>
                                        {displayValue(
                                            summary?.total_rejected_records,
                                        )}
                                    </h2>
                                    <div className="metric-foot">
                                        <span className="metric-positive">
                                            {loading
                                                ? "..."
                                                : summary?.total_rejected_records ===
                                                    0
                                                  ? "No rejected data"
                                                  : "Records rejected"}
                                        </span>
                                        <span>Quality checks</span>
                                    </div>
                                </div>
                            </section>

                            <section className="content-grid">
                                <div className="panel weather-panel">
                                    <div className="panel-header">
                                        <div>
                                            <h3>Weather Overview</h3>
                                            <p>
                                                Latest conditions across
                                                monitored cities
                                            </p>
                                        </div>
                                        <button className="panel-action">
                                            View all
                                        </button>
                                    </div>

                                    <div className="weather-cities">
                                        {weatherLoading ? (
                                            <p>Loading weather data...</p>
                                        ) : cities.length === 0 ? (
                                            <p>No weather data available.</p>
                                        ) : (
                                            cities.map((city) => (
                                                <div
                                                    className="weather-city"
                                                    key={city.city}
                                                >
                                                    <div className="weather-city-info">
                                                        <h4>{city.city}</h4>
                                                        <p>
                                                            {getWeatherDescription(
                                                                city.weather_code,
                                                            )}
                                                        </p>
                                                        <p>
                                                            Feels like{" "}
                                                            {
                                                                city.apparent_temperature
                                                            }
                                                            °C
                                                        </p>
                                                    </div>

                                                    <div className="weather-city-temp">
                                                        {city.temperature_2m}
                                                        °C
                                                    </div>

                                                    <div className="weather-city-details">
                                                        <span>
                                                            <Droplets
                                                                size={15}
                                                            />
                                                            {
                                                                city.relative_humidity_2m
                                                            }
                                                            %
                                                        </span>
                                                        <span>
                                                            <Wind size={15} />
                                                            {
                                                                city.wind_speed_10m
                                                            }{" "}
                                                            km/h
                                                        </span>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>

                                <div className="panel quality-panel">
                                    <div className="panel-header">
                                        <div>
                                            <h3>Pipeline Health</h3>
                                            <p>Execution reliability</p>
                                        </div>
                                    </div>

                                    <div className="health-score">
                                        <div className="health-ring">
                                            <span>
                                                {loading
                                                    ? "..."
                                                    : `${pipelineReliability}%`}
                                            </span>
                                        </div>
                                        <div>
                                            <strong>
                                                {loading
                                                    ? "Loading"
                                                    : pipelineReliability ===
                                                        100
                                                      ? "Excellent"
                                                      : "Monitoring"}
                                            </strong>
                                            <p>Pipeline reliability</p>
                                        </div>
                                    </div>

                                    <div className="health-stats">
                                        <div>
                                            <span className="health-indicator success"></span>
                                            Successful
                                            <strong>
                                                {displayValue(
                                                    summary?.successful_runs,
                                                )}
                                            </strong>
                                        </div>
                                        <div>
                                            <span className="health-indicator danger"></span>
                                            Failed
                                            <strong>
                                                {displayValue(
                                                    summary?.failed_runs,
                                                )}
                                            </strong>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section className="panel cities-panel">
                                <div className="panel-header">
                                    <div>
                                        <h3>Monitored Cities</h3>
                                        <p>Real-time weather conditions</p>
                                    </div>
                                    <button className="panel-action">
                                        View details
                                    </button>
                                </div>

                                <div className="cities-placeholder">
                                    <div className="city-placeholder-card">
                                        <Thermometer size={18} />
                                        <span>Temperature</span>
                                    </div>
                                    <div className="city-placeholder-card">
                                        <Droplets size={18} />
                                        <span>Humidity</span>
                                    </div>
                                    <div className="city-placeholder-card">
                                        <Wind size={18} />
                                        <span>Wind speed</span>
                                    </div>
                                </div>
                            </section>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}

export default App;
