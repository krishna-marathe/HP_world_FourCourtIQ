import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { fetchDatasetRecords, fetchDatasets } from "../api/contracts/datasets";
import {
  createForecast,
  fetchForecastEvaluation,
  fetchForecastPoints,
  fetchForecasts,
} from "../api/contracts/forecasts";
import { ApiClientError } from "../api/errors";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { StatusIndicator } from "../components/feedback/StatusIndicator";
import { PageHeader } from "../components/layout/PageHeader";
import { Accordion } from "../components/ui/Accordion";
import { ChartContainer } from "../components/ui/ChartContainer";
import { CopyableId } from "../components/ui/CopyableId";
import { SkeletonBlock } from "../components/ui/SkeletonBlock";
import { useToast } from "../hooks/useAppContexts";
import { useWorkspace } from "../hooks/useAppContexts";
import {
  formatDateTime,
  formatFrequencyLabel,
  formatMethodLabel,
  formatStatusLabel,
} from "../utils/formatters";

export function DemandIntelligencePage() {
  const queryClient = useQueryClient();
  const { notify } = useToast();
  const { selectedDatasetVersionId } = useWorkspace();
  const [selectedForecastId, setSelectedForecastId] = useState<string | null>(null);
  const [datasetVersionId, setDatasetVersionId] = useState<string>("");
  const [name, setName] = useState("7-Period Demand Forecast");
  const [methodCode, setMethodCode] = useState<"AUTO" | "NAIVE_LAST_VALUE" | "ROLLING_MEAN">(
    "AUTO"
  );
  const [periods, setPeriods] = useState(7);
  const [windowSize, setWindowSize] = useState(3);

  const datasetsQuery = useQuery({
    queryKey: ["datasets"],
    queryFn: () => fetchDatasets(1, 50),
  });

  const forecastsQuery = useQuery({
    queryKey: ["forecasts"],
    queryFn: () => fetchForecasts(1, 50),
  });

  const activeForecast =
    forecastsQuery.data?.items.find((f) => f.id === selectedForecastId) ??
    forecastsQuery.data?.items[0] ??
    null;

  const activeVersionId =
    datasetVersionId ||
    selectedDatasetVersionId ||
    datasetsQuery.data?.items[0]?.latest_version_id ||
    "";

  const pointsQuery = useQuery({
    queryKey: ["forecast-points", activeForecast?.id],
    queryFn: () => fetchForecastPoints(activeForecast!.id),
    enabled: Boolean(activeForecast?.id),
  });

  const evalQuery = useQuery({
    queryKey: ["forecast-eval", activeForecast?.id],
    queryFn: () => fetchForecastEvaluation(activeForecast!.id),
    enabled: Boolean(activeForecast?.id),
  });

  const historyQuery = useQuery({
    queryKey: ["forecast-history", activeForecast?.dataset_version_id],
    queryFn: () => fetchDatasetRecords(activeForecast!.dataset_version_id, 1, 100),
    enabled: Boolean(activeForecast?.dataset_version_id),
  });

  const createMutation = useMutation({
    mutationFn: createForecast,
    onSuccess: (res) => {
      setSelectedForecastId(res.id);
      notify(`Forecast completed using ${formatMethodLabel(res.selected_method)}.`, "success");
      void queryClient.invalidateQueries({ queryKey: ["forecasts"] });
      void queryClient.invalidateQueries({ queryKey: ["workspace-summary"] });
    },
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!activeVersionId) return;
    createMutation.mutate({
      dataset_version_id: activeVersionId,
      name,
      method_code: methodCode,
      forecast_period_count: periods,
      configuration: { window_size: windowSize },
    });
  }

  const histItems = historyQuery.data?.items ?? [];
  const boundaryLabel = histItems.length > 0 ? `P${histItems[histItems.length - 1].period_index}` : undefined;

  const chartData = [
    ...histItems.map((r) => ({
      label: `P${r.period_index}`,
      historical: r.demand_count,
      forecast: null as number | null,
    })),
    ...(pointsQuery.data?.map((p) => ({
      label: `P${p.period_index}`,
      historical: null as number | null,
      forecast: p.predicted_value,
    })) ?? []),
  ];

  const err = createMutation.error as ApiClientError | null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Demand Intelligence"
        description="Chronological rolling-origin evaluation and evidence-based demand forecasting."
        actions={
          <Link
            to="/simulation-lab"
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-surface-elevated px-4 text-sm font-medium text-text-primary hover:bg-surface-hover"
          >
            <span>Proceed to Simulation Lab</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      {err ? <ErrorState title="Forecast failed" message={err.message} code={err.code} /> : null}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-border bg-surface p-5 shadow-sm"
      >
        <h2 className="text-sm font-semibold text-text-primary">Configure Demand Forecast</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="text-xs text-text-secondary lg:col-span-2">
            Dataset Version (min. 14 observations)
            <select
              value={activeVersionId}
              onChange={(e) => setDatasetVersionId(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
            >
              {datasetsQuery.data?.items.map((ds) => (
                <option key={ds.id} value={ds.latest_version_id ?? ""}>
                  {ds.name} ({ds.record_count ?? 0} {formatFrequencyLabel(ds.frequency)})
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs text-text-secondary">
            Forecast Name
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
            />
          </label>
          <label className="text-xs text-text-secondary">
            Forecasting Method
            <select
              value={methodCode}
              onChange={(e) =>
                setMethodCode(e.target.value as "AUTO" | "NAIVE_LAST_VALUE" | "ROLLING_MEAN")
              }
              className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
            >
              <option value="AUTO">Automatic selection (Lowest MAE)</option>
              <option value="NAIVE_LAST_VALUE">Last-value baseline</option>
              <option value="ROLLING_MEAN">Rolling average</option>
            </select>
          </label>
          <div className="grid grid-cols-2 gap-2">
            <label className="text-xs text-text-secondary">
              Horizon
              <input
                type="number"
                min={1}
                max={30}
                value={periods}
                onChange={(e) => setPeriods(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-2 text-sm text-text-primary"
              />
            </label>
            <label className="text-xs text-text-secondary">
              Window k
              <input
                type="number"
                min={2}
                max={30}
                value={windowSize}
                onChange={(e) => setWindowSize(Number(e.target.value))}
                className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-2 text-sm text-text-primary"
              />
            </label>
          </div>
        </div>
        <button
          type="submit"
          disabled={createMutation.isPending || !activeVersionId}
          className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50"
        >
          {createMutation.isPending ? "Evaluating..." : "Run Forecast & Evaluation"}
        </button>
      </form>

      {forecastsQuery.isLoading ? (
        <SkeletonBlock className="h-72 w-full" />
      ) : !activeForecast ? (
        <EmptyState
          title="No forecasts generated yet"
          description="Select a dataset with at least 14 observations above and run a chronological forecast."
        />
      ) : (
        <div className="space-y-6">
          {forecastsQuery.data && forecastsQuery.data.items.length > 0 ? (
            <section className="rounded-xl border border-border bg-surface p-4 shadow-sm">
              <label
                htmlFor="fc-history-select"
                className="block text-xs font-medium text-text-secondary"
              >
                Select Saved Forecast ({forecastsQuery.data.items.length} available)
              </label>
              <select
                id="fc-history-select"
                value={activeForecast.id}
                onChange={(e) => setSelectedForecastId(e.target.value)}
                className="mt-1.5 h-10 w-full max-w-xl rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
              >
                {forecastsQuery.data.items.map((fc) => (
                  <option key={fc.id} value={fc.id}>
                    {fc.name} | {formatMethodLabel(fc.selected_method)} |{" "}
                    {formatDateTime(fc.created_at)} | #{fc.id.slice(0, 8)}
                  </option>
                ))}
              </select>
            </section>
          ) : null}

          <ChartContainer
            title={`${activeForecast.name} — ${formatMethodLabel(activeForecast.selected_method)}`}
            description={`Created ${formatDateTime(activeForecast.created_at)} · Horizon: ${activeForecast.forecast_period_count} periods${
              activeVersionId && activeForecast.dataset_version_id !== activeVersionId
                ? " · Originating dataset differs from workspace dataset selected for new forecasts"
                : ""
            }`}
            unit="entities"
            limitation="Forecast uncertainty bounds are unavailable in this release and are intentionally not fabricated."
            actions={
              <div className="flex flex-wrap items-center gap-2">
                <CopyableId id={activeForecast.dataset_version_id} label="Dataset" />
                <CopyableId id={activeForecast.id} label="ID" />
                <StatusIndicator
                  label={formatStatusLabel(activeForecast.status)}
                  tone="success"
                />
              </div>
            }
          >
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" />
                  <XAxis dataKey="label" stroke="var(--chart-axis)" tick={{ fontSize: 11 }} />
                  <YAxis stroke="var(--chart-axis)" tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--chart-tooltip-bg)",
                      borderColor: "var(--chart-tooltip-border)",
                      color: "var(--color-text-primary)",
                    }}
                  />
                  <Legend />
                  {boundaryLabel ? (
                    <ReferenceLine
                      x={boundaryLabel}
                      stroke="var(--color-warning)"
                      strokeDasharray="4 4"
                      label={{ value: "Forecast start", position: "top", fill: "var(--color-warning)", fontSize: 10 }}
                    />
                  ) : null}
                  <Line
                    type="monotone"
                    dataKey="historical"
                    name="Historical Demand"
                    stroke="var(--chart-historical)"
                    strokeWidth={2}
                    dot={false}
                    connectNulls={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="forecast"
                    name="Forecast Estimate"
                    stroke="var(--chart-forecast)"
                    strokeWidth={2.5}
                    strokeDasharray="6 4"
                    dot={{ r: 3 }}
                    connectNulls={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartContainer>

          {evalQuery.data ? (
            <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
              <h3 className="mb-3 text-sm font-semibold text-text-primary">
                Chronological Rolling-Origin Evaluation (Final 5 Periods)
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-border uppercase text-text-muted">
                    <tr>
                      <th className="py-2 pr-4">Method</th>
                      <th className="py-2 pr-4">Evaluated Periods</th>
                      <th className="py-2 pr-4">Mean Absolute Error (MAE)</th>
                      <th className="py-2 pr-4">Root Mean Squared Error (RMSE)</th>
                      <th className="py-2">Selection</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60 tabular-nums">
                    {evalQuery.data.map((ev) => (
                      <tr key={ev.method_code}>
                        <td className="py-2.5 pr-4 font-medium text-text-primary">
                          {formatMethodLabel(ev.method_code)}
                        </td>
                        <td className="py-2.5 pr-4 text-text-secondary">{ev.evaluation_count}</td>
                        <td className="py-2.5 pr-4">{ev.mae.toFixed(4)}</td>
                        <td className="py-2.5 pr-4">{ev.rmse.toFixed(4)}</td>
                        <td className="py-2.5">
                          {ev.is_selected ? (
                            <StatusIndicator label="Selected" tone="success" />
                          ) : (
                            <span className="text-text-muted">Evaluated</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          <Accordion
            title="Forecasting Methodology & Leakage Prevention"
            subtitle="Technical details on rolling-origin evaluation and tie-breaking"
          >
            <p className="text-xs leading-relaxed text-text-secondary">
              Both <span className="font-mono">NAIVE_LAST_VALUE</span> (Last-value baseline) and{" "}
              <span className="font-mono">ROLLING_MEAN</span> (Rolling average) are evaluated on the
              identical final 5 chronological observations using strict prefix slices{" "}
              <span className="font-mono">series[:t]</span> so future observations never leak into
              earlier predictions. When evaluation MAEs are equal within{" "}
              <span className="font-mono">1e-6</span> relative / <span className="font-mono">1e-8</span>{" "}
              absolute tolerance, the simpler Last-value baseline is retained.
            </p>
          </Accordion>
        </div>
      )}
    </div>
  );
}
