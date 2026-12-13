import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Database,
  FlaskConical,
  GitCompareArrows,
} from "lucide-react";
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

import { fetchWorkspaceSummary } from "../api/contracts/platform";
import { DataSourceBadge } from "../components/feedback/DataSourceBadge";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { StatusIndicator } from "../components/feedback/StatusIndicator";
import { PageHeader } from "../components/layout/PageHeader";
import { ChartContainer } from "../components/ui/ChartContainer";
import { CopyableId } from "../components/ui/CopyableId";
import { MetricCard } from "../components/ui/MetricCard";
import { SkeletonBlock } from "../components/ui/SkeletonBlock";
import { useWorkspace } from "../hooks/useAppContexts";
import {
  formatDateTime,
  formatFrequencyLabel,
  formatMethodLabel,
  formatNumber,
  formatOutcomeLabel,
  formatStatusLabel,
} from "../utils/formatters";

export function OverviewPage() {
  const { selectedDatasetVersionId } = useWorkspace();
  const summaryQuery = useQuery({
    queryKey: ["workspace-summary", selectedDatasetVersionId],
    queryFn: () => fetchWorkspaceSummary(selectedDatasetVersionId ?? undefined),
  });

  const summary = summaryQuery.data;

  const workflowStages = [
    {
      step: "01",
      title: "Data Studio",
      detail: "Aggregate validation & SHA-256 provenance",
      to: "/data-studio",
      icon: Database,
      state: (summary?.dataset_count ?? 0) > 0 ? "Completed" : "Not started",
      tone: (summary?.dataset_count ?? 0) > 0 ? ("success" as const) : ("neutral" as const),
    },
    {
      step: "02",
      title: "Demand Intelligence",
      detail: "Chronological rolling-origin forecast",
      to: "/demand-intelligence",
      icon: ChartNoAxesCombined,
      state:
        (summary?.recent_forecasts.length ?? 0) > 0
          ? "Completed"
          : (summary?.dataset_count ?? 0) > 0
            ? "Available"
            : "Not started",
      tone:
        (summary?.recent_forecasts.length ?? 0) > 0
          ? ("success" as const)
          : (summary?.dataset_count ?? 0) > 0
            ? ("info" as const)
            : ("neutral" as const),
    },
    {
      step: "03",
      title: "Simulation Lab",
      detail: "Fictional SimPy service-queue model",
      to: "/simulation-lab",
      icon: FlaskConical,
      state: (summary?.recent_experiments.length ?? 0) > 0 ? "Completed" : "Available",
      tone: (summary?.recent_experiments.length ?? 0) > 0 ? ("success" as const) : ("info" as const),
    },
    {
      step: "04",
      title: "Scenario Comparison",
      detail: "Baseline vs. alternative evidence",
      to: "/scenario-comparison",
      icon: GitCompareArrows,
      state: (summary?.recent_experiments.length ?? 0) > 0 ? "Completed" : "Not started",
      tone:
        (summary?.recent_experiments.length ?? 0) > 0
          ? ("success" as const)
          : ("neutral" as const),
    },
    {
      step: "05",
      title: "Decision Intelligence",
      detail: "Evidence-based advisory evaluation",
      to: "/decision-intelligence",
      icon: BrainCircuit,
      state:
        (summary?.available_recommendations ?? 0) > 0
          ? "Completed"
          : (summary?.recent_experiments.length ?? 0) > 0
            ? "Available"
            : "Not started",
      tone:
        (summary?.available_recommendations ?? 0) > 0
          ? ("success" as const)
          : (summary?.recent_experiments.length ?? 0) > 0
            ? ("info" as const)
            : ("neutral" as const),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Overview"
        description="Analytical workspace summary, workflow progression, and recent persisted records."
        actions={
          <Link
            to="/data-studio"
            className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover"
          >
            <span>Open Data Studio</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      {summaryQuery.isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SkeletonBlock />
          <SkeletonBlock />
          <SkeletonBlock />
          <SkeletonBlock />
        </div>
      ) : summaryQuery.isError ? (
        <ErrorState
          title="Workspace summary unavailable"
          message={summaryQuery.error.message}
          onRetry={() => void summaryQuery.refetch()}
        />
      ) : summary ? (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              label="Datasets"
              value={summary.dataset_count}
              subtitle="Validated aggregate versions"
              icon={<Database className="h-4 w-4" aria-hidden="true" />}
            />
            <MetricCard
              label="Forecasts"
              value={summary.recent_forecasts.length}
              subtitle="Chronological evaluations"
              icon={<ChartNoAxesCombined className="h-4 w-4" aria-hidden="true" />}
            />
            <MetricCard
              label="Experiments"
              value={summary.recent_experiments.length}
              subtitle="Fictional SimPy runs"
              icon={<FlaskConical className="h-4 w-4" aria-hidden="true" />}
            />
            <MetricCard
              label="Recommendations"
              value={summary.available_recommendations}
              subtitle="Advisory evaluations"
              icon={<BrainCircuit className="h-4 w-4" aria-hidden="true" />}
            />
          </div>

          <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-text-primary">
                  Analytical Workflow Progression
                </h2>
                <p className="text-xs text-text-secondary">
                  Stage readiness reflects actual persisted records in your local workspace.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {workflowStages.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="group flex flex-col justify-between rounded-lg border border-border bg-surface-elevated p-3.5 transition-colors hover:border-primary/50 hover:bg-surface-hover"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-text-muted">{item.step}</span>
                      <Icon className="h-4 w-4 text-info" aria-hidden="true" />
                    </div>
                    <div className="mt-3">
                      <p className="text-xs font-semibold text-text-primary">{item.title}</p>
                      <p className="mt-0.5 text-[11px] text-text-secondary">{item.detail}</p>
                    </div>
                    <div className="mt-3">
                      <StatusIndicator label={item.state} tone={item.tone} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {summary.dataset_count === 0 && summary.recent_experiments.length === 0 ? (
            <EmptyState
              title="No analytical records yet"
              description="Import an aggregate CSV or generate a controlled synthetic dataset in Data Studio to begin."
              action={
                <Link
                  to="/data-studio"
                  className="inline-block rounded-md bg-primary px-3.5 py-2 text-xs font-medium text-white hover:bg-primary-hover"
                >
                  Go to Data Studio
                </Link>
              }
            />
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                <div className="min-w-0 xl:col-span-2">
                  {summary.selected_dataset && summary.historical_series ? (
                    <ChartContainer
                      title={`Historical Demand — ${summary.selected_dataset.dataset_name}`}
                      description={
                        summary.historical_series.series_mode === "EXACT"
                          ? `Exact full series (${summary.historical_series.returned_points} of ${summary.historical_series.total_records} ${formatFrequencyLabel(summary.selected_dataset.frequency).toLowerCase()} observations).`
                          : `Bounded bucketed mean (${summary.historical_series.returned_points} buckets across ${summary.historical_series.total_records} observations).`
                      }
                      sourceType={summary.selected_dataset.source_type}
                      unit="entities / period"
                      limitation={`Coverage: ${summary.selected_dataset.coverage_start.slice(0, 10)} to ${summary.selected_dataset.coverage_end.slice(0, 10)} · SHA-256 ${summary.selected_dataset.content_hash.slice(0, 12)}…`}
                      actions={
                        <Link
                          to="/data-studio"
                          className="text-xs font-medium text-info hover:underline"
                        >
                          Inspect in Data Studio
                        </Link>
                      }
                    >
                      <div className="h-64 w-full min-w-0 overflow-hidden">
                        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                          <AreaChart
                            data={summary.historical_series.points.map((pt) => ({
                              period: pt.period_start.slice(0, 10),
                              demand: pt.demand_count,
                            }))}
                            margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-chart-grid)" />
                            <XAxis
                              dataKey="period"
                              tick={{ fill: "var(--color-text-muted)", fontSize: 11 }}
                              minTickGap={24}
                            />
                            <YAxis
                              tick={{ fill: "var(--color-text-muted)", fontSize: 11 }}
                              width={44}
                            />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "var(--color-surface-elevated)",
                                borderColor: "var(--color-border)",
                                color: "var(--color-text-primary)",
                                fontSize: "12px",
                              }}
                            />
                            <Area
                              type="monotone"
                              dataKey="demand"
                              name="Demand (units)"
                              stroke="var(--color-chart-1)"
                              fill="var(--color-chart-1)"
                              fillOpacity={0.18}
                              strokeWidth={2}
                              isAnimationActive={false}
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </ChartContainer>
                  ) : (
                    <EmptyState
                      title="No active dataset selected"
                      description="Select or generate a dataset in Data Studio to view historical demand."
                    />
                  )}
                </div>

                <section className="min-w-0 flex flex-col justify-between rounded-xl border border-border bg-surface p-5 shadow-sm">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="text-sm font-semibold text-text-primary">
                          Latest Forecast & Evaluation
                        </h2>
                        <p className="text-xs text-text-secondary">
                          Chronological rolling-origin accuracy summary
                        </p>
                      </div>
                      <Link
                        to="/demand-intelligence"
                        className="shrink-0 text-xs font-medium text-info hover:underline"
                      >
                        Open
                      </Link>
                    </div>

                    {summary.latest_forecast ? (
                      <div className="space-y-3 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-medium text-text-primary">
                            {summary.latest_forecast.name}
                          </span>
                          <StatusIndicator
                            label={formatStatusLabel(summary.latest_forecast.status)}
                            tone="success"
                          />
                        </div>
                        {!summary.latest_forecast.compatible_with_selected ? (
                          <p className="rounded-md border border-warning/30 bg-warning/10 px-2.5 py-1.5 text-[11px] text-warning">
                            Belongs to an earlier dataset version; generate a new forecast for the
                            currently selected dataset.
                          </p>
                        ) : null}
                        <div className="grid grid-cols-2 gap-2 rounded-lg border border-border bg-surface-elevated p-3">
                          <div>
                            <p className="text-[11px] text-text-muted">Selected Method</p>
                            <p className="font-medium text-text-primary">
                              {formatMethodLabel(summary.latest_forecast.selected_method)}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] text-text-muted">Horizon</p>
                            <p className="font-medium text-text-primary">
                              {summary.latest_forecast.forecast_period_count} periods
                            </p>
                          </div>
                        </div>
                        {summary.latest_forecast.evaluations.length > 0 ? (
                          <div className="space-y-1.5">
                            <p className="text-[11px] font-medium text-text-muted">
                              Method Comparison (Holdout Error)
                            </p>
                            {summary.latest_forecast.evaluations.map((ev) => (
                              <div
                                key={ev.method_code}
                                className="flex flex-wrap items-center justify-between gap-1 rounded-md border border-border/70 bg-surface-elevated px-2.5 py-1.5"
                              >
                                <span className="font-medium text-text-primary">
                                  {formatMethodLabel(ev.method_code)}
                                  {ev.is_selected ? " (Selected)" : ""}
                                </span>
                                <span className="font-mono text-[11px] text-text-secondary">
                                  MAE {formatNumber(ev.mae, 2)}
                                  {ev.rmse !== null ? ` · RMSE ${formatNumber(ev.rmse, 2)}` : ""}
                                </span>
                              </div>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    ) : (
                      <p className="text-xs text-text-muted">
                        No forecasts generated yet. Open Demand Intelligence to evaluate forecasting
                        methods.
                      </p>
                    )}
                  </div>

                  {summary.latest_forecast ? (
                    <div className="mt-4 border-t border-border pt-3">
                      <CopyableId id={summary.latest_forecast.id} label="Forecast" />
                    </div>
                  ) : null}
                </section>
              </div>

              <section className="min-w-0 rounded-xl border border-border bg-surface p-5 shadow-sm">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-semibold text-text-primary">
                      Latest Advisory Evaluation & Evidence
                    </h2>
                    <p className="text-xs text-text-secondary">
                      Recorded advisory outcome within the approved fictional computational scope.
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      to="/scenario-comparison"
                      className="text-xs font-medium text-info hover:underline"
                    >
                      Compare Scenarios
                    </Link>
                    <Link
                      to="/decision-intelligence"
                      className="text-xs font-medium text-info hover:underline"
                    >
                      Open Decision Intelligence
                    </Link>
                  </div>
                </div>
                {summary.latest_recommendation ? (
                  <div className="space-y-3 text-xs">
                    <div className="flex flex-wrap items-center gap-3">
                      <StatusIndicator
                        label={formatOutcomeLabel(summary.latest_recommendation.decision_outcome)}
                        tone={
                          summary.latest_recommendation.decision_outcome === "ALTERNATIVE_PREFERRED"
                            ? "success"
                            : summary.latest_recommendation.decision_outcome === "INCONCLUSIVE"
                              ? "warning"
                              : "info"
                        }
                      />
                      <span className="text-text-secondary">
                        Objective: {formatStatusLabel(summary.latest_recommendation.objective_code)}
                      </span>
                      <CopyableId id={summary.latest_recommendation.id} label="Decision" />
                    </div>
                    {summary.latest_recommendation.summary_text ? (
                      <p className="text-text-primary">{summary.latest_recommendation.summary_text}</p>
                    ) : null}
                    {summary.latest_recommendation.evidence.length > 0 ? (
                      <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
                        {summary.latest_recommendation.evidence.slice(0, 4).map((ev, idx) => (
                          <li
                            key={`${ev.evidence_type}-${idx}`}
                            className="rounded-md border border-border bg-surface-elevated p-2.5"
                          >
                            <span className="block text-[10px] font-semibold uppercase tracking-wider text-text-muted">
                              {formatStatusLabel(ev.evidence_type)}
                            </span>
                            <span className="mt-0.5 block break-words text-text-secondary">
                              {ev.interpretation}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {summary.latest_recommendation.limitations.length > 0 ? (
                      <p className="text-[11px] text-text-muted">
                        Limitation: {summary.latest_recommendation.limitations[0]}
                      </p>
                    ) : null}
                  </div>
                ) : (
                  <p className="text-xs text-text-muted">
                    No advisory evaluations recorded yet. Complete an experiment in Simulation Lab
                    and evaluate it in Decision Intelligence.
                  </p>
                )}
              </section>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <section className="min-w-0 rounded-xl border border-border bg-surface p-5 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-text-primary">Recent Forecasts</h2>
                  <Link
                    to="/demand-intelligence"
                    className="text-xs font-medium text-info hover:underline"
                  >
                    Open Demand Intelligence
                  </Link>
                </div>
                {summary.recent_forecasts.length === 0 ? (
                  <p className="text-xs text-text-muted">No forecasts executed yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-border uppercase text-text-muted">
                        <tr>
                          <th className="py-2 pr-3">Forecast</th>
                          <th className="py-2 pr-3">Method</th>
                          <th className="py-2 pr-3">Created</th>
                          <th className="py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60">
                        {summary.recent_forecasts.map((f) => (
                          <tr key={String(f.id)}>
                            <td className="py-2.5 pr-3">
                              <div className="font-medium text-text-primary">{String(f.name)}</div>
                              <div className="mt-0.5">
                                <CopyableId id={String(f.id)} />
                              </div>
                            </td>
                            <td className="py-2.5 pr-3 text-text-secondary">
                              {formatMethodLabel(String(f.selected_method))}
                            </td>
                            <td className="py-2.5 pr-3 text-text-muted">
                              {formatDateTime(String(f.created_at))}
                            </td>
                            <td className="py-2.5">
                              <StatusIndicator
                                label={formatStatusLabel(String(f.status))}
                                tone="success"
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>

              <section className="min-w-0 rounded-xl border border-border bg-surface p-5 shadow-sm">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-text-primary">Recent Experiments</h2>
                  <Link
                    to="/experiments"
                    className="text-xs font-medium text-info hover:underline"
                  >
                    View History
                  </Link>
                </div>
                {summary.recent_experiments.length === 0 ? (
                  <p className="text-xs text-text-muted">No experiments executed yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-border uppercase text-text-muted">
                        <tr>
                          <th className="py-2 pr-3">Experiment</th>
                          <th className="py-2 pr-3">Source</th>
                          <th className="py-2 pr-3">Created</th>
                          <th className="py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60">
                        {summary.recent_experiments.map((e) => (
                          <tr key={String(e.id)}>
                            <td className="py-2.5 pr-3">
                              <div className="font-medium text-text-primary">{String(e.name)}</div>
                              <div className="mt-0.5">
                                <CopyableId id={String(e.id)} />
                              </div>
                            </td>
                            <td className="py-2.5 pr-3">
                              <DataSourceBadge sourceType={String(e.source_type)} />
                            </td>
                            <td className="py-2.5 pr-3 text-text-muted">
                              {formatDateTime(String(e.created_at))}
                            </td>
                            <td className="py-2.5">
                              <StatusIndicator
                                label={formatStatusLabel(String(e.status))}
                                tone="success"
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </div>
            </>
          )}
        </>
      ) : null}
    </div>
  );
}
