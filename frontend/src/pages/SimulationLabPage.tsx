import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { apiRequest } from "../api/client";
import { fetchDatasets } from "../api/contracts/datasets";
import {
  createExperiment,
  executeExperiment,
  fetchExperimentRunResults,
  fetchExperiments,
} from "../api/contracts/experiments";
import { ApiClientError } from "../api/errors";
import { DataSourceBadge } from "../components/feedback/DataSourceBadge";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { StatusIndicator } from "../components/feedback/StatusIndicator";
import { PageHeader } from "../components/layout/PageHeader";
import { ChartContainer } from "../components/ui/ChartContainer";
import { CopyableId } from "../components/ui/CopyableId";
import { SkeletonBlock } from "../components/ui/SkeletonBlock";
import { useToast } from "../context/ToastContext";
import { useWorkspace } from "../context/WorkspaceContext";
import {
  formatDateTime,
  formatMetricLabel,
  formatStatusLabel,
  formatUnitLabel,
} from "../utils/formatters";

interface SensitivityData {
  run_id: string;
  ephemeral: boolean;
  factors: number[];
  results: Array<{
    scenario_name: string;
    arrival_factor: number;
    arrival_rate_per_period: number;
    wait_p90: number | null;
    throughput: number | null;
  }>;
  note: string;
}

