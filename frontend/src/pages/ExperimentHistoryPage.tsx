import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Download, Search } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { ExperimentSummary, fetchExperiments } from "../api/contracts/experiments";
import { DataSourceBadge } from "../components/feedback/DataSourceBadge";
import { EmptyState } from "../components/feedback/EmptyState";
import { StatusIndicator } from "../components/feedback/StatusIndicator";
import { PageHeader } from "../components/layout/PageHeader";
import { CopyableId } from "../components/ui/CopyableId";
import { Drawer } from "../components/ui/Drawer";
import { SkeletonBlock } from "../components/ui/SkeletonBlock";
import { useWorkspace } from "../context/WorkspaceContext";
import { formatDateTime, formatStatusLabel } from "../utils/formatters";

export function ExperimentHistoryPage() {
  const navigate = useNavigate();
  const { setSelectedRunId } = useWorkspace();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [drawerExp, setDrawerExp] = useState<ExperimentSummary | null>(null);

  const experimentsQuery = useQuery({
    queryKey: ["experiments"],
    queryFn: () => fetchExperiments(1, 50),
  });

  const apiBase =
    import.meta.env.VITE_API_BASE_URL?.toString() ?? "http://127.0.0.1:8000/api/v1";

  const filtered = (experimentsQuery.data?.items ?? []).filter((exp) => {
    const matchesSearch =
      exp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || exp.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Experiment History"
        description="Persisted experiment archive, execution identifiers, and reproducible CSV/JSON exports."
      />

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 shadow-sm">
        <div className="relative flex-1 min-w-[220px]">
          <Search
            className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search by experiment name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search experiments"
            className="h-10 w-full rounded-md border border-border bg-surface-elevated pl-9 pr-3 text-sm text-text-primary"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by execution status"
          className="h-10 rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
        >
          <option value="ALL">All Statuses</option>
          <option value="COMPLETED">Completed</option>
          <option value="CONFIGURED">Configured</option>
          <option value="FAILED">Failed</option>
        </select>
      </section>

      {experimentsQuery.isLoading ? (
        <SkeletonBlock className="h-48 w-full" />
      ) : !filtered.length ? (
        <EmptyState
          title="No matching experiments recorded"
          description="Executed experiments from Simulation Lab will appear here with export and comparison links."
        />
      ) : (
        <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border uppercase text-text-muted">
                <tr>
                  <th className="py-2 pr-4">Experiment</th>
                  <th className="py-2 pr-4">Classification</th>
                  <th className="py-2 pr-4">Scenarios</th>
                  <th className="py-2 pr-4">Created</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filtered.map((exp) => (
                  <tr key={exp.id}>
                    <td className="py-2.5 pr-4">
                      <div className="font-medium text-text-primary">{exp.name}</div>
                      <div className="mt-0.5 flex items-center gap-1.5">
                        <CopyableId id={exp.id} label="Exp" />
                        {exp.latest_run_id ? <CopyableId id={exp.latest_run_id} label="Run" /> : null}
                      </div>
                    </td>
                    <td className="py-2.5 pr-4">
                      <DataSourceBadge sourceType={exp.source_type} />
                    </td>
                    <td className="py-2.5 pr-4 tabular-nums text-text-secondary">
                      {exp.scenario_count}
                    </td>
                    <td className="py-2.5 pr-4 text-text-muted">
                      {formatDateTime(exp.created_at)}
                    </td>
                    <td className="py-2.5 pr-4">
                      <StatusIndicator label={formatStatusLabel(exp.status)} tone="success" />
                    </td>
                    <td className="py-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setDrawerExp(exp)}
                          className="rounded border border-border bg-surface-elevated px-2.5 py-1 text-text-primary hover:bg-surface-hover"
                        >
                          Details
                        </button>
                        {exp.latest_run_id ? (
                          <>
                            <a
                              href={`${apiBase}/experiment-runs/${exp.latest_run_id}/export?format=csv`}
                              className="inline-flex items-center gap-1 rounded border border-border bg-surface-elevated px-2 py-1 text-text-primary hover:bg-surface-hover"
                            >
                              <Download className="h-3 w-3" aria-hidden="true" /> CSV
                            </a>
                            <a
                              href={`${apiBase}/experiment-runs/${exp.latest_run_id}/export?format=json`}
                              className="inline-flex items-center gap-1 rounded border border-border bg-surface-elevated px-2 py-1 text-text-primary hover:bg-surface-hover"
                            >
                              <Download className="h-3 w-3" aria-hidden="true" /> JSON
                            </a>
                          </>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <Drawer
        open={Boolean(drawerExp)}
        onClose={() => setDrawerExp(null)}
        title={drawerExp?.name ?? "Experiment Details"}
        subtitle={drawerExp ? `Created ${formatDateTime(drawerExp.created_at)}` : undefined}
      >
        {drawerExp ? (
          <div className="space-y-4 text-xs text-text-secondary">
            <div className="flex flex-wrap items-center gap-2">
              <DataSourceBadge sourceType={drawerExp.source_type} />
              <StatusIndicator label={formatStatusLabel(drawerExp.status)} tone="success" />
            </div>
            <dl className="space-y-2 rounded-lg border border-border bg-surface-elevated p-3.5">
              <div>
                <dt className="text-text-muted">Experiment ID</dt>
                <dd className="mt-0.5 font-mono text-text-primary">{drawerExp.id}</dd>
              </div>
              <div>
                <dt className="text-text-muted">Latest Run ID</dt>
                <dd className="mt-0.5 font-mono text-text-primary">
                  {drawerExp.latest_run_id ?? "Not executed"}
                </dd>
              </div>
              <div>
                <dt className="text-text-muted">Scenario Count</dt>
                <dd className="mt-0.5 text-text-primary">{drawerExp.scenario_count}</dd>
              </div>
            </dl>
            {drawerExp.latest_run_id ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedRunId(drawerExp.latest_run_id);
                  setDrawerExp(null);
                  navigate("/scenario-comparison");
                }}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover"
              >
                <span>Open in Scenario Comparison</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        ) : null}
      </Drawer>
    </div>
  );
}
