import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Database,
  FlaskConical,
  GitCompareArrows,
  IndianRupee,
} from "lucide-react";
import { Link } from "react-router-dom";

import { fetchApplicationInfo, fetchWorkspaceSummary } from "../api/contracts/platform";
import { DataSourceBadge } from "../components/feedback/DataSourceBadge";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { LoadingState } from "../components/feedback/LoadingState";
import { StatusIndicator } from "../components/feedback/StatusIndicator";
import { PageHeader } from "../components/layout/PageHeader";
import { MetricCard } from "../components/ui/MetricCard";

export function OverviewPage() {
  const summaryQuery = useQuery({
    queryKey: ["workspace-summary"],
    queryFn: () => fetchWorkspaceSummary(),
  });

  const infoQuery = useQuery({
    queryKey: ["application-info"],
    queryFn: fetchApplicationInfo,
  });

  const summary = summaryQuery.data;

  const pipelineSteps = [
    {
      step: "01",
      title: "Data Studio",
      subtitle: "Validate & fingerprint",
      to: "/data-studio",
      icon: Database,
      ready: (summary?.dataset_count ?? 0) > 0,
    },
    {
      step: "02",
      title: "Demand Intelligence",
      subtitle: "Rolling-origin forecast",
      to: "/demand-intelligence",
      icon: ChartNoAxesCombined,
      ready: (summary?.recent_forecasts.length ?? 0) > 0,
    },
    {
      step: "03",
      title: "Simulation Lab",
      subtitle: "SimPy queue model",
      to: "/simulation-lab",
      icon: FlaskConical,
      ready: (summary?.recent_experiments.length ?? 0) > 0,
    },
    {
      step: "04",
      title: "Scenario Comparison",
      subtitle: "Baseline vs alternatives",
      to: "/scenario-comparison",
      icon: GitCompareArrows,
      ready: (summary?.recent_experiments.length ?? 0) > 0,
    },
    {
      step: "05",
      title: "Decision Intelligence",
      subtitle: "Advisory evaluation",
      to: "/decision-intelligence",
      icon: BrainCircuit,
      ready: (summary?.available_recommendations ?? 0) > 0,
    },
    {
      step: "06",
      title: "RevenueGuard",
      subtitle: "Illustrative financials",
      to: "/revenueguard",
      icon: IndianRupee,
      ready: false,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Overview"
        description="End-to-end analytical workspace summary, workflow status, and persisted decision artifacts."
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
        <LoadingState message="Loading workspace summary from backend..." />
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
              subtitle="Persisted aggregate versions"
            />
            <MetricCard
              label="Forecasts"
              value={summary.recent_forecasts.length}
              subtitle="Recent chronological runs"
            />
            <MetricCard
              label="Experiments"
              value={summary.recent_experiments.length}
              subtitle="Fictional SimPy runs"
            />
            <MetricCard
              label="Recommendations"
              value={summary.available_recommendations}
              subtitle="Advisory evaluations"
            />
          </div>

          <section className="rounded-xl border border-border bg-surface p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-text-primary">
                  Analytical Decision Pipeline
                </h2>
                <p className="text-xs text-text-secondary">
                  Navigate sequentially from validated aggregate data to advisory recommendations.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
              {pipelineSteps.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="group flex flex-col justify-between rounded-lg border border-border bg-background p-3.5 transition-colors hover:border-primary/60 hover:bg-surface-elevated"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-text-muted">{item.step}</span>
                      <Icon className="h-4 w-4 text-info" aria-hidden="true" />
                    </div>
                    <div className="mt-3">
                      <p className="text-xs font-semibold text-text-primary group-hover:text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-text-muted">{item.subtitle}</p>
                    </div>
                    <div className="mt-2.5">
                      <StatusIndicator
                        label={item.ready ? "Active" : "Ready"}
                        tone={item.ready ? "success" : "neutral"}
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {summary.dataset_count === 0 ? (
            <EmptyState
              title="No datasets imported or generated yet"
              description="Start in Data Studio to import a validated aggregate-service-v1 CSV or generate a controlled synthetic sequence."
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
              <div className="rounded-xl border border-border bg-surface p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-text-primary">Recent Forecasts</h2>
                  <Link
                    to="/demand-intelligence"
                    className="text-xs font-medium text-info hover:underline"
                  >
                    View all
                  </Link>
                </div>
                {summary.recent_forecasts.length === 0 ? (
                  <p className="text-xs text-text-muted">No forecasts executed yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-border uppercase text-text-muted">
                        <tr>
                          <th className="py-2 pr-3">Name</th>
                          <th className="py-2 pr-3">Method</th>
                          <th className="py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60">
                        {summary.recent_forecasts.map((f) => (
                          <tr key={String(f.id)}>
                            <td className="py-2 pr-3 font-medium text-text-primary">
                              {String(f.name)}
                            </td>
                            <td className="py-2 pr-3 font-mono text-text-secondary">
                              {String(f.selected_method)}
                            </td>
                            <td className="py-2">
                              <StatusIndicator label={String(f.status)} tone="success" />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-border bg-surface p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-text-primary">Recent Experiments</h2>
                  <Link
                    to="/simulation-lab"
                    className="text-xs font-medium text-info hover:underline"
                  >
                    View all
                  </Link>
                </div>
                {summary.recent_experiments.length === 0 ? (
                  <p className="text-xs text-text-muted">No experiments executed yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-border uppercase text-text-muted">
                        <tr>
                          <th className="py-2 pr-3">Name</th>
                          <th className="py-2 pr-3">Source</th>
                          <th className="py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60">
                        {summary.recent_experiments.map((e) => (
                          <tr key={String(e.id)}>
                            <td className="py-2 pr-3 font-medium text-text-primary">
                              {String(e.name)}
                            </td>
                            <td className="py-2 pr-3">
                              <DataSourceBadge sourceType={String(e.source_type)} />
                            </td>
                            <td className="py-2">
                              <StatusIndicator label={String(e.status)} tone="success" />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {infoQuery.data ? (
            <div className="rounded-xl border border-border bg-surface p-5">
              <h2 className="text-sm font-semibold text-text-primary">
                Platform Governance & Methodology Versions
              </h2>
              <dl className="mt-3 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                <div>
                  <dt className="text-text-muted">Application Version</dt>
                  <dd className="mt-0.5 font-mono text-text-primary">
                    {infoQuery.data.application_version} ({infoQuery.data.api_version})
                  </dd>
                </div>
                <div>
                  <dt className="text-text-muted">Supported Data Schemas</dt>
                  <dd className="mt-0.5 font-mono text-text-primary">
                    {infoQuery.data.supported_schema_versions.join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="text-text-muted">Scope Boundary</dt>
                  <dd className="mt-0.5 text-text-secondary">
                    Offline advisory digital twin · No physical facility control
                  </dd>
                </div>
              </dl>
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
