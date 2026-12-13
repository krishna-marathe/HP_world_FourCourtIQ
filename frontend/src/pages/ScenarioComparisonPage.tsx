import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { fetchRunAssumptions, fetchRunComparison } from "../api/contracts/decisions";
import { fetchExperiments } from "../api/contracts/experiments";
import { DataSourceBadge } from "../components/feedback/DataSourceBadge";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { PageHeader } from "../components/layout/PageHeader";
import { ChartContainer } from "../components/ui/ChartContainer";
import { CopyableId } from "../components/ui/CopyableId";
import { SkeletonBlock } from "../components/ui/SkeletonBlock";
import { Tabs } from "../components/ui/Tabs";
import { useWorkspace } from "../hooks/useAppContexts";
import {
  formatDateTime,
  formatMetricLabel,
  formatShortId,
  formatStatusLabel,
  formatUnitLabel,
} from "../utils/formatters";

const METRIC_TABS = [
  { id: "WAIT_P90", label: "90th Pct Wait" },
  { id: "WAIT_MEDIAN", label: "Median Wait" },
  { id: "THROUGHPUT", label: "Throughput" },
  { id: "RESOURCE_UTILIZATION", label: "Utilization" },
  { id: "QUEUE_SUMMARY", label: "Queue Length" },
];

