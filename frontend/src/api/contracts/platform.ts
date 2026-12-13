import { apiRequest } from "../client";

export interface HealthData {
  status: "HEALTHY" | "DEGRADED" | "UNAVAILABLE";
  database: "AVAILABLE" | "UNAVAILABLE";
  foreign_keys_enabled: boolean;
  application_version: string;
}

export interface ApplicationInfoData {
  application_name: string;
  application_version: string;
  api_version: string;
  enabled_modules: string[];
  supported_schema_versions: string[];
  methodology_versions: Record<string, string>;
}

export interface WorkspaceSummaryData {
  dataset_count: number;
  selected_dataset: {
    dataset_id: string;
    dataset_version_id: string;
    dataset_name: string;
    frequency: string;
    record_count: number;
    source_type: string;
    coverage_start: string;
    coverage_end: string;
    content_hash: string;
  } | null;
  historical_series?: {
    series_mode: "EXACT" | "BUCKET_MEAN";
    total_records: number;
    returned_points: number;
    points: Array<{
      period_start: string;
      demand_count: number;
    }>;
  } | null;
  latest_forecast?: {
    id: string;
    name: string;
    dataset_version_id: string;
    compatible_with_selected: boolean;
    selected_method: string;
    status: string;
    forecast_period_count: number;
    created_at: string;
    evaluations: Array<{
      method_code: string;
      mae: number;
      rmse: number | null;
      evaluation_count: number;
      is_selected: boolean;
    }>;
  } | null;
  latest_recommendation?: {
    id: string;
    experiment_id: string;
    experiment_run_id: string;
    decision_outcome: string;
    objective_code: string;
    created_at: string;
    summary_text: string | null;
    limitations: string[];
    evidence: Array<{
      evidence_type: string;
      interpretation: string;
    }>;
  } | null;
  recent_forecasts: Record<string, unknown>[];
  recent_experiments: Record<string, unknown>[];
  available_recommendations: number;
}

export function fetchHealth(): Promise<HealthData> {
  return apiRequest<HealthData>("/health");
}

export function fetchApplicationInfo(): Promise<ApplicationInfoData> {
  return apiRequest<ApplicationInfoData>("/application/info");
}

export function fetchWorkspaceSummary(datasetVersionId?: string): Promise<WorkspaceSummaryData> {
  const qs = datasetVersionId ? `?dataset_version_id=${encodeURIComponent(datasetVersionId)}` : "";
  return apiRequest<WorkspaceSummaryData>(`/workspace/summary${qs}`);
}
