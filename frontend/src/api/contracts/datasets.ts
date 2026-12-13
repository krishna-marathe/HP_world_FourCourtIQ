import { apiRequest, PaginationMeta } from "../client";

export interface DatasetSummaryItem {
  id: string;
  name: string;
  description: string | null;
  source_type: string;
  status: string;
  latest_version_id: string | null;
  frequency: string | null;
  record_count: number | null;
  created_at: string;
}

export interface DatasetListData {
  items: DatasetSummaryItem[];
  pagination: PaginationMeta;
}

export interface DatasetImportResponse {
  dataset_id: string;
  dataset_version_id: string;
  source_type: string;
  frequency: string;
  validation_status: string;
  record_count: number;
  content_hash: string;
  validation_report_id: string;
  reused_existing: boolean;
}

export interface DatasetSummaryStats {
  dataset_version_id: string;
  frequency: string;
  source_type: string;
  record_count: number;
  total_demand: number;
  mean_demand: number;
  median_demand: number;
  std_demand: number | null;
  min_demand: number;
  max_demand: number;
  missing_completed_count: number;
  total_completed: number | null;
}

export interface AggregateRecordItem {
  id: string;
  period_index: number;
  period_start: string;
  demand_count: number;
  completed_count: number | null;
}

export interface AggregateRecordListData {
  items: AggregateRecordItem[];
  pagination: PaginationMeta;
}

export interface DatasetSeriesPoint {
  period_index: number;
  period_start: string;
  demand_count: number;
  min_demand: number;
  max_demand: number;
  point_count: number;
}

export interface DatasetSeriesData {
  dataset_version_id: string;
  frequency: string;
  source_type: string;
  series_mode: "EXACT" | "BUCKET_MEAN";
  total_records: number;
  returned_points: number;
  bucket_size: number;
  coverage_start: string;
  coverage_end: string;
  points: DatasetSeriesPoint[];
}

export interface ValidationReportData {
  id: string;
  dataset_version_id: string | null;
  validation_status: string;
  examined_record_count: number;
  error_count: number;
  warning_count: number;
  validator_version: string;
  validation_timestamp: string;
  issues: Array<{
    rule_id: string;
    severity: string;
    row_number: number | null;
    field: string | null;
    message: string;
  }>;
  issues_truncated: boolean;
}

export function fetchDatasets(page = 1, pageSize = 20): Promise<DatasetListData> {
  return apiRequest<DatasetListData>(`/datasets?page=${page}&page_size=${pageSize}`);
}

export function generateSyntheticDataset(payload: {
  name: string;
  description?: string;
  generator_code: string;
  generation_config: {
    frequency: "DAILY" | "WEEKLY";
    period_count: number;
    seed: number;
    base_demand: number;
  };
}): Promise<DatasetImportResponse> {
  return apiRequest<DatasetImportResponse>("/datasets/generate", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function importCsvDataset(formData: FormData): Promise<DatasetImportResponse> {
  return apiRequest<DatasetImportResponse>("/datasets/import", {
    method: "POST",
    body: formData,
  });
}

export function fetchDatasetSummary(versionId: string): Promise<DatasetSummaryStats> {
  return apiRequest<DatasetSummaryStats>(`/dataset-versions/${versionId}/summary`);
}

export function fetchDatasetRecords(
  versionId: string,
  page = 1,
  pageSize = 10
): Promise<AggregateRecordListData> {
  return apiRequest<AggregateRecordListData>(
    `/dataset-versions/${versionId}/records?page=${page}&page_size=${pageSize}`
  );
}

export function fetchDatasetValidation(versionId: string): Promise<ValidationReportData> {
  return apiRequest<ValidationReportData>(`/dataset-versions/${versionId}/validation`);
}

export function fetchDatasetSeries(versionId: string, maxPoints = 240): Promise<DatasetSeriesData> {
  return apiRequest<DatasetSeriesData>(
    `/dataset-versions/${versionId}/series?max_points=${maxPoints}`
  );
}
