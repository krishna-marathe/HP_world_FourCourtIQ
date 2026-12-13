import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Upload } from "lucide-react";
import { FormEvent, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  fetchDatasetRecords,
  fetchDatasets,
  fetchDatasetSummary,
  fetchDatasetValidation,
  generateSyntheticDataset,
  importCsvDataset,
} from "../api/contracts/datasets";
import { ApiClientError } from "../api/errors";
import { DataSourceBadge } from "../components/feedback/DataSourceBadge";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { LoadingState } from "../components/feedback/LoadingState";
import { StatusIndicator } from "../components/feedback/StatusIndicator";
import { PageHeader } from "../components/layout/PageHeader";
import { MetricCard } from "../components/ui/MetricCard";
import { PaginationControls } from "../components/ui/PaginationControls";
import { useWorkspace } from "../context/WorkspaceContext";

export function DataStudioPage() {
  const queryClient = useQueryClient();
  const { selectedDatasetVersionId, setSelectedDatasetVersionId } = useWorkspace();
  const [recordsPage, setRecordsPage] = useState(1);

  // Synthetic generator state
  const [genName, setGenName] = useState("Synthetic Daily Forecourt Demand");
  const [genFreq, setGenFreq] = useState<"DAILY" | "WEEKLY">("DAILY");
  const [genPeriods, setGenPeriods] = useState(30);
  const [genSeed, setGenSeed] = useState(42);
  const [genBaseDemand, setGenBaseDemand] = useState(120);

  // CSV upload state
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [csvName, setCsvName] = useState("");
  const [csvSourceType, setCsvSourceType] = useState<"SYNTHETIC" | "APPROVED_AGGREGATE">(
    "SYNTHETIC"
  );
  const [csvFreq, setCsvFreq] = useState<"DAILY" | "WEEKLY">("DAILY");
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const datasetsQuery = useQuery({
    queryKey: ["datasets"],
    queryFn: () => fetchDatasets(1, 50),
  });

  const activeVersionId =
    selectedDatasetVersionId ?? datasetsQuery.data?.items[0]?.latest_version_id ?? null;

  const summaryQuery = useQuery({
    queryKey: ["dataset-summary", activeVersionId],
    queryFn: () => fetchDatasetSummary(activeVersionId!),
    enabled: Boolean(activeVersionId),
  });

  const recordsQuery = useQuery({
    queryKey: ["dataset-records", activeVersionId, recordsPage],
    queryFn: () => fetchDatasetRecords(activeVersionId!, recordsPage, 10),
    enabled: Boolean(activeVersionId),
  });

  const validationQuery = useQuery({
    queryKey: ["dataset-validation", activeVersionId],
    queryFn: () => fetchDatasetValidation(activeVersionId!),
    enabled: Boolean(activeVersionId),
  });

  const generateMutation = useMutation({
    mutationFn: generateSyntheticDataset,
    onSuccess: (res) => {
      setSelectedDatasetVersionId(res.dataset_version_id);
      setRecordsPage(1);
      setActionMessage(
        res.reused_existing
          ? `Reused existing equivalent synthetic dataset (${res.record_count} records).`
          : `Generated synthetic dataset (${res.record_count} records).`
      );
      void queryClient.invalidateQueries({ queryKey: ["datasets"] });
      void queryClient.invalidateQueries({ queryKey: ["workspace-summary"] });
    },
  });

  const importMutation = useMutation({
    mutationFn: importCsvDataset,
    onSuccess: (res) => {
      setSelectedDatasetVersionId(res.dataset_version_id);
      setRecordsPage(1);
      setActionMessage(
        res.reused_existing
          ? `Duplicate canonical content detected: reused existing version (${res.record_count} records).`
          : `Imported dataset (${res.record_count} records, status: ${res.validation_status}).`
      );
      void queryClient.invalidateQueries({ queryKey: ["datasets"] });
      void queryClient.invalidateQueries({ queryKey: ["workspace-summary"] });
    },
  });

  function handleGenerate(e: FormEvent) {
    e.preventDefault();
    setActionMessage(null);
    generateMutation.mutate({
      name: genName,
      generator_code: "SYNTHETIC_WEEKLY_PATTERN",
      generation_config: {
        frequency: genFreq,
        period_count: genPeriods,
        seed: genSeed,
        base_demand: genBaseDemand,
      },
    });
  }

  function handleImport(e: FormEvent) {
    e.preventDefault();
    if (!csvFile) return;
    setActionMessage(null);
    const fd = new FormData();
    fd.append("file", csvFile);
    fd.append("name", csvName || csvFile.name.replace(/\.csv$/i, ""));
    fd.append("source_type", csvSourceType);
    fd.append("schema_version", "aggregate-service-v1");
    fd.append("frequency", csvFreq);
    importMutation.mutate(fd);
  }

  const mutationError = (generateMutation.error ?? importMutation.error) as ApiClientError | null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Data Studio"
        description="Import validated aggregate CSVs, generate controlled synthetic sequences, and inspect dataset provenance."
      />

      {actionMessage ? (
        <div className="rounded-lg border border-success/40 bg-success/10 px-4 py-3 text-sm text-success">
          {actionMessage}
        </div>
      ) : null}

      {mutationError ? (
        <ErrorState
          title="Dataset operation failed"
          message={mutationError.message}
          code={mutationError.code}
        />
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleGenerate}
          className="space-y-4 rounded-xl border border-border bg-surface p-5"
        >
          <h2 className="text-base font-semibold text-text-primary">
            Generate Controlled Synthetic Dataset
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="text-xs text-text-secondary sm:col-span-2">
              Dataset Name
              <input
                type="text"
                required
                value={genName}
                onChange={(e) => setGenName(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
              />
            </label>
            <label className="text-xs text-text-secondary">
              Frequency
              <select
                value={genFreq}
                onChange={(e) => setGenFreq(e.target.value as "DAILY" | "WEEKLY")}
                className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
              >
                <option value="DAILY">DAILY</option>
                <option value="WEEKLY">WEEKLY</option>
              </select>
            </label>
            <label className="text-xs text-text-secondary">
              Periods
              <input
                type="number"
                min={1}
                max={10000}
                value={genPeriods}
                onChange={(e) => setGenPeriods(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
              />
            </label>
            <label className="text-xs text-text-secondary">
              Seed
              <input
                type="number"
                value={genSeed}
                onChange={(e) => setGenSeed(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
              />
            </label>
            <label className="text-xs text-text-secondary">
              Base Demand
              <input
                type="number"
                min={1}
                value={genBaseDemand}
                onChange={(e) => setGenBaseDemand(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
              />
            </label>
          </div>
          <button
            type="submit"
            disabled={generateMutation.isPending}
            className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50"
          >
            {generateMutation.isPending ? "Generating..." : "Generate Synthetic Dataset"}
          </button>
        </form>

        <form
          onSubmit={handleImport}
          className="space-y-4 rounded-xl border border-border bg-surface p-5"
        >
          <h2 className="text-base font-semibold text-text-primary">
            Import Aggregate CSV (aggregate-service-v1)
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="text-xs text-text-secondary sm:col-span-2">
              Dataset Name
              <input
                type="text"
                placeholder="e.g., Aggregate Q1 Sample"
                value={csvName}
                onChange={(e) => setCsvName(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
              />
            </label>
            <label className="text-xs text-text-secondary">
              Source Classification
              <select
                value={csvSourceType}
                onChange={(e) =>
                  setCsvSourceType(e.target.value as "SYNTHETIC" | "APPROVED_AGGREGATE")
                }
                className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
              >
                <option value="SYNTHETIC">SYNTHETIC</option>
                <option value="APPROVED_AGGREGATE">APPROVED_AGGREGATE</option>
              </select>
            </label>
            <label className="text-xs text-text-secondary">
              Frequency
              <select
                value={csvFreq}
                onChange={(e) => setCsvFreq(e.target.value as "DAILY" | "WEEKLY")}
                className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
              >
                <option value="DAILY">DAILY</option>
                <option value="WEEKLY">WEEKLY</option>
              </select>
            </label>
            <label className="text-xs text-text-secondary sm:col-span-2">
              CSV File (max 10 MB)
              <input
                type="file"
                accept=".csv"
                required
                onChange={(e) => setCsvFile(e.target.files?.[0] ?? null)}
                className="mt-1 block w-full text-xs text-text-secondary file:mr-3 file:rounded-md file:border-0 file:bg-surface-elevated file:px-3 file:py-2 file:text-xs file:font-medium file:text-text-primary"
              />
            </label>
          </div>
          <button
            type="submit"
            disabled={importMutation.isPending || !csvFile}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>{importMutation.isPending ? "Importing..." : "Validate & Import CSV"}</span>
          </button>
        </form>
      </div>

      {datasetsQuery.isLoading ? (
        <LoadingState message="Loading dataset catalogue..." />
      ) : datasetsQuery.isError ? (
        <ErrorState
          title="Failed to load datasets"
          message={datasetsQuery.error.message}
          onRetry={() => void datasetsQuery.refetch()}
        />
      ) : !datasetsQuery.data?.items.length ? (
        <EmptyState
          title="No datasets in catalogue"
          description="Generate a controlled synthetic dataset or import a valid aggregate-service-v1 CSV above."
        />
      ) : (
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-surface p-5">
            <h2 className="mb-3 text-base font-semibold text-text-primary">Dataset Catalogue</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border text-xs uppercase text-text-muted">
                  <tr>
                    <th className="py-2 pr-4">Name</th>
                    <th className="py-2 pr-4">Classification</th>
                    <th className="py-2 pr-4">Frequency</th>
                    <th className="py-2 pr-4">Records</th>
                    <th className="py-2">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {datasetsQuery.data.items.map((ds) => {
                    const isSelected = ds.latest_version_id === activeVersionId;
                    return (
                      <tr key={ds.id} className={isSelected ? "bg-primary/5" : ""}>
                        <td className="py-2.5 pr-4 font-medium text-text-primary">{ds.name}</td>
                        <td className="py-2.5 pr-4">
                          <DataSourceBadge sourceType={ds.source_type} />
                        </td>
                        <td className="py-2.5 pr-4 font-mono text-xs text-text-secondary">
                          {ds.frequency ?? "—"}
                        </td>
                        <td className="py-2.5 pr-4 tabular-nums text-text-secondary">
                          {ds.record_count ?? 0}
                        </td>
                        <td className="py-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedDatasetVersionId(ds.latest_version_id);
                              setRecordsPage(1);
                            }}
                            className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 text-xs font-medium text-text-primary hover:bg-surface-hover"
                          >
                            {isSelected ? "Selected" : "Inspect"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {summaryQuery.data ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <MetricCard label="Records" value={summaryQuery.data.record_count} />
              <MetricCard label="Total Demand" value={summaryQuery.data.total_demand} />
              <MetricCard label="Mean Demand" value={summaryQuery.data.mean_demand.toFixed(2)} />
              <MetricCard
                label="Median Demand"
                value={summaryQuery.data.median_demand.toFixed(2)}
              />
            </div>
          ) : null}

          {validationQuery.data ? (
            <div className="rounded-xl border border-border bg-surface p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-text-primary">Validation Report</h3>
                <StatusIndicator
                  label={validationQuery.data.validation_status}
                  tone={
                    validationQuery.data.validation_status === "PASSED"
                      ? "success"
                      : validationQuery.data.validation_status === "PASSED_WITH_WARNINGS"
                        ? "warning"
                        : "error"
                  }
                />
              </div>
              <p className="mt-2 text-xs text-text-secondary">
                Examined {validationQuery.data.examined_record_count} records ·{" "}
                {validationQuery.data.error_count} errors · {validationQuery.data.warning_count}{" "}
                warnings
              </p>
            </div>
          ) : null}

          {recordsQuery.data ? (
            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-surface p-5">
                <h3 className="mb-3 text-sm font-semibold text-text-primary">
                  Historical Demand Profile (Current Page)
                </h3>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={recordsQuery.data.items.map((r) => ({
                        period: `P${r.period_index}`,
                        demand: r.demand_count,
                      }))}
                    >
                      <CartesianGrid stroke="#2A3850" strokeDasharray="3 3" />
                      <XAxis dataKey="period" stroke="#94A3B8" tick={{ fontSize: 11 }} />
                      <YAxis stroke="#94A3B8" tick={{ fontSize: 11 }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#111C30",
                          borderColor: "#2A3850",
                          color: "#F1F5F9",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="demand"
                        name="Demand Count"
                        stroke="#60A5FA"
                        fill="#3B82F6"
                        fillOpacity={0.2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-surface p-5">
                <h3 className="mb-3 text-sm font-semibold text-text-primary">
                  Aggregate Observations
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-border uppercase text-text-muted">
                      <tr>
                        <th className="py-2 pr-4">Period Index</th>
                        <th className="py-2 pr-4">Period Start (UTC)</th>
                        <th className="py-2 pr-4">Demand Count</th>
                        <th className="py-2">Completed Count</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60 tabular-nums">
                      {recordsQuery.data.items.map((r) => (
                        <tr key={r.id}>
                          <td className="py-2 pr-4">{r.period_index}</td>
                          <td className="py-2 pr-4 font-mono">{r.period_start}</td>
                          <td className="py-2 pr-4">{r.demand_count}</td>
                          <td className="py-2">{r.completed_count ?? "null"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <PaginationControls
                  page={recordsQuery.data.pagination.page}
                  totalPages={recordsQuery.data.pagination.total_pages}
                  totalItems={recordsQuery.data.pagination.total_items}
                  onPageChange={setRecordsPage}
                />
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