export function SimulationLabPage() {
  const queryClient = useQueryClient();
  const { notify } = useToast();
  const { selectedRunId, setSelectedRunId } = useWorkspace();
  const [expName, setExpName] = useState("Multi-Channel Capacity Experiment");
  const [datasetVersionId, setDatasetVersionId] = useState("");
  const [arrivalRate, setArrivalRate] = useState(12.0);
  const [serviceTime, setServiceTime] = useState(0.12);
  const [horizon, setHorizon] = useState(24);
  const [replications, setReplications] = useState(20);
  const [seed, setSeed] = useState(42);
  const [baseChannels, setBaseChannels] = useState(2);
  const [altAChannels, setAltAChannels] = useState(3);
  const [altBChannels, setAltBChannels] = useState(4);

  const datasetsQuery = useQuery({
    queryKey: ["datasets"],
    queryFn: () => fetchDatasets(1, 50),
  });

  const experimentsQuery = useQuery({
    queryKey: ["experiments"],
    queryFn: () => fetchExperiments(1, 50),
  });

  const activeRunId =
    selectedRunId ?? experimentsQuery.data?.items.find((e) => e.latest_run_id)?.latest_run_id ?? null;

  const resultsQuery = useQuery({
    queryKey: ["run-results", activeRunId],
    queryFn: () => fetchExperimentRunResults(activeRunId!),
    enabled: Boolean(activeRunId),
  });

  const runMutation = useMutation({
    mutationFn: async () => {
      const created = await createExperiment({
        name: expName,
        dataset_version_id: datasetVersionId || null,
        source_type: "SYNTHETIC",
        configuration: {
          arrival_rate_per_period: arrivalRate,
          mean_service_time: serviceTime,
          horizon_periods: horizon,
          replications,
          seed,
        },
        scenarios: [
          {
            name: `Baseline (${baseChannels} Channels)`,
            role: "BASELINE",
            configuration: { service_channels: baseChannels },
          },
          {
            name: `Alternative A (${altAChannels} Channels)`,
            role: "ALTERNATIVE",
            configuration: { service_channels: altAChannels },
          },
          {
            name: `Alternative B (${altBChannels} Channels)`,
            role: "ALTERNATIVE",
            configuration: { service_channels: altBChannels },
          },
        ],
      });
      return executeExperiment(created.id);
    },
    onSuccess: (run) => {
      setSelectedRunId(run.id);
      notify(`Experiment executed (${run.completed_evaluation_count} replications).`, "success");
      void queryClient.invalidateQueries({ queryKey: ["experiments"] });
      void queryClient.invalidateQueries({ queryKey: ["workspace-summary"] });
    },
  });

  const sensitivityMutation = useMutation({
    mutationFn: (runId: string) =>
      apiRequest<SensitivityData>(`/experiment-runs/${runId}/sensitivity`, {
        method: "POST",
      }),
    onSuccess: () => {
      notify("Ephemeral sensitivity evaluation completed.", "info");
    },
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    runMutation.mutate();
  }

  const err = runMutation.error as ApiClientError | null;

  // Build sensitivity chart rows grouped by arrival_factor
  const sensitivityChartData = (() => {
    if (!sensitivityMutation.data) return [];
    const byFactor = new Map<number, Record<string, number | string>>();
    for (const r of sensitivityMutation.data.results) {
      const entry = byFactor.get(r.arrival_factor) ?? {
        factor: `${Math.round(r.arrival_factor * 100)}%`,
      };
      if (r.wait_p90 !== null) entry[r.scenario_name] = r.wait_p90;
      byFactor.set(r.arrival_factor, entry);
    }
    return Array.from(byFactor.values());
  })();
  const sensitivityScenarios = sensitivityMutation.data
    ? Array.from(new Set(sensitivityMutation.data.results.map((r) => r.scenario_name)))
    : [];
  const lineColors = ["var(--chart-baseline)", "var(--chart-alt-a)", "var(--chart-alt-b)"];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Simulation Lab"
        description="Configure and execute generic fictional SimPy service-queue experiments (1 baseline + â‰¥2 alternatives)."
        actions={
          activeRunId ? (
            <Link
              to="/scenario-comparison"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover"
            >
              <span>Compare Scenarios</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null
        }
      />

      {err ? <ErrorState title="Simulation failed" message={err.message} code={err.code} /> : null}

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl border border-border bg-surface p-5 shadow-sm"
      >
        <div>
          <h2 className="text-sm font-semibold text-text-primary">
            1. Experiment Identity & Reference Context
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="text-xs text-text-secondary">
              Experiment Name
              <input
                type="text"
                required
                value={expName}
                onChange={(e) => setExpName(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
              />
            </label>
            <label className="text-xs text-text-secondary">
              Optional Reference Dataset
              <select
                value={datasetVersionId}
                onChange={(e) => setDatasetVersionId(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
              >
                <option value="">Independent Fictional Configuration</option>
                {datasetsQuery.data?.items.map((ds) => (
                  <option key={ds.id} value={ds.latest_version_id ?? ""}>
                    {ds.name} ({ds.source_type})
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="border-t border-border pt-4">
          <h2 className="text-sm font-semibold text-text-primary">
            2. Abstract Queue Parameters & Reproducibility
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <label className="text-xs text-text-secondary">
              Arrival Rate (entities / period)
              <input
                type="number"
                step="0.5"
                min="0"
                value={arrivalRate}
                onChange={(e) => setArrivalRate(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
              />
            </label>
            <label className="text-xs text-text-secondary">
              Mean Service Time (abstract units)
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={serviceTime}
                onChange={(e) => setServiceTime(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
              />
            </label>
            <label className="text-xs text-text-secondary">
              Horizon (abstract periods)
              <input
                type="number"
                min={1}
                max={100}
                value={horizon}
                onChange={(e) => setHorizon(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
              />
            </label>
            <label className="text-xs text-text-secondary">
              Replications (1â€“100)
              <input
                type="number"
                min={1}
                max={100}
                value={replications}
                onChange={(e) => setReplications(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
              />
            </label>
            <label className="text-xs text-text-secondary">
              Random Seed (PCG64)
              <input
                type="number"
                value={seed}
                onChange={(e) => setSeed(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
              />
            </label>
          </div>
        </div>

        <div className="border-t border-border pt-4">
          <h2 className="text-sm font-semibold text-text-primary">
            3. Comparative Scenario Capacity (Service Channels)
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="text-xs text-text-secondary">
              Baseline Channels
              <input
                type="number"
                min={1}
                max={20}
                value={baseChannels}
                onChange={(e) => setBaseChannels(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
              />
            </label>
            <label className="text-xs text-text-secondary">
              Alternative A Channels
              <input
                type="number"
                min={1}
                max={20}
                value={altAChannels}
                onChange={(e) => setAltAChannels(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
              />
            </label>
            <label className="text-xs text-text-secondary">
              Alternative B Channels
              <input
                type="number"
                min={1}
                max={20}
                value={altBChannels}
                onChange={(e) => setAltBChannels(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
              />
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={runMutation.isPending}
          className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50"
        >
          {runMutation.isPending ? "Running SimPy Replications..." : "Create & Execute Experiment"}
        </button>
      </form>

      {experimentsQuery.isLoading ? (
        <SkeletonBlock className="h-48 w-full" />
      ) : !experimentsQuery.data?.items.length ? (
        <EmptyState
          title="No experiments executed yet"
          description="Configure a baseline and at least two alternative scenarios above to run a SimPy simulation."
        />
      ) : (
        <div className="space-y-6">
          <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
            <h3 className="mb-3 text-sm font-semibold text-text-primary">
              Persisted Experiments
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {experimentsQuery.data.items.map((exp) => {
                const isSelected = exp.latest_run_id === activeRunId;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => exp.latest_run_id && setSelectedRunId(exp.latest_run_id)}
                    className={`rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${
                      isSelected
                        ? "border-primary bg-nav-selected-bg text-nav-selected-text"
                        : "border-border bg-surface-elevated text-text-secondary hover:bg-surface-hover"
                    }`}
                  >
                    <div className="font-semibold text-text-primary">{exp.name}</div>
                    <div className="mt-0.5 text-[11px] text-text-muted">
                      {formatDateTime(exp.created_at)}
                    </div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <DataSourceBadge sourceType={exp.source_type} />
                      <StatusIndicator label={formatStatusLabel(exp.status)} tone="success" />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {resultsQuery.data ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface px-5 py-3.5 shadow-sm">
                <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary">
                  <span>Active Run:</span>
                  <CopyableId id={resultsQuery.data.run_id} label="Run" />
                  <span>· Ephemeral +/-20% arrival sensitivity check available</span>
                </div>
                <button
                  type="button"
                  disabled={sensitivityMutation.isPending}
                  onClick={() => activeRunId && sensitivityMutation.mutate(activeRunId)}
                  className="rounded-md border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-text-primary hover:bg-surface-hover disabled:opacity-50"
                >
                  {sensitivityMutation.isPending ? "Running Sensitivity..." : "Run Sensitivity Check"}
                </button>
              </div>

              {sensitivityMutation.data ? (
                <ChartContainer
                  title="Sensitivity Evaluation: 90th Percentile Wait vs. Arrival Rate"
                  description={sensitivityMutation.data.note}
                  unit="abstract time units"
                >
                  <div className="h-60 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={sensitivityChartData}>
                        <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" />
                        <XAxis dataKey="factor" stroke="var(--chart-axis)" tick={{ fontSize: 11 }} />
                        <YAxis stroke="var(--chart-axis)" tick={{ fontSize: 11 }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "var(--chart-tooltip-bg)",
                            borderColor: "var(--chart-tooltip-border)",
                            color: "var(--color-text-primary)",
                          }}
                        />
                        <Legend />
                        {sensitivityScenarios.map((scName, idx) => (
                          <Line
                            key={scName}
                            type="monotone"
                            dataKey={scName}
                            stroke={lineColors[idx % lineColors.length]}
                            strokeWidth={2}
                          />
                        ))}
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </ChartContainer>
              ) : null}

              {resultsQuery.data.scenarios.map((sc) => (
                <section
                  key={sc.scenario_id}
                  className="rounded-xl border border-border bg-surface p-5 shadow-sm"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-semibold text-text-primary">
                        {sc.scenario_name}
                      </h4>
                      <span className="rounded border border-border bg-surface-elevated px-2 py-0.5 text-[11px] font-medium text-text-secondary">
                        {sc.role === "BASELINE" ? "Baseline" : "Alternative"}
                      </span>
                    </div>
                    <StatusIndicator
                      label={`${formatStatusLabel(sc.result_status)} (${sc.completed_evaluation_count} reps)`}
                      tone="success"
                    />
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-border uppercase text-text-muted">
                        <tr>
                          <th className="py-2 pr-4">Metric</th>
                          <th className="py-2 pr-4">Mean Estimate</th>
                          <th className="py-2 pr-4">95% Confidence Interval</th>
                          <th className="py-2">Unit</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60 tabular-nums">
                        {sc.metrics.map((m) => (
                          <tr key={m.metric_code}>
                            <td className="py-2.5 pr-4 font-medium text-text-primary">
                              {formatMetricLabel(m.metric_code)}
                            </td>
                            <td className="py-2.5 pr-4">
                              {m.value !== null ? m.value.toFixed(4) : formatStatusLabel(m.availability_status)}
                            </td>
                            <td className="py-2.5 pr-4 font-mono text-text-secondary">
                              {m.uncertainty
                                ? `[${m.uncertainty.lower_bound.toFixed(4)}, ${m.uncertainty.upper_bound.toFixed(4)}]`
                                : "Unavailable"}
                            </td>
                            <td className="py-2.5 text-text-muted">{formatUnitLabel(m.unit)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
