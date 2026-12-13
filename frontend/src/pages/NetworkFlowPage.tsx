import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FormEvent, useState } from "react";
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

import { createBenchmarkSummary, fetchBenchmarkSummaries } from "../api/contracts/extensions";
import { DataSourceBadge } from "../components/feedback/DataSourceBadge";
import { EmptyState } from "../components/feedback/EmptyState";
import { PageHeader } from "../components/layout/PageHeader";

export function NetworkFlowPage() {
  const queryClient = useQueryClient();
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
      entity: item.anonymous_code,
      wait_p90: item.metrics.WAIT_P90 ?? 0,
      throughput: item.metrics.THROUGHPUT ?? 0,
    })) ?? [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="NetworkFlow Lite"
        description="Anonymous aggregate benchmarking across synthetic or approved aggregate entities (no physical maps or site tracking)."
      />

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-border bg-surface p-5"
      >
        <h2 className="text-base font-semibold text-text-primary">
          Register Anonymous Benchmark Summary
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          <label className="text-xs text-text-secondary">
            Anonymous Code
            <input
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            />
          </label>
          <label className="text-xs text-text-secondary">
            Display Label
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            />
          </label>
          <label className="text-xs text-text-secondary">
            WAIT_P90
            <input
              type="number"
              step="0.01"
              value={waitP90}
              onChange={(e) => setWaitP90(Number(e.target.value))}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            />
          </label>
          <label className="text-xs text-text-secondary">
            THROUGHPUT
            <input
              type="number"
              step="0.1"
              value={throughput}
              onChange={(e) => setThroughput(Number(e.target.value))}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            />
          </label>
        </div>
        <button
          type="submit"
          disabled={createMutation.isPending}
          className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50"
        >
          Add Anonymous Benchmark
        </button>
      </form>

      {!bmQuery.data?.items.length ? (
        <EmptyState
          title="No anonymous benchmark summaries yet"
          description="Register synthetic or approved aggregate benchmark summaries above to compare aggregate metrics."
        />
      ) : (
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-surface p-5">
            <h3 className="mb-3 text-sm font-semibold text-text-primary">
              Aggregate Benchmark Comparison
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid stroke="#2A3850" strokeDasharray="3 3" />
                  <XAxis dataKey="entity" stroke="#94A3B8" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#94A3B8" tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#111C30",
                      borderColor: "#2A3850",
                      color: "#F1F5F9",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="throughput" name="Throughput" fill="#3B82F6" />
                  <Bar dataKey="wait_p90" name="Wait P90" fill="#2DD4BF" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-5">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border uppercase text-text-muted">
                <tr>
                  <th className="py-2 pr-4">Code</th>
                  <th className="py-2 pr-4">Label</th>
                  <th className="py-2 pr-4">Classification</th>
                  <th className="py-2">Metrics</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {bmQuery.data.items.map((item) => (
                  <tr key={item.id}>
                    <td className="py-2 pr-4 font-mono">{item.anonymous_code}</td>
                    <td className="py-2 pr-4">{item.display_name}</td>
                    <td className="py-2 pr-4">
                      <DataSourceBadge sourceType={item.source_type} />
                    </td>
                    <td className="py-2 font-mono">{JSON.stringify(item.metrics)}</td>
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
