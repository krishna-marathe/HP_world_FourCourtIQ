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

import { fetchWorkspaceSummary } from "../api/contracts/platform";
import { DataSourceBadge } from "../components/feedback/DataSourceBadge";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { StatusIndicator } from "../components/feedback/StatusIndicator";
import { PageHeader } from "../components/layout/PageHeader";
import { CopyableId } from "../components/ui/CopyableId";
import { MetricCard } from "../components/ui/MetricCard";
import { SkeletonBlock } from "../components/ui/SkeletonBlock";
import {
  formatDateTime,
  formatMethodLabel,
  formatStatusLabel,
} from "../utils/formatters";

export function OverviewPage() {
  const summaryQuery = useQuery({
    queryKey: ["workspace-summary"],
    queryFn: () => fetchWorkspaceSummary(),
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
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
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

              <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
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
          )}
        </>
      ) : null}
    </div>
  );
}
