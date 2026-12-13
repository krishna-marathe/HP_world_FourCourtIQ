import { useQuery } from "@tanstack/react-query";

import { fetchApplicationInfo, fetchWorkspaceSummary } from "../api/contracts/platform";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { LoadingState } from "../components/feedback/LoadingState";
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

  return (
    <div>
      <PageHeader
        title="Overview"
        description="Workspace summary, active analytical context, and persisted platform status."
      />

      {summaryQuery.isLoading ? (
        <LoadingState message="Loading workspace summary from backend..." />
      ) : summaryQuery.isError ? (
        <ErrorState
          title="Workspace summary unavailable"
          message={summaryQuery.error.message}
          onRetry={() => void summaryQuery.refetch()}
        />
      ) : summaryQuery.data ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              label="Datasets"
              value={summaryQuery.data.dataset_count}
              subtitle="Persisted aggregate datasets"
            />
            <MetricCard
              label="Recent Forecasts"
              value={summaryQuery.data.recent_forecasts.length}
              subtitle="Evaluated demand forecasts"
            />
            <MetricCard
              label="Recent Experiments"
              value={summaryQuery.data.recent_experiments.length}
              subtitle="Fictional service simulations"
            />
            <MetricCard
              label="Recommendations"
              value={summaryQuery.data.available_recommendations}
              subtitle="Advisory evaluations"
            />
          </div>

          {summaryQuery.data.dataset_count === 0 ? (
            <EmptyState
              title="No datasets imported or generated yet"
              description="Phase 01 foundation is active. Data Studio (Phase 02) will enable CSV import and controlled synthetic dataset generation."
            />
          ) : null}

          {infoQuery.data ? (
            <div className="rounded-xl border border-border bg-surface p-5">
              <h2 className="text-sm font-semibold text-text-primary">Platform Metadata</h2>
              <dl className="mt-3 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                <div>
                  <dt className="text-text-muted">Application Version</dt>
                  <dd className="mt-0.5 font-mono text-text-primary">
                    {infoQuery.data.application_version}
                  </dd>
                </div>
                <div>
                  <dt className="text-text-muted">Supported Schemas</dt>
                  <dd className="mt-0.5 font-mono text-text-primary">
                    {infoQuery.data.supported_schema_versions.join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="text-text-muted">Enabled Modules</dt>
                  <dd className="mt-0.5 font-mono text-text-primary">
                    {infoQuery.data.enabled_modules.join(", ")}
                  </dd>
                </div>
              </dl>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
