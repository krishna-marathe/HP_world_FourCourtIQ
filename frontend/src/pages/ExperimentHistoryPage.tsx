import { useQuery } from "@tanstack/react-query";
import { Download } from "lucide-react";

import { fetchExperiments } from "../api/contracts/experiments";
import { DataSourceBadge } from "../components/feedback/DataSourceBadge";
import { EmptyState } from "../components/feedback/EmptyState";
import { StatusIndicator } from "../components/feedback/StatusIndicator";
import { PageHeader } from "../components/layout/PageHeader";

export function ExperimentHistoryPage() {
  const experimentsQuery = useQuery({
    queryKey: ["experiments"],
    queryFn: () => fetchExperiments(1, 50),
  });

  const apiBase =
    import.meta.env.VITE_API_BASE_URL?.toString() ?? "http://127.0.0.1:8000/api/v1";

  return (
    <div className="space-y-6">
      <PageHeader
        title="Experiment History"
        description="Persisted experiment archive, execution status, and reproducible CSV/JSON result exports."
      />

      {!experimentsQuery.data?.items.length ? (
        <EmptyState
          title="No experiments recorded"
          description="Executed experiments from Simulation Lab will appear here with export links."
        />
      ) : (
        <div className="rounded-xl border border-border bg-surface p-5">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border uppercase text-text-muted">
                <tr>
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Classification</th>
                  <th className="py-2 pr-4">Scenarios</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2">Export</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {experimentsQuery.data.items.map((exp) => (
                  <tr key={exp.id}>
                    <td className="py-2.5 pr-4 font-medium text-text-primary">{exp.name}</td>
                    <td className="py-2.5 pr-4">
                      <DataSourceBadge sourceType={exp.source_type} />
                    </td>
                    <td className="py-2.5 pr-4 tabular-nums">{exp.scenario_count}</td>
                    <td className="py-2.5 pr-4">
                      <StatusIndicator label={exp.status} tone="success" />
                    </td>
                    <td className="py-2.5">
                      {exp.latest_run_id ? (
                        <div className="flex items-center gap-2">
                          <a
                            href={`${apiBase}/experiment-runs/${exp.latest_run_id}/export?format=csv`}
                            className="inline-flex items-center gap-1 rounded border border-border bg-surface-elevated px-2 py-1 text-text-primary hover:bg-surface-hover"
                          >
                            <Download className="h-3 w-3" /> CSV
                          </a>
                          <a
                            href={`${apiBase}/experiment-runs/${exp.latest_run_id}/export?format=json`}
                            className="inline-flex items-center gap-1 rounded border border-border bg-surface-elevated px-2 py-1 text-text-primary hover:bg-surface-hover"
                          >
                            <Download className="h-3 w-3" /> JSON
                          </a>
                        </div>
                      ) : (
                        "—"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
