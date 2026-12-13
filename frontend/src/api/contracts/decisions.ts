import { apiRequest, PaginationMeta } from "../client";

export interface RunComparisonData {
  experiment_id: string;
  run_id: string;
  baseline_scenario_id: string;
  baseline_scenario_name: string;
  alternatives: Array<{
    scenario_id: string;
    scenario_name: string;
    metrics: Array<{
      metric_code: string;
      unit: string;
      baseline_value: number | null;
      alternative_value: number | null;
      absolute_difference: number | null;
      relative_difference_percent: number | null;
      availability_status: string;
    }>;
  }>;
}

export interface RunAssumptionsData {
  experiment_id: string;
  run_id: string;
  source_type: string;
  methodology_version: string;
  assumptions: Record<string, unknown>;
  reproducibility: Record<string, unknown>;
  scenarios: Array<{
    scenario_id: string;
    name: string;
    role: string;
    configuration: Record<string, unknown>;
  }>;
}

export interface RecommendationDetail {
  id: string;
  experiment_id: string;
  experiment_run_id: string;
  decision_outcome:
    | "ALTERNATIVE_PREFERRED"
    | "BASELINE_PREFERRED"
    | "INCONCLUSIVE"
    | "NO_FEASIBLE_SCENARIO";
  selected_scenario_id: string | null;
  objective_code: string;
  constraints: Record<string, number>;
  methodology_version: string;
  explanation: {
    decision_outcome: string;
    evaluated_objective: { code: string; label: string; metric_code: string; direction: string };
    advisory_interpretation: string;
    limitations: string[];
    eligibility_requirements: Array<{
      scenario_id: string;
      scenario_name: string;
      feasible: boolean;
    }>;
  };
  limitations: string[];
  created_at: string;
}

export interface RecommendationListData {
  items: RecommendationDetail[];
  pagination: PaginationMeta;
}

export function fetchRunComparison(runId: string): Promise<RunComparisonData> {
  return apiRequest<RunComparisonData>(`/experiment-runs/${runId}/comparison`);
}

export function fetchRunAssumptions(runId: string): Promise<RunAssumptionsData> {
  return apiRequest<RunAssumptionsData>(`/experiment-runs/${runId}/assumptions`);
}

export function createRecommendation(payload: {
  experiment_run_id: string;
  objective_code: string;
  constraints: Record<string, number>;
}): Promise<RecommendationDetail> {
  return apiRequest<RecommendationDetail>("/recommendations", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export interface RecommendationEvidenceItem {
  id: string;
  evidence_type: string;
  scenario_id: string | null;
  metric_result_id: string | null;
  evidence: Record<string, unknown>;
  display_order: number;
}

export function fetchRecommendations(page = 1, pageSize = 20): Promise<RecommendationListData> {
  return apiRequest<RecommendationListData>(`/recommendations?page=${page}&page_size=${pageSize}`);
}

export function fetchRecommendationEvidence(
  recommendationId: string
): Promise<RecommendationEvidenceItem[]> {
  return apiRequest<RecommendationEvidenceItem[]>(
    `/recommendations/${recommendationId}/evidence`
  );
}