export function ScenarioComparisonPage() {
  const { selectedRunId, setSelectedRunId } = useWorkspace();
  const [selectedMetric, setSelectedMetric] = useState("WAIT_P90");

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

  // Single non-repetitive series: Baseline once, then each Alternative
  const activeMetricSample = cmpQuery.data?.alternatives[0]?.metrics.find(
    (m) => m.metric_code === selectedMetric
  );
  const baselineVal = activeMetricSample?.baseline_value ?? null;

  const chartData = cmpQuery.data
    ? [
        {
          scenario: cmpQuery.data.baseline_scenario_name,
          value: baselineVal ?? 0,
          fill: "var(--chart-baseline)",
        },
        ...cmpQuery.data.alternatives.map((alt, idx) => {
          const m = alt.metrics.find((item) => item.metric_code === selectedMetric);
          return {
            scenario: alt.scenario_name,
            value: m?.alternative_value ?? 0,
            fill: idx === 0 ? "var(--chart-alt-a)" : "var(--chart-alt-b)",
          };
        }),
      ]
    : [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Scenario Comparison"
        description="Compare compatible alternative scenarios against the baseline with absolute and relative differences."
        actions={
          activeRunId ? (
            <Link
              to="/decision-intelligence"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover"
            >
              <span>Evaluate Advisory Decision</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null
        }
      />

      {experimentsQuery.isLoading ? (
        <SkeletonBlock className="h-40 w-full" />
      ) : !activeRunId ? (
        <EmptyState
          title="No completed experiment runs available"
          description="Execute an experiment in Simulation Lab first to compare baseline and alternative scenarios."
        />
      ) : (
        <div className="space-y-6">
          <section className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-5 shadow-sm sm:flex-row sm:items-end sm:justify-between">
            <div className="flex-1">
              <label
                htmlFor="cmp-run-select"
                className="block text-xs font-medium text-text-secondary"
              >
                Select Completed Experiment Run
              </label>
              <select
                id="cmp-run-select"
                value={activeRunId}
                onChange={(e) => setSelectedRunId(e.target.value)}
                className="mt-1.5 h-10 w-full max-w-xl rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
              >
                {completedRuns.map((e) => (
                  <option key={e.id} value={e.latest_run_id!}>
                    {e.name} | {formatDateTime(e.created_at)} | #{formatShortId(e.latest_run_id!)}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {assumptionsQuery.data ? (
                <DataSourceBadge sourceType={assumptionsQuery.data.source_type} />
              ) : null}
              <CopyableId id={activeRunId} label="Run" />
            </div>
          </section>

          {cmpQuery.isLoading ? (
            <SkeletonBlock className="h-64 w-full" />
          ) : cmpQuery.isError ? (
            <ErrorState
              title="Comparison unavailable"
              message={cmpQuery.error.message}
              onRetry={() => void cmpQuery.refetch()}
            />
          ) : cmpQuery.data ? (
            <>
              <ChartContainer
                title={formatMetricLabel(selectedMetric)}
                description={`Single-reference comparison against baseline (${cmpQuery.data.baseline_scenario_name}).`}
                unit={activeMetricSample ? formatUnitLabel(activeMetricSample.unit) : undefined}
                actions={
                  <Tabs
                    tabs={METRIC_TABS}
                    activeTab={selectedMetric}
                    onChange={setSelectedMetric}
                  />
                }
              >
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" />
                      <XAxis dataKey="scenario" stroke="var(--chart-axis)" tick={{ fontSize: 11 }} />
                      <YAxis stroke="var(--chart-axis)" tick={{ fontSize: 11 }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "var(--chart-tooltip-bg)",
                          borderColor: "var(--chart-tooltip-border)",
                          color: "var(--color-text-primary)",
                        }}
                      />
                      {baselineVal !== null ? (
                        <ReferenceLine
                          y={baselineVal}
                          stroke="var(--chart-baseline)"
                          strokeDasharray="4 4"
                        />
                      ) : null}
                      <Bar dataKey="value" name={formatMetricLabel(selectedMetric)} radius={[4, 4, 0, 0]}>
                        {chartData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.fill} />
                        ))}
                        <LabelList
                          dataKey="value"
                          position="top"
                          formatter={(val: unknown) =>
                            typeof val === "number" ? val.toFixed(4) : String(val ?? "")
                          }
                          style={{ fill: "var(--color-text-secondary)", fontSize: 11 }}
                        />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </ChartContainer>

              {cmpQuery.data.alternatives.map((alt) => (
                <section
                  key={alt.scenario_id}
                  className="rounded-xl border border-border bg-surface p-5 shadow-sm"
                >
                  <h3 className="mb-3 text-sm font-semibold text-text-primary">
                    {alt.scenario_name} vs. {cmpQuery.data.baseline_scenario_name}
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-border uppercase text-text-muted">
                        <tr>
                          <th className="py-2 pr-4">Metric</th>
                          <th className="py-2 pr-4">Baseline</th>
                          <th className="py-2 pr-4">Alternative</th>
                          <th className="py-2 pr-4">Abs Difference</th>
                          <th className="py-2 pr-4">Rel Difference</th>
                          <th className="py-2 pr-4">Unit</th>
                          <th className="py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60 tabular-nums">
                        {alt.metrics.map((m) => (
                          <tr key={m.metric_code}>
                            <td className="py-2.5 pr-4 font-medium text-text-primary">
                              {formatMetricLabel(m.metric_code)}
                            </td>
                            <td className="py-2.5 pr-4">
                              {m.baseline_value !== null ? m.baseline_value.toFixed(4) : "—"}
                            </td>
                            <td className="py-2.5 pr-4">
                              {m.alternative_value !== null ? m.alternative_value.toFixed(4) : "—"}
                            </td>
                            <td className="py-2.5 pr-4 font-medium">
                              {m.absolute_difference !== null
                                ? `${m.absolute_difference >= 0 ? "+" : ""}${m.absolute_difference.toFixed(4)}`
                                : "—"}
                            </td>
                            <td className="py-2.5 pr-4">
                              {m.relative_difference_percent !== null
                                ? `${m.relative_difference_percent >= 0 ? "+" : ""}${m.relative_difference_percent.toFixed(2)}%`
                                : "Undefined"}
                            </td>
                            <td className="py-2.5 pr-4 text-text-muted">
                              {formatUnitLabel(m.unit)}
                            </td>
                            <td className="py-2.5 text-text-secondary">
                              {formatStatusLabel(m.availability_status)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              ))}
            </>
          ) : null}

          {assumptionsQuery.data ? (
            <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
              <h3 className="mb-3 text-sm font-semibold text-text-primary">
                Reproducibility & Scenario Parameters
              </h3>
              <dl className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-lg border border-border bg-surface-elevated p-3">
                  <dt className="text-text-muted">Methodology Version</dt>
                  <dd className="mt-1 font-mono text-text-primary">
                    v{assumptionsQuery.data.methodology_version}
                  </dd>
                </div>
                <div className="rounded-lg border border-border bg-surface-elevated p-3">
                  <dt className="text-text-muted">Random Seed</dt>
                  <dd className="mt-1 font-mono text-text-primary">
                    {String(assumptionsQuery.data.reproducibility.seed ?? "—")}
                  </dd>
                </div>
                <div className="rounded-lg border border-border bg-surface-elevated p-3">
                  <dt className="text-text-muted">SimPy Engine</dt>
                  <dd className="mt-1 font-mono text-text-primary">
                    v{String(assumptionsQuery.data.reproducibility.simpy_version ?? "—")}
                  </dd>
                </div>
                <div className="rounded-lg border border-border bg-surface-elevated p-3">
                  <dt className="text-text-muted">Configuration Hash</dt>
                  <dd className="mt-1 font-mono text-text-primary">
                    {String(assumptionsQuery.data.reproducibility.configuration_hash ?? "—").slice(
                      0,
                      12
                    )}
                  </dd>
                </div>
              </dl>
            </section>
          ) : null}
        </div>
      )}
    </div>
  );
}
