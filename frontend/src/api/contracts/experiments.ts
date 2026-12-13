import { apiRequest, PaginationMeta } from "../client";

export interface ExperimentSummary {
  id: string;
  name: string;
  description: string | null;
  dataset_version_id: string | null;
  source_type: string;
  status: string;
  scenario_count: number;
  latest_run_id: string | null;
  created_at: string;
}

export interface ExperimentListData {
  items: ExperimentSummary[];
  pagination: PaginationMeta;
}

export interface ExperimentRunDetail {
  id: string;
  experiment_id: string;
  attempt_number: number;
  status: string;
  requested_evaluation_count: number;
  completed_evaluation_count: number;
  execution_duration_ms: number | null;
  started_at: string | null;
  completed_at: string | null;
  error: string | null;
  reproducibility: Record<string, unknown>;
}

export interface StandardMetric {
  metric_code: string;
  label: string;
  value: number | null;
  unit: string;
  availability_status: string;
  definition_version: string;
  uncertainty: {
    lower_bound: number;
    upper_bound: number;
    method: string;
  } | null;
}

export interface ExperimentRunResults {
  experiment_id: string;
  run_id: string;
  status: string;
  methodology_version: string;
  scenarios: Array<{
    scenario_id: string;
    scenario_name: string;
    role: string;
    result_status: string;
    completed_evaluation_count: number;
    metrics: StandardMetric[];
  }>;
}

export function fetchExperiments(page = 1, pageSize = 20): Promise<ExperimentListData> {
  return apiRequest<ExperimentListData>(`/experiments?page=${page}&page_size=${pageSize}`);
}

export function createExperiment(payload: {
  name: string;
  dataset_version_id?: string | null;
  source_type: "SYNTHETIC" | "APPROVED_AGGREGATE";
  configuration: Record<string, unknown>;
  scenarios: Array<{
    name: string;
    role: "BASELINE" | "ALTERNATIVE";
    configuration: Record<string, unknown>;
  }>;
}): Promise<{ id: string; name: string; status: string }> {
  return apiRequest("/experiments", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function executeExperiment(experimentId: string): Promise<ExperimentRunDetail> {
  return apiRequest<ExperimentRunDetail>(`/experiments/${experimentId}/execute`, {
    method: "POST",
  });
}

export function fetchExperimentRunResults(runId: string): Promise<ExperimentRunResults> {
  return apiRequest<ExperimentRunResults>(`/experiment-runs/${runId}/results`);
}
