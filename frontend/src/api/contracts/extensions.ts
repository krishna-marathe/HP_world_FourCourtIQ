import { apiRequest, PaginationMeta } from "../client";

export interface FinancialCalculationItem {
  id: string;
  experiment_run_id: string;
  baseline_scenario_id: string;
  comparison_scenario_id: string;
  calculation_type: string;
  currency_code: string;
  assumptions: Record<string, unknown>;
  result_amount_minor: number;
  result_amount_major: string;
  methodology_version: string;
  source_classification: string;
  explanation?: {
    quantity_difference?: string;
    unit_value?: string;
    rounding_policy?: string;
    formula?: string;
  };
  limitations: string[];
  created_at: string;
}

export interface FinancialCalculationListData {
  items: FinancialCalculationItem[];
  pagination: PaginationMeta;
}

export interface BenchmarkSummaryItem {
  id: string;
  benchmark_entity_id: string;
  anonymous_code: string;
  display_name: string;
  source_type: string;
  coverage_start: string;
  coverage_end: string;
  methodology_version: string;
  metrics: Record<string, number>;
}

export interface BenchmarkListData {
  items: BenchmarkSummaryItem[];
  pagination: PaginationMeta;
}

export function fetchFinancialCalculations(): Promise<FinancialCalculationListData> {
  return apiRequest<FinancialCalculationListData>("/revenueguard/calculations");
}

export function createFinancialCalculation(payload: {
  experiment_run_id: string;
  comparison_scenario_id: string;
  calculation_type: string;
  currency_code: string;
  economic_assumptions: { unit_value: string };
}): Promise<FinancialCalculationItem> {
  return apiRequest<FinancialCalculationItem>("/revenueguard/calculations", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchBenchmarkSummaries(): Promise<BenchmarkListData> {
  return apiRequest<BenchmarkListData>("/benchmarks/summaries");
}

export function createBenchmarkSummary(payload: {
  anonymous_code: string;
  display_name: string;
  source_type: "SYNTHETIC" | "APPROVED_AGGREGATE";
  metrics: Record<string, number>;
}): Promise<BenchmarkSummaryItem> {
  return apiRequest<BenchmarkSummaryItem>("/benchmarks/summaries", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function fetchPreferences(): Promise<Record<string, { value: unknown; updated_at: string }>> {
  return apiRequest("/preferences");
}

export function updatePreference(
  key: string,
  value: unknown
): Promise<{ preference_key: string; value: unknown; updated_at: string }> {
  return apiRequest(`/preferences/${encodeURIComponent(key)}`, {
    method: "PATCH",
    body: JSON.stringify({ value }),
  });
}
