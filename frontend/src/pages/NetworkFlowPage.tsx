import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FormEvent, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { createBenchmarkSummary, fetchBenchmarkSummaries } from "../api/contracts/extensions";
import { DataSourceBadge } from "../components/feedback/DataSourceBadge";
import { EmptyState } from "../components/feedback/EmptyState";
import { PageHeader } from "../components/layout/PageHeader";
import { ChartContainer } from "../components/ui/ChartContainer";
import { CopyableId } from "../components/ui/CopyableId";
import { SkeletonBlock } from "../components/ui/SkeletonBlock";
import { Tabs } from "../components/ui/Tabs";
import { useToast } from "../hooks/useAppContexts";

export function NetworkFlowPage() {
  const queryClient = useQueryClient();
  const { notify } = useToast();
  const [metricTab, setMetricTab] = useState("THROUGHPUT");
  const [code, setCode] = useState("ANON-SYN-01");
  const [name, setName] = useState("Synthetic Cluster A");
  const [waitP90, setWaitP90] = useState(0.35);
  const [throughput, setThroughput] = useState(9.2);

  const bmQuery = useQuery({
    queryKey: ["benchmarks"],
    queryFn: fetchBenchmarkSummaries,
  });

  const createMutation = useMutation({
    mutationFn: createBenchmarkSummary,
    onSuccess: () => {
      notify("Anonymous benchmark summary registered.", "success");
      void queryClient.invalidateQueries({ queryKey: ["benchmarks"] });
    },
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    createMutation.mutate({
      anonymous_code: code,
      display_name: name,
      source_type: "SYNTHETIC",
      metrics: { WAIT_P90: waitP90, THROUGHPUT: throughput },
    });
  }

  const chartData =
    bmQuery.data?.items.map((item) => ({
      entity: `${item.anonymous_code} (#${item.id.slice(0, 6)})`,
      value: metricTab === "THROUGHPUT" ? (item.metrics.THROUGHPUT ?? 0) : (item.metrics.WAIT_P90 ?? 0),
    })) ?? [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="NetworkFlow Lite"
        description="Anonymous aggregate benchmarking across synthetic or approved aggregate entities (no physical maps or site tracking)."
      />

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-border bg-surface p-5 shadow-sm"
      >
        <h2 className="text-sm font-semibold text-text-primary">
          Register Anonymous Benchmark Summary
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs text-text-secondary">
            Anonymous Code
            <input
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
            />
          </label>
          <label className="text-xs text-text-secondary">
            Display Label
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
            />
          </label>
          <label className="text-xs text-text-secondary">
            90th Pct Wait (abstract units)
            <input
              type="number"
              step="0.01"
              value={waitP90}
              onChange={(e) => setWaitP90(Number(e.target.value))}
              className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
            />
          </label>
          <label className="text-xs text-text-secondary">
            Throughput (entities / period)
            <input
              type="number"
              step="0.1"
              value={throughput}
              onChange={(e) => setThroughput(Number(e.target.value))}
              className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
            />
          </label>
        </div>
        <button
          type="submit"
          disabled={createMutation.isPending}
          className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50"
        >
          {createMutation.isPending ? "Saving..." : "Add Anonymous Benchmark"}
        </button>
      </form>

      {bmQuery.isLoading ? (
        <SkeletonBlock className="h-56 w-full" />
      ) : !bmQuery.data?.items.length ? (
        <EmptyState
          title="No anonymous benchmark summaries yet"
          description="Register synthetic or approved aggregate benchmark summaries above to compare aggregate metrics."
        />
      ) : (
        <div className="space-y-6">
          <ChartContainer
            title={
              metricTab === "THROUGHPUT"
                ? "Anonymous Benchmark: Mean Throughput Rate"
                : "Anonymous Benchmark: 90th Percentile Waiting Time"
            }
            description="Single-unit comparison across anonymous aggregate summaries."
            unit={metricTab === "THROUGHPUT" ? "entities / period" : "abstract time units"}
            limitation="Incompatible units are separated into dedicated tabs; entities are anonymous synthetic/aggregate summaries."
            actions={
              <Tabs
                activeTab={metricTab}
                onChange={setMetricTab}
                tabs={[
                  { id: "THROUGHPUT", label: "Throughput (entities/period)" },
                  { id: "WAIT_P90", label: "90th Pct Wait (time units)" },
                ]}
              />
            }
          >
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="3 3" />
                  <XAxis dataKey="entity" stroke="var(--chart-axis)" tick={{ fontSize: 11 }} />
                  <YAxis stroke="var(--chart-axis)" tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--chart-tooltip-bg)",
                      borderColor: "var(--chart-tooltip-border)",
                      color: "var(--color-text-primary)",
                    }}
                  />
                  <Bar
                    dataKey="value"
                    name={metricTab === "THROUGHPUT" ? "Throughput" : "90th Pct Wait"}
                    fill={metricTab === "THROUGHPUT" ? "var(--chart-alt-a)" : "var(--chart-alt-extra)"}
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartContainer>

          <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
            <h3 className="mb-3 text-sm font-semibold text-text-primary">
              Registered Benchmark Summaries
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border uppercase text-text-muted">
                  <tr>
                    <th className="py-2 pr-4">Anonymous Code</th>
                    <th className="py-2 pr-4">Label</th>
                    <th className="py-2 pr-4">Classification</th>
                    <th className="py-2 pr-4">Throughput</th>
                    <th className="py-2">90th Pct Wait</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 tabular-nums">
                  {bmQuery.data.items.map((item) => (
                    <tr key={item.id}>
                      <td className="py-2.5 pr-4">
                        <div className="font-mono text-text-primary">{item.anonymous_code}</div>
                        <div className="mt-0.5">
                          <CopyableId id={item.id} />
                        </div>
                      </td>
                      <td className="py-2.5 pr-4">{item.display_name}</td>
                      <td className="py-2.5 pr-4">
                        <DataSourceBadge sourceType={item.source_type} />
                      </td>
                      <td className="py-2.5 pr-4">{item.metrics.THROUGHPUT ?? "—"}</td>
                      <td className="py-2.5">{item.metrics.WAIT_P90 ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
