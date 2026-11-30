
export interface AnalyticsSummary {
  total_weather_records: number;
  total_pipeline_runs: number;
  successful_runs: number;
  failed_runs: number;
  total_rejected_records: number;
  latest_quality_score: number;
}
export interface CityWeather {
  city: string;
  observation_time: string;
  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  precipitation: number;
  weather_code: number;
  wind_speed_10m: number;
}
export interface WeatherCity {
  city: string;
  observation_time: string;
  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  precipitation: number;
  weather_code: number;
  wind_speed_10m: number;
}
export interface PipelineRun {
    id: number;
    started_at: string;
    finished_at: string | null;
    execution_duration_seconds: number;
    records_extracted: number;
    records_valid: number;
    records_rejected: number;
    records_inserted: number;
    data_quality_score: number;
    status: string;
    error_message: string | null;
}