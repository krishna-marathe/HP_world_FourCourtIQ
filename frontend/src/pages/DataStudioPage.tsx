import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, Search, Upload } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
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
  fetchDatasetSeries,
  fetchDatasetSummary,
  fetchDatasetValidation,
  generateSyntheticDataset,
  importCsvDataset,
} from "../api/contracts/datasets";
import { ApiClientError } from "../api/errors";
import { DataSourceBadge } from "../components/feedback/DataSourceBadge";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { StatusIndicator } from "../components/feedback/StatusIndicator";
import { PageHeader } from "../components/layout/PageHeader";
import { Accordion } from "../components/ui/Accordion";
import { ChartContainer } from "../components/ui/ChartContainer";
import { CopyableId } from "../components/ui/CopyableId";
import { MetricCard } from "../components/ui/MetricCard";
import { PaginationControls } from "../components/ui/PaginationControls";
import { SkeletonBlock } from "../components/ui/SkeletonBlock";
import { Tabs } from "../components/ui/Tabs";
import { useToast } from "../hooks/useAppContexts";
import { useWorkspace } from "../hooks/useAppContexts";
import {
  formatDateTime,
  formatFrequencyLabel,
  formatStatusLabel,
} from "../utils/formatters";

export function DataStudioPage() {
  const queryClient = useQueryClient();
  const { notify } = useToast();
  const { selectedDatasetVersionId, setSelectedDatasetVersionId } = useWorkspace();
  const [recordsPage, setRecordsPage] = useState(1);
  const [activeTab, setActiveTab] = useState("generate");
  const [searchTerm, setSearchTerm] = useState("");
  const [sourceFilter, setSourceFilter] = useState("ALL");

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

  const datasetsQuery = useQuery({
    queryKey: ["datasets"],
    queryFn: () => fetchDatasets(1, 50),
  });

  const filteredItems = (datasetsQuery.data?.items ?? []).filter((ds) => {
    const matchesSearch = ds.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSource = sourceFilter === "ALL" || ds.source_type === sourceFilter;
    return matchesSearch && matchesSource;
  });

  const activeVersionId =
    selectedDatasetVersionId ?? datasetsQuery.data?.items[0]?.latest_version_id ?? null;

  const activeDataset = datasetsQuery.data?.items.find(
    (d) => d.latest_version_id === activeVersionId
  );

  const summaryQuery = useQuery({
    queryKey: ["dataset-summary", activeVersionId],
    queryFn: () => fetchDatasetSummary(activeVersionId!),
    enabled: Boolean(activeVersionId),
  });

  const recordsQuery = useQuery({
    queryKey: ["dataset-records", activeVersionId, recordsPage],
    queryFn: () => fetchDatasetRecords(activeVersionId!, recordsPage, 12),
    enabled: Boolean(activeVersionId),
  });

  const validationQuery = useQuery({
    queryKey: ["dataset-validation", activeVersionId],
    queryFn: () => fetchDatasetValidation(activeVersionId!),
    enabled: Boolean(activeVersionId),
  });

  const seriesQuery = useQuery({
    queryKey: ["dataset-series", activeVersionId],
    queryFn: () => fetchDatasetSeries(activeVersionId!, 240),
    enabled: Boolean(activeVersionId),
  });

  const generateMutation = useMutation({
    mutationFn: generateSyntheticDataset,
    onSuccess: (res) => {
      setSelectedDatasetVersionId(res.dataset_version_id);
      setRecordsPage(1);
      notify(
        res.reused_existing
          ? `Reused existing equivalent synthetic dataset (${res.record_count} records).`
          : `Generated synthetic dataset (${res.record_count} records).`,
        "success"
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
      notify(
        res.reused_existing
          ? `Duplicate content detected: reused existing version (${res.record_count} records).`
          : `Imported dataset (${res.record_count} records).`,
        "success"
      );
      void queryClient.invalidateQueries({ queryKey: ["datasets"] });
      void queryClient.invalidateQueries({ queryKey: ["workspace-summary"] });
    },
  });

  function handleGenerate(e: FormEvent) {
    e.preventDefault();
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
        actions={
          activeVersionId ? (
            <Link
              to="/demand-intelligence"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover"
            >
              <span>Forecast Selected Dataset</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null
        }
      />

      {mutationError ? (
        <ErrorState
          title="Dataset operation failed"
          message={mutationError.message}
          code={mutationError.code}
        />
      ) : null}

      <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-text-primary">Dataset Acquisition</h2>
            <p className="text-xs text-text-secondary">
              All datasets are validated against <span className="font-mono">aggregate-service-v1</span>{" "}
              and fingerprinted with SHA-256.
            </p>
          </div>
          <Tabs
            activeTab={activeTab}
            onChange={setActiveTab}
            tabs={[
              { id: "generate", label: "Synthetic Generator" },
              { id: "import", label: "CSV Import" },
            ]}
          />
        </div>

        {activeTab === "generate" ? (
          <form onSubmit={handleGenerate} className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <label className="text-xs text-text-secondary lg:col-span-2">
                Dataset Name
                <input
                  type="text"
                  required
                  value={genName}
                  onChange={(e) => setGenName(e.target.value)}
                  className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
                />
              </label>
              <label className="text-xs text-text-secondary">
                Frequency
                <select
                  value={genFreq}
                  onChange={(e) => {
                    const nextFreq = e.target.value as "DAILY" | "WEEKLY";
                    setGenFreq(nextFreq);
                    if (
                      genName === "Synthetic Daily Forecourt Demand" ||
                      genName === "Synthetic Weekly Forecourt Demand"
                    ) {
                      setGenName(
                        nextFreq === "DAILY"
                          ? "Synthetic Daily Forecourt Demand"
                          : "Synthetic Weekly Forecourt Demand"
                      );
                    }
                  }}
                  className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
                >
                  <option value="DAILY">Daily</option>
                  <option value="WEEKLY">Weekly</option>
                </select>
              </label>
              <label className="text-xs text-text-secondary">
                Periods (1–10,000)
                <input
                  type="number"
                  min={1}
                  max={10000}
                  value={genPeriods}
                  onChange={(e) => setGenPeriods(Number(e.target.value))}
                  className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
                />
              </label>
              <div className="grid grid-cols-2 gap-2">
                <label className="text-xs text-text-secondary">
                  Seed
                  <input
                    type="number"
                    value={genSeed}
                    onChange={(e) => setGenSeed(Number(e.target.value))}
                    className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-2 text-sm text-text-primary"
                  />
                </label>
                <label className="text-xs text-text-secondary">
                  Base Mean
                  <input
                    type="number"
                    min={1}
                    value={genBaseDemand}
                    onChange={(e) => setGenBaseDemand(Number(e.target.value))}
                    className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-2 text-sm text-text-primary"
                  />
                </label>
              </div>
            </div>
            <button
              type="submit"
              disabled={generateMutation.isPending}
              className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50"
            >
              {generateMutation.isPending ? "Generating..." : "Generate Synthetic Dataset"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleImport} className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <label className="text-xs text-text-secondary lg:col-span-2">
                Dataset Name
                <input
                  type="text"
                  placeholder="e.g., Aggregate Q1 Sample"
                  value={csvName}
                  onChange={(e) => setCsvName(e.target.value)}
                  className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
                />
              </label>
              <label className="text-xs text-text-secondary">
                Source Classification
                <select
                  value={csvSourceType}
                  onChange={(e) =>
                    setCsvSourceType(e.target.value as "SYNTHETIC" | "APPROVED_AGGREGATE")
                  }
                  className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
                >
                  <option value="SYNTHETIC">Synthetic Dataset</option>
                  <option value="APPROVED_AGGREGATE">Approved Aggregate</option>
                </select>
              </label>
              <label className="text-xs text-text-secondary">
                Frequency
                <select
                  value={csvFreq}
                  onChange={(e) => setCsvFreq(e.target.value as "DAILY" | "WEEKLY")}
                  className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
                >
                  <option value="DAILY">Daily</option>
                  <option value="WEEKLY">Weekly</option>
                </select>
              </label>
              <label className="text-xs text-text-secondary sm:col-span-2 lg:col-span-4">
                CSV File (UTF-8, max 10 MB, columns: period_index, period_start, demand_count,
                optional completed_count)
                <input
                  type="file"
                  accept=".csv"
                  required
                  onChange={(e) => setCsvFile(e.target.files?.[0] ?? null)}
                  className="mt-1 block w-full rounded-md border border-dashed border-border bg-surface-elevated p-2 text-xs text-text-secondary file:mr-3 file:rounded-md file:border-0 file:bg-primary file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white"
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={importMutation.isPending || !csvFile}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>{importMutation.isPending ? "Validating & Importing..." : "Validate & Import CSV"}</span>
            </button>
          </form>
        )}
      </section>

      {datasetsQuery.isLoading ? (
        <SkeletonBlock className="h-40 w-full" />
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
          <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-text-primary">Dataset Catalogue</h2>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-text-muted"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    placeholder="Filter datasets..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    aria-label="Filter datasets by name"
                    className="h-8 rounded-md border border-border bg-surface-elevated pl-8 pr-3 text-xs text-text-primary"
                  />
                </div>
                <select
                  value={sourceFilter}
                  onChange={(e) => setSourceFilter(e.target.value)}
                  aria-label="Filter by source classification"
                  className="h-8 rounded-md border border-border bg-surface-elevated px-2.5 text-xs text-text-primary"
                >
                  <option value="ALL">All Sources</option>
                  <option value="SYNTHETIC">Synthetic</option>
                  <option value="APPROVED_AGGREGATE">Approved Aggregate</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border uppercase text-text-muted">
                  <tr>
                    <th className="py-2 pr-4">Dataset</th>
                    <th className="py-2 pr-4">Classification</th>
                    <th className="py-2 pr-4">Frequency</th>
                    <th className="py-2 pr-4">Records</th>
                    <th className="py-2 pr-4">Created</th>
                    <th className="py-2">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {filteredItems.map((ds) => {
                    const isSelected = ds.latest_version_id === activeVersionId;
                    return (
                      <tr key={ds.id} className={isSelected ? "bg-nav-selected-bg/30" : ""}>
                        <td className="py-2.5 pr-4">
                          <div className="font-medium text-text-primary">{ds.name}</div>
                          {ds.latest_version_id ? (
                            <div className="mt-0.5">
                              <CopyableId id={ds.latest_version_id} label="Ver" />
                            </div>
                          ) : null}
                        </td>
                        <td className="py-2.5 pr-4">
                          <DataSourceBadge sourceType={ds.source_type} />
                        </td>
                        <td className="py-2.5 pr-4 text-text-secondary">
                          {formatFrequencyLabel(ds.frequency)}
                        </td>
                        <td className="py-2.5 pr-4 tabular-nums text-text-secondary">
                          {ds.record_count ?? 0}
                        </td>
                        <td className="py-2.5 pr-4 text-text-muted">
                          {formatDateTime(ds.created_at)}
                        </td>
                        <td className="py-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedDatasetVersionId(ds.latest_version_id);
                              setRecordsPage(1);
                            }}
                            className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                              isSelected
                                ? "border-primary bg-nav-selected-bg text-nav-selected-text"
                                : "border-border bg-surface-elevated text-text-primary hover:bg-surface-hover"
                            }`}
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
          </section>

          {summaryQuery.data ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <MetricCard label="Observations" value={summaryQuery.data.record_count} />
              <MetricCard label="Total Demand" value={summaryQuery.data.total_demand} />
              <MetricCard
                label="Mean Demand"
                value={summaryQuery.data.mean_demand.toFixed(2)}
                subtitle="entities / period"
              />
              <MetricCard
                label="Median Demand"
                value={summaryQuery.data.median_demand.toFixed(2)}
                subtitle="entities / period"
              />
            </div>
          ) : null}

          {seriesQuery.data ? (
            <ChartContainer
              title={`Historical Demand Profile${activeDataset ? ` — ${activeDataset.name}` : ""}`}
              description={
                seriesQuery.data.series_mode === "EXACT"
                  ? `Exact full series (${seriesQuery.data.returned_points} of ${seriesQuery.data.total_records} ${formatFrequencyLabel(seriesQuery.data.frequency).toLowerCase()} observations, ${seriesQuery.data.coverage_start.slice(0, 10)} to ${seriesQuery.data.coverage_end.slice(0, 10)}).`
                  : `Bounded bucketed mean (${seriesQuery.data.returned_points} buckets of ${seriesQuery.data.bucket_size} periods across ${seriesQuery.data.total_records} total observations, ${seriesQuery.data.coverage_start.slice(0, 10)} to ${seriesQuery.data.coverage_end.slice(0, 10)}).`
              }
              unit="entities / period"
              sourceType={activeDataset?.source_type}
              limitation={
                seriesQuery.data.series_mode === "EXACT"
                  ? "Displays every observation in the selected dataset version; use the paginated table below for row-level inspection."
                  : `Series aggregated using deterministic ${seriesQuery.data.bucket_size}-period bucket means for bounded rendering; inspect exact raw rows in the paginated table below.`
              }
            >
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={seriesQuery.data.points.map((r) => ({
                      period: r.period_start.slice(0, 10),
                      demand: r.demand_count,
                    }))}
                  >
                    <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" />
                    <XAxis dataKey="period" stroke="var(--chart-axis)" tick={{ fontSize: 11 }} />
                    <YAxis stroke="var(--chart-axis)" tick={{ fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--chart-tooltip-bg)",
                        borderColor: "var(--chart-tooltip-border)",
                        color: "var(--color-text-primary)",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="demand"
                      name="Demand Count"
                      stroke="var(--chart-historical)"
                      fill="var(--chart-historical)"
                      fillOpacity={0.18}
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </ChartContainer>
          ) : null}

          {validationQuery.data ? (
            <Accordion
              title="Validation Report & Data Provenance"
              subtitle={`Status: ${formatStatusLabel(validationQuery.data.validation_status)} · ${validationQuery.data.examined_record_count} records examined`}
            >
              <div className="space-y-3 text-xs">
                <div className="flex flex-wrap items-center gap-3">
                  <StatusIndicator
                    label={formatStatusLabel(validationQuery.data.validation_status)}
                    tone={
                      validationQuery.data.validation_status === "PASSED"
                        ? "success"
                        : validationQuery.data.validation_status === "PASSED_WITH_WARNINGS"
                          ? "warning"
                          : "error"
                    }
                  />
                  <span className="text-text-secondary">
                    Errors: {validationQuery.data.error_count} · Warnings:{" "}
                    {validationQuery.data.warning_count} · Validator v
                    {validationQuery.data.validator_version}
                  </span>
                </div>
                {validationQuery.data.issues.length > 0 ? (
                  <ul className="space-y-1 rounded-lg border border-border bg-surface-elevated p-3">
                    {validationQuery.data.issues.map((iss, idx) => (
                      <li key={idx} className="text-text-secondary">
                        <span className="font-mono text-warning">[{iss.rule_id}]</span> {iss.message}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </Accordion>
          ) : null}

          {recordsQuery.data ? (
            <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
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
                        <td className="py-2 pr-4 font-mono text-text-secondary">{r.period_start}</td>
                        <td className="py-2 pr-4 font-medium">{r.demand_count}</td>
                        <td className="py-2 text-text-secondary">
                          {r.completed_count ?? "Not supplied"}
                        </td>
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
            </section>
          ) : null}
        </div>
      )}
    </div>
  );
}
