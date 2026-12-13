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
  selected_dataset: Record<string, unknown> | null;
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
