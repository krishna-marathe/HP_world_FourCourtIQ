import { apiRequest, PaginationMeta } from "../client";

export interface ForecastSummary {
  id: string;
  dataset_version_id: string;
  name: string;
  selected_method: string;
  status: string;
  forecast_period_count: number;
  created_at: string;
}

export interface ForecastListData {
  items: ForecastSummary[];
  pagination: PaginationMeta;
}

export interface ForecastDetail {
  id: string;
  dataset_version_id: string;
  name: string;
  selected_method: string;
  methodology_version: string;
  status: string;
  forecast_period_count: number;
  configuration: Record<string, unknown>;
  assumptions: Record<string, unknown>;
  limitations: string[];
  created_at: string;
  completed_at: string | null;
}

export interface ForecastPoint {
  period_index: number;
  period_start: string;
  predicted_value: number;
  lower_bound: number | null;
  upper_bound: number | null;
}

export interface ForecastEvaluation {
  method_code: string;
  evaluation_start: string;
  evaluation_end: string;
  evaluation_count: number;
  mae: number;
  rmse: number;
  is_selected: boolean;
}

export function fetchForecasts(page = 1, pageSize = 20): Promise<ForecastListData> {
  return apiRequest<ForecastListData>(`/forecasts?page=${page}&page_size=${pageSize}`);
}

export function createForecast(payload: {
  dataset_version_id: string;
  name: string;
  method_code: string;
  forecast_period_count: number;
  configuration?: Record<string, unknown>;
}): Promise<ForecastDetail> {
  return apiRequest<ForecastDetail>("/forecasts", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchForecastPoints(forecastId: string): Promise<ForecastPoint[]> {
  return apiRequest<ForecastPoint[]>(`/forecasts/${forecastId}/points`);
}

export function fetchForecastEvaluation(forecastId: string): Promise<ForecastEvaluation[]> {
  return apiRequest<ForecastEvaluation[]>(`/forecasts/${forecastId}/evaluation`);
}
