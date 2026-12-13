import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FormEvent, useState } from "react";

import { fetchDatasets } from "../api/contracts/datasets";
import {
  createExperiment,
  executeExperiment,
  fetchExperimentRunResults,
  fetchExperiments,
} from "../api/contracts/experiments";
import { apiRequest } from "../api/client";
import { ApiClientError } from "../api/errors";
import { DataSourceBadge } from "../components/feedback/DataSourceBadge";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { LoadingState } from "../components/feedback/LoadingState";
import { StatusIndicator } from "../components/feedback/StatusIndicator";
import { PageHeader } from "../components/layout/PageHeader";
import { useWorkspace } from "../context/WorkspaceContext";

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
      void queryClient.invalidateQueries({ queryKey: ["experiments"] });
      void queryClient.invalidateQueries({ queryKey: ["workspace-summary"] });
    },
  });

  const sensitivityMutation = useMutation({
    mutationFn: (runId: string) =>
      apiRequest<SensitivityData>(`/experiment-runs/${runId}/sensitivity`, {
        method: "POST",
      }),
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    runMutation.mutate();
  }

  const err = runMutation.error as ApiClientError | null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Simulation Lab"
        description="Configure and execute generic fictional SimPy service-queue experiments (1 baseline + ≥2 alternatives)."
      />

      {err ? <ErrorState title="Simulation failed" message={err.message} code={err.code} /> : null}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-border bg-surface p-5"
      >
        <h2 className="text-base font-semibold text-text-primary">
          Configure & Execute Fictional Experiment
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs text-text-secondary sm:col-span-2">
            Experiment Name
            <input
              type="text"
              required
              value={expName}
              onChange={(e) => setExpName(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            />
          </label>
          <label className="text-xs text-text-secondary sm:col-span-2">
            Optional Reference Dataset
            <select
              value={datasetVersionId}
              onChange={(e) => setDatasetVersionId(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            >
              <option value="">Independent Fictional Configuration</option>
              {datasetsQuery.data?.items.map((ds) => (
                <option key={ds.id} value={ds.latest_version_id ?? ""}>
                  {ds.name} ({ds.source_type})
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs text-text-secondary">
            Arrival Rate / Period
            <input
              type="number"
              step="0.5"
              min="0"
              value={arrivalRate}
              onChange={(e) => setArrivalRate(Number(e.target.value))}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            />
          </label>
          <label className="text-xs text-text-secondary">
            Mean Service Time
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={serviceTime}
              onChange={(e) => setServiceTime(Number(e.target.value))}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            />
          </label>
          <label className="text-xs text-text-secondary">
            Horizon (Periods)
            <input
              type="number"
              min={1}
              max={100}
              value={horizon}
              onChange={(e) => setHorizon(Number(e.target.value))}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            />
          </label>
          <label className="text-xs text-text-secondary">
            Replications / Seed
            <div className="mt-1 grid grid-cols-2 gap-2">
              <input
                type="number"
                min={1}
                max={100}
                value={replications}
                onChange={(e) => setReplications(Number(e.target.value))}
                aria-label="Replications"
                className="h-10 w-full rounded-md border border-border bg-background px-2 text-sm text-text-primary"
              />
              <input
                type="number"
                value={seed}
                onChange={(e) => setSeed(Number(e.target.value))}
                aria-label="Seed"
                className="h-10 w-full rounded-md border border-border bg-background px-2 text-sm text-text-primary"
              />
            </div>
          </label>
          <label className="text-xs text-text-secondary">
            Baseline Channels
            <input
              type="number"
              min={1}
              max={20}
              value={baseChannels}
              onChange={(e) => setBaseChannels(Number(e.target.value))}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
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
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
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
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            />
          </label>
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
        <LoadingState message="Loading experiments..." />
      ) : !experimentsQuery.data?.items.length ? (
        <EmptyState
          title="No experiments executed yet"
          description="Configure a baseline and at least two alternative scenarios above to run a SimPy simulation."
        />
      ) : (
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-surface p-5">
            <h3 className="mb-3 text-sm font-semibold text-text-primary">Experiments</h3>
            <div className="flex flex-wrap gap-2">
              {experimentsQuery.data.items.map((exp) => (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => exp.latest_run_id && setSelectedRunId(exp.latest_run_id)}
                  className={`rounded-lg border px-3 py-2 text-left text-xs ${
                    exp.latest_run_id === activeRunId
                      ? "border-primary bg-primary/10 text-text-primary"
                      : "border-border bg-surface-elevated text-text-secondary hover:bg-surface-hover"
                  }`}
                >
                  <div className="font-medium">{exp.name}</div>
                  <div className="mt-1 flex items-center gap-2">
                    <DataSourceBadge sourceType={exp.source_type} />
                    <StatusIndicator label={exp.status} tone="success" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {resultsQuery.data ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface px-5 py-3">
                <span className="text-xs text-text-secondary">
                  Run Sensitivity Evaluation (+/-20% arrival rate perturbation without mutating
                  stored results)
                </span>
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
                <div className="rounded-xl border border-border bg-surface p-5">
                  <h4 className="mb-2 text-sm font-semibold text-text-primary">
                    Ephemeral Sensitivity Results (+/-20% Arrival Rate)
                  </h4>
                  <p className="mb-3 text-xs text-text-muted">{sensitivityMutation.data.note}</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-border uppercase text-text-muted">
                        <tr>
                          <th className="py-2 pr-4">Scenario</th>
                          <th className="py-2 pr-4">Factor</th>
                          <th className="py-2 pr-4">Arrival Rate</th>
                          <th className="py-2 pr-4">Wait P90</th>
                          <th className="py-2">Throughput</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60 tabular-nums">
                        {sensitivityMutation.data.results.map((r, idx) => (
                          <tr key={`${r.scenario_name}-${idx}`}>
                            <td className="py-2 pr-4 font-medium">{r.scenario_name}</td>
                            <td className="py-2 pr-4 font-mono">{r.arrival_factor}x</td>
                            <td className="py-2 pr-4">{r.arrival_rate_per_period}</td>
                            <td className="py-2 pr-4">
                              {r.wait_p90 !== null ? r.wait_p90.toFixed(4) : "—"}
                            </td>
                            <td className="py-2">
                              {r.throughput !== null ? r.throughput.toFixed(4) : "—"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : null}

              {resultsQuery.data.scenarios.map((sc) => (
                <div
                  key={sc.scenario_id}
                  className="rounded-xl border border-border bg-surface p-5"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-text-primary">
                      {sc.scenario_name}{" "}
                      <span className="ml-2 rounded bg-surface-elevated px-2 py-0.5 text-[11px] font-mono text-text-muted">
                        {sc.role}
                      </span>
                    </h4>
                    <StatusIndicator label={sc.result_status} tone="success" />
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-border uppercase text-text-muted">
                        <tr>
                          <th className="py-2 pr-4">Metric</th>
                          <th className="py-2 pr-4">Value</th>
                          <th className="py-2 pr-4">95% CI</th>
                          <th className="py-2">Unit</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60 tabular-nums">
                        {sc.metrics.map((m) => (
                          <tr key={m.metric_code}>
                            <td className="py-2 pr-4 font-medium">{m.label}</td>
                            <td className="py-2 pr-4">
                              {m.value !== null ? m.value.toFixed(4) : m.availability_status}
                            </td>
                            <td className="py-2 pr-4 font-mono text-text-secondary">
                              {m.uncertainty
                                ? `[${m.uncertainty.lower_bound.toFixed(4)}, ${m.uncertainty.upper_bound.toFixed(4)}]`
                                : "—"}
                            </td>
                            <td className="py-2 font-mono text-text-muted">{m.unit}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
