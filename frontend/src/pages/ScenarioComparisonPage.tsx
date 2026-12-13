import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { fetchRunAssumptions, fetchRunComparison } from "../api/contracts/decisions";
import { fetchExperiments } from "../api/contracts/experiments";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { LoadingState } from "../components/feedback/LoadingState";
import { PageHeader } from "../components/layout/PageHeader";

export function ScenarioComparisonPage() {
  const [selectedRunId, setSelectedRunId] = useState<string | null>(null);

  const experimentsQuery = useQuery({
    queryKey: ["experiments"],
    queryFn: () => fetchExperiments(1, 50),
  });

  const completedRuns =
    experimentsQuery.data?.items.filter((e) => e.latest_run_id && e.status === "COMPLETED") ?? [];
  const activeRunId = selectedRunId ?? completedRuns[0]?.latest_run_id ?? null;

  const cmpQuery = useQuery({
    queryKey: ["run-comparison", activeRunId],
    queryFn: () => fetchRunComparison(activeRunId!),
    enabled: Boolean(activeRunId),
  });

  const assumptionsQuery = useQuery({
    queryKey: ["run-assumptions", activeRunId],
    queryFn: () => fetchRunAssumptions(activeRunId!),
    enabled: Boolean(activeRunId),
  });

  const waitChartData =
    cmpQuery.data?.alternatives.map((alt) => {
      const waitP90 = alt.metrics.find((m) => m.metric_code === "WAIT_P90");
      return {
        scenario: alt.scenario_name,
        baseline: waitP90?.baseline_value ?? 0,
        alternative: waitP90?.alternative_value ?? 0,
      };
    }) ?? [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Scenario Comparison"
        description="Compare compatible alternative scenario metrics against the baseline with absolute and relative differences."
      />

      {experimentsQuery.isLoading ? (
        <LoadingState message="Loading completed experiment runs..." />
      ) : !activeRunId ? (
        <EmptyState
          title="No completed experiment runs available"
          description="Execute an experiment in Simulation Lab first to compare baseline and alternative scenarios."
        />
      ) : (
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-surface p-5">
            <label className="block text-xs text-text-secondary">
              Select Experiment Run
              <select
                value={activeRunId}
                onChange={(e) => setSelectedRunId(e.target.value)}
                className="mt-1 h-10 w-full max-w-md rounded-md border border-border bg-background px-3 text-sm text-text-primary"
              >
                {completedRuns.map((e) => (
                  <option key={e.id} value={e.latest_run_id!}>
                    {e.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {cmpQuery.isLoading ? (
            <LoadingState message="Computing scenario differences..." />
          ) : cmpQuery.isError ? (
            <ErrorState
              title="Comparison unavailable"
              message={cmpQuery.error.message}
              onRetry={() => void cmpQuery.refetch()}
            />
          ) : cmpQuery.data ? (
            <>
              <div className="rounded-xl border border-border bg-surface p-5">
                <h2 className="mb-3 text-sm font-semibold text-text-primary">
                  90th Percentile Wait Time: Baseline ({cmpQuery.data.baseline_scenario_name}) vs
                  Alternatives
                </h2>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={waitChartData}>
                      <CartesianGrid stroke="#2A3850" strokeDasharray="3 3" />
                      <XAxis dataKey="scenario" stroke="#94A3B8" tick={{ fontSize: 11 }} />
                      <YAxis stroke="#94A3B8" tick={{ fontSize: 11 }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#111C30",
                          borderColor: "#2A3850",
                          color: "#F1F5F9",
                        }}
                      />
                      <Legend />
                      <Bar dataKey="baseline" name="Baseline" fill="#94A3B8" />
                      <Bar dataKey="alternative" name="Alternative" fill="#3B82F6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {cmpQuery.data.alternatives.map((alt) => (
                <div key={alt.scenario_id} className="rounded-xl border border-border bg-surface p-5">
                  <h3 className="mb-3 text-sm font-semibold text-text-primary">
                    {alt.scenario_name} vs {cmpQuery.data.baseline_scenario_name}
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-border uppercase text-text-muted">
                        <tr>
                          <th className="py-2 pr-4">Metric</th>
                          <th className="py-2 pr-4">Baseline</th>
                          <th className="py-2 pr-4">Alternative</th>
                          <th className="py-2 pr-4">Abs Diff</th>
                          <th className="py-2 pr-4">Rel Diff (%)</th>
                          <th className="py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60 tabular-nums">
                        {alt.metrics.map((m) => (
                          <tr key={m.metric_code}>
                            <td className="py-2 pr-4 font-mono">{m.metric_code}</td>
                            <td className="py-2 pr-4">
                              {m.baseline_value !== null ? m.baseline_value.toFixed(4) : "—"}
                            </td>
                            <td className="py-2 pr-4">
                              {m.alternative_value !== null ? m.alternative_value.toFixed(4) : "—"}
                            </td>
                            <td className="py-2 pr-4">
                              {m.absolute_difference !== null
                                ? m.absolute_difference.toFixed(4)
                                : "—"}
                            </td>
                            <td className="py-2 pr-4">
                              {m.relative_difference_percent !== null
                                ? `${m.relative_difference_percent.toFixed(2)}%`
                                : "UNDEFINED"}
                            </td>
                            <td className="py-2 font-mono text-text-muted">
                              {m.availability_status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </>
          ) : null}

          {assumptionsQuery.data ? (
            <div className="rounded-xl border border-border bg-surface p-5">
              <h3 className="mb-2 text-sm font-semibold text-text-primary">
                Reproducibility & Assumptions
              </h3>
              <pre className="overflow-x-auto rounded-lg bg-background p-3 text-xs text-text-secondary">
                {JSON.stringify(assumptionsQuery.data.reproducibility, null, 2)}
              </pre>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
