import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FormEvent, useState } from "react";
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
import { LoadingState } from "../components/feedback/LoadingState";
import { StatusIndicator } from "../components/feedback/StatusIndicator";
import { PageHeader } from "../components/layout/PageHeader";

export function DemandIntelligencePage() {
  const queryClient = useQueryClient();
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
    datasetVersionId || datasetsQuery.data?.items[0]?.latest_version_id || "";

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

  const chartData = [
    ...(historyQuery.data?.items.map((r) => ({
      label: `P${r.period_index}`,
      historical: r.demand_count,
      forecast: null as number | null,
    })) ?? []),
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
      />

      {err ? <ErrorState title="Forecast failed" message={err.message} code={err.code} /> : null}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-border bg-surface p-5"
      >
        <h2 className="text-base font-semibold text-text-primary">Generate Forecast</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="text-xs text-text-secondary lg:col-span-2">
            Dataset Version
            <select
              value={activeVersionId}
              onChange={(e) => setDatasetVersionId(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            >
              {datasetsQuery.data?.items.map((ds) => (
                <option key={ds.id} value={ds.latest_version_id ?? ""}>
                  {ds.name} ({ds.record_count ?? 0} {ds.frequency})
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
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            />
          </label>
          <label className="text-xs text-text-secondary">
            Method
            <select
              value={methodCode}
              onChange={(e) =>
                setMethodCode(e.target.value as "AUTO" | "NAIVE_LAST_VALUE" | "ROLLING_MEAN")
              }
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            >
              <option value="AUTO">AUTO (Best MAE)</option>
              <option value="NAIVE_LAST_VALUE">NAIVE_LAST_VALUE</option>
              <option value="ROLLING_MEAN">ROLLING_MEAN</option>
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
                className="mt-1 h-10 w-full rounded-md border border-border bg-background px-2 text-sm text-text-primary"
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
                className="mt-1 h-10 w-full rounded-md border border-border bg-background px-2 text-sm text-text-primary"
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
        <LoadingState message="Loading forecasts..." />
      ) : !activeForecast ? (
        <EmptyState
          title="No forecasts generated yet"
          description="Select a dataset with at least 14 observations above and run a chronological forecast."
        />
      ) : (
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-surface p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-text-primary">{activeForecast.name}</h3>
                <p className="text-xs text-text-secondary">
                  Selected method: <span className="font-mono">{activeForecast.selected_method}</span>
                </p>
              </div>
              <StatusIndicator label={activeForecast.status} tone="success" />
            </div>

            <p className="mb-3 text-xs text-warning">
              Note: Forecast uncertainty intervals are unavailable in this release and are not
              fabricated.
            </p>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid stroke="#2A3850" strokeDasharray="3 3" />
                  <XAxis dataKey="label" stroke="#94A3B8" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#94A3B8" tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#111C30",
                      borderColor: "#2A3850",
                      color: "#F1F5F9",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="historical"
                    name="Historical Demand"
                    stroke="#60A5FA"
                    strokeWidth={2}
                    dot={false}
                    connectNulls={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="forecast"
                    name="Forecast Estimate"
                    stroke="#22D3EE"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ r: 3 }}
                    connectNulls={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {evalQuery.data ? (
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="mb-3 text-sm font-semibold text-text-primary">
                Chronological Rolling-Origin Evaluation (Final 5 Periods)
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-border uppercase text-text-muted">
                    <tr>
                      <th className="py-2 pr-4">Method</th>
                      <th className="py-2 pr-4">Evaluated</th>
                      <th className="py-2 pr-4">MAE</th>
                      <th className="py-2 pr-4">RMSE</th>
                      <th className="py-2">Selected</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60 tabular-nums">
                    {evalQuery.data.map((ev) => (
                      <tr key={ev.method_code}>
                        <td className="py-2 pr-4 font-mono">{ev.method_code}</td>
                        <td className="py-2 pr-4">{ev.evaluation_count}</td>
                        <td className="py-2 pr-4">{ev.mae.toFixed(4)}</td>
                        <td className="py-2 pr-4">{ev.rmse.toFixed(4)}</td>
                        <td className="py-2">
                          {ev.is_selected ? (
                            <StatusIndicator label="Selected" tone="success" />
                          ) : (
                            <span className="text-text-muted">Baseline/Candidate</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
