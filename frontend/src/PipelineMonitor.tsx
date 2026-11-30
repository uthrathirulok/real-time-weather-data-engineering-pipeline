import { useEffect, useState } from "react";
import {
    Activity,
    CheckCircle2,
    XCircle,
    Clock,
    Database,
    ShieldCheck,
    RefreshCw,
    AlertCircle,
} from "lucide-react";
import api from "./api";
import type { PipelineRun } from "./types";

interface PipelineRunsResponse {
    count: number;
    data: PipelineRun[];
}

function formatDate(dateString: string | null) {
    if (!dateString) return "—";

    return new Date(dateString).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
    });
}

function formatDuration(seconds: number) {
    if (seconds < 60) {
        return `${seconds.toFixed(2)} sec`;
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${minutes}m ${remainingSeconds.toFixed(0)}s`;
}

export default function PipelineMonitor() {
    const [runs, setRuns] = useState<PipelineRun[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refreshing, setRefreshing] = useState(false);

    const fetchRuns = async () => {
        try {
            setError("");

            const response =
                await api.get<PipelineRunsResponse>(
                    "/api/pipeline/runs?limit=100",
                );

            setRuns(response.data.data);
        } catch {
            setError("Unable to load pipeline execution history.");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchRuns();
    }, []);

    const handleRefresh = () => {
        setRefreshing(true);
        fetchRuns();
    };

    const totalRuns = runs.length;

    const successfulRuns = runs.filter(
        (run) => run.status === "SUCCESS",
    ).length;

    const failedRuns = runs.filter(
        (run) => run.status === "FAILED",
    ).length;

    const averageDuration =
        totalRuns > 0
            ? runs.reduce(
                  (total, run) =>
                      total + run.execution_duration_seconds,
                  0,
              ) / totalRuns
            : 0;

    const averageQuality =
        totalRuns > 0
            ? runs.reduce(
                  (total, run) => total + run.data_quality_score,
                  0,
              ) / totalRuns
            : 0;

    if (loading) {
        return (
            <div className="pipeline-monitor-page">
                <div className="pipeline-loading">
                    <RefreshCw size={22} className="spin-icon" />
                    <p>Loading pipeline execution history...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="pipeline-monitor-page">
            <div className="pipeline-page-header">
                <div>
                    <h1>Pipeline Monitor</h1>
                    <p>
                        Track pipeline executions, processing statistics,
                        and data quality.
                    </p>
                </div>

                <button
                    className="pipeline-refresh-btn"
                    onClick={handleRefresh}
                    disabled={refreshing}
                >
                    <RefreshCw
                        size={16}
                        className={refreshing ? "spin-icon" : ""}
                    />
                    {refreshing ? "Refreshing..." : "Refresh"}
                </button>
            </div>

            {error && (
                <div className="pipeline-error">
                    <AlertCircle size={18} />
                    <span>{error}</span>
                    <button onClick={handleRefresh}>Retry</button>
                </div>
            )}

            <div className="pipeline-stats-grid">
                <div className="pipeline-stat-card">
                    <div className="pipeline-stat-icon blue">
                        <Activity size={20} />
                    </div>
                    <div className="pipeline-stat-info">
                        <p>Total Runs</p>
                        <h2>{totalRuns}</h2>
                    </div>
                </div>

                <div className="pipeline-stat-card">
                    <div className="pipeline-stat-icon green">
                        <CheckCircle2 size={20} />
                    </div>
                    <div className="pipeline-stat-info">
                        <p>Successful Runs</p>
                        <h2>{successfulRuns}</h2>
                    </div>
                </div>

                <div className="pipeline-stat-card">
                    <div className="pipeline-stat-icon red">
                        <XCircle size={20} />
                    </div>
                    <div className="pipeline-stat-info">
                        <p>Failed Runs</p>
                        <h2>{failedRuns}</h2>
                    </div>
                </div>

                <div className="pipeline-stat-card">
                    <div className="pipeline-stat-icon purple">
                        <Clock size={20} />
                    </div>
                    <div className="pipeline-stat-info">
                        <p>Avg. Duration</p>
                        <h2>{formatDuration(averageDuration)}</h2>
                    </div>
                </div>

                <div className="pipeline-stat-card">
                    <div className="pipeline-stat-icon teal">
                        <ShieldCheck size={20} />
                    </div>
                    <div className="pipeline-stat-info">
                        <p>Avg. Quality Score</p>
                        <h2>{averageQuality.toFixed(1)}%</h2>
                    </div>
                </div>
            </div>

            <div className="pipeline-history-panel">
                <div className="pipeline-history-header">
                    <div>
                        <h2>Execution History</h2>
                        <p>Recent pipeline runs and their execution details</p>
                    </div>
                    <span className="pipeline-run-count">
                        {totalRuns} runs loaded
                    </span>
                </div>

                <div className="pipeline-table-wrapper">
                    <table className="pipeline-table">
                        <thead>
                            <tr>
                                <th>Run ID</th>
                                <th>Status</th>
                                <th>Started At</th>
                                <th>Duration</th>
                                <th>Extracted</th>
                                <th>Valid</th>
                                <th>Rejected</th>
                                <th>Inserted</th>
                                <th>Quality</th>
                            </tr>
                        </thead>

                        <tbody>
                            {runs.map((run) => (
                                <tr key={run.id}>
                                    <td className="pipeline-run-id">
                                        #{run.id}
                                    </td>

                                    <td>
                                        <span
                                            className={`pipeline-status ${
                                                run.status.toLowerCase()
                                            }`}
                                        >
                                            {run.status === "SUCCESS" ? (
                                                <CheckCircle2 size={14} />
                                            ) : (
                                                <XCircle size={14} />
                                            )}
                                            {run.status}
                                        </span>
                                    </td>

                                    <td className="pipeline-date">
                                        {formatDate(run.started_at)}
                                    </td>

                                    <td>
                                        {formatDuration(
                                            run.execution_duration_seconds,
                                        )}
                                    </td>

                                    <td>{run.records_extracted}</td>
                                    <td className="pipeline-valid">
                                        {run.records_valid}
                                    </td>
                                    <td className="pipeline-rejected">
                                        {run.records_rejected}
                                    </td>
                                    <td>{run.records_inserted}</td>

                                    <td>
                                        <span className="pipeline-quality">
                                            {run.data_quality_score.toFixed(1)}%
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {!error && runs.length === 0 && (
                        <div className="pipeline-empty">
                            <Database size={28} />
                            <h3>No pipeline runs found</h3>
                            <p>Execution history will appear here.</p>
                        </div>
                    )}
                </div>
            </div>

            {runs.some((run) => run.error_message) && (
                <div className="pipeline-errors-panel">
                    <div className="pipeline-errors-header">
                        <AlertCircle size={18} />
                        <h2>Run Error Details</h2>
                    </div>

                    {runs
                        .filter((run) => run.error_message)
                        .map((run) => (
                            <div
                                className="pipeline-error-item"
                                key={run.id}
                            >
                                <strong>Run #{run.id}</strong>
                                <p>{run.error_message}</p>
                                <span>{formatDate(run.started_at)}</span>
                            </div>
                        ))}
                </div>
            )}
        </div>
    );
}