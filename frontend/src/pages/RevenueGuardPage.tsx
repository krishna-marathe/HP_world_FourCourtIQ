import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FormEvent, useState } from "react";

import { fetchExperimentRunResults, fetchExperiments } from "../api/contracts/experiments";
import {
  createFinancialCalculation,
  fetchFinancialCalculations,
} from "../api/contracts/extensions";
import { ApiClientError } from "../api/errors";
import { DataSourceBadge } from "../components/feedback/DataSourceBadge";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { PageHeader } from "../components/layout/PageHeader";

export function RevenueGuardPage() {
  const queryClient = useQueryClient();
  const [runId, setRunId] = useState("");
  const [scenarioId, setScenarioId] = useState("");
  const [calcType, setCalcType] = useState("ILLUSTRATIVE_REVENUE_DIFFERENCE");
  const [unitValue, setUnitValue] = useState("");

  const experimentsQuery = useQuery({
    queryKey: ["experiments"],
    queryFn: () => fetchExperiments(1, 50),
  });

  const completedRuns =
    experimentsQuery.data?.items.filter((e) => e.latest_run_id && e.status === "COMPLETED") ?? [];
  const activeRunId = runId || completedRuns[0]?.latest_run_id || "";

  const runResultsQuery = useQuery({
    queryKey: ["run-results", activeRunId],
    queryFn: () => fetchExperimentRunResults(activeRunId),
    enabled: Boolean(activeRunId),
  });

  const alternatives =
    runResultsQuery.data?.scenarios.filter((s) => s.role === "ALTERNATIVE") ?? [];
  const activeScenarioId = scenarioId || alternatives[0]?.scenario_id || "";

  const calcsQuery = useQuery({
    queryKey: ["financial-calculations"],
    queryFn: fetchFinancialCalculations,
  });

  const calcMutation = useMutation({
    mutationFn: createFinancialCalculation,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["financial-calculations"] });
    },
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!activeRunId || !activeScenarioId) return;
    calcMutation.mutate({
      experiment_run_id: activeRunId,
      comparison_scenario_id: activeScenarioId,
      calculation_type: calcType,
      currency_code: "INR",
      economic_assumptions: { unit_value: unitValue },
    });
  }

  const err = calcMutation.error as ApiClientError | null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="RevenueGuard"
        description="Illustrative financial difference estimates derived from fictional simulation quantities and explicit user-supplied assumptions."
      />

      {err ? (
        <ErrorState title="Calculation rejected" message={err.message} code={err.code} />
      ) : null}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-border bg-surface p-5"
      >
        <h2 className="text-base font-semibold text-text-primary">
          Compute Illustrative Financial Difference
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs text-text-secondary">
            Completed Run
            <select
              value={activeRunId}
              onChange={(e) => {
                setRunId(e.target.value);
                setScenarioId("");
              }}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            >
              {completedRuns.map((e) => (
                <option key={e.id} value={e.latest_run_id!}>
                  {e.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs text-text-secondary">
            Comparison Alternative
            <select
              value={activeScenarioId}
              onChange={(e) => setScenarioId(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            >
              {alternatives.map((a) => (
                <option key={a.scenario_id} value={a.scenario_id}>
                  {a.scenario_name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs text-text-secondary">
            Classification
            <select
              value={calcType}
              onChange={(e) => setCalcType(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            >
              <option value="ILLUSTRATIVE_REVENUE_DIFFERENCE">
                Illustrative Revenue Difference
              </option>
              <option value="ILLUSTRATIVE_CONTRIBUTION_DIFFERENCE">
                Illustrative Contribution Difference
              </option>
            </select>
          </label>
          <label className="text-xs text-text-secondary">
            Unit Value Assumption (INR, Required)
            <input
              type="number"
              step="0.01"
              min="0"
              required
              placeholder="e.g., 150.00"
              value={unitValue}
              onChange={(e) => setUnitValue(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            />
          </label>
        </div>
        <button
          type="submit"
          disabled={calcMutation.isPending || !activeRunId || !activeScenarioId}
          className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50"
        >
          {calcMutation.isPending ? "Calculating..." : "Calculate Illustrative Estimate"}
        </button>
      </form>

      {!calcsQuery.data?.items.length ? (
        <EmptyState
          title="No illustrative financial calculations yet"
          description="Enter an explicit user-supplied unit value assumption above to compute an illustrative estimate."
        />
      ) : (
        <div className="rounded-xl border border-border bg-surface p-5">
          <h3 className="mb-3 text-sm font-semibold text-text-primary">
            Persisted Illustrative Calculations
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border uppercase text-text-muted">
                <tr>
                  <th className="py-2 pr-4">Classification</th>
                  <th className="py-2 pr-4">Source</th>
                  <th className="py-2 pr-4">Amount (INR)</th>
                  <th className="py-2">Unit Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 tabular-nums">
                {calcsQuery.data.items.map((c) => (
                  <tr key={c.id}>
                    <td className="py-2 pr-4 font-mono">{c.calculation_type}</td>
                    <td className="py-2 pr-4">
                      <DataSourceBadge sourceType={c.source_classification} />
                    </td>
                    <td className="py-2 pr-4 font-semibold">
                      {c.currency_code} {c.result_amount_major}
                    </td>
                    <td className="py-2 font-mono">{String(c.assumptions.unit_value ?? "—")}</td>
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
