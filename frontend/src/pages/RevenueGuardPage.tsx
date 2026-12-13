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
import { Accordion } from "../components/ui/Accordion";
import { CopyableId } from "../components/ui/CopyableId";
import { SkeletonBlock } from "../components/ui/SkeletonBlock";
import { useToast } from "../hooks/useAppContexts";
import { useWorkspace } from "../hooks/useAppContexts";
import { formatDateTime, formatShortId } from "../utils/formatters";

export function RevenueGuardPage() {
  const queryClient = useQueryClient();
  const { notify } = useToast();
  const { selectedRunId } = useWorkspace();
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
  const activeRunId = runId || selectedRunId || completedRuns[0]?.latest_run_id || "";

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
    onSuccess: (res) => {
      notify(`Illustrative estimate recorded: ${res.currency_code} ${res.result_amount_major}`, "success");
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
        className="space-y-4 rounded-xl border border-border bg-surface p-5 shadow-sm"
      >
        <h2 className="text-sm font-semibold text-text-primary">
          Compute Illustrative Financial Difference
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs text-text-secondary">
            Completed Experiment Run
            <select
              value={activeRunId}
              onChange={(e) => {
                setRunId(e.target.value);
                setScenarioId("");
              }}
              className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
            >
              {completedRuns.map((e) => (
                <option key={e.id} value={e.latest_run_id!}>
                  {e.name} · #{formatShortId(e.latest_run_id!)}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs text-text-secondary">
            Comparison Alternative
            <select
              value={activeScenarioId}
              onChange={(e) => setScenarioId(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
            >
              {alternatives.map((a) => (
                <option key={a.scenario_id} value={a.scenario_id}>
                  {a.scenario_name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs text-text-secondary">
            Illustrative Classification
            <select
              value={calcType}
              onChange={(e) => setCalcType(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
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
              className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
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

      {calcsQuery.isLoading ? (
        <SkeletonBlock className="h-44 w-full" />
      ) : !calcsQuery.data?.items.length ? (
        <EmptyState
          title="No illustrative financial calculations yet"
          description="Enter an explicit user-supplied unit value assumption above to compute an illustrative estimate."
        />
      ) : (
        <div className="space-y-5">
          {(() => {
            const latest = calcsQuery.data.items[0];
            const qtyDiff = latest.explanation?.quantity_difference ?? "—";
            const unitVal = latest.explanation?.unit_value ?? String(latest.assumptions.unit_value ?? "—");
            const formattedInr = new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: latest.currency_code || "INR",
              minimumFractionDigits: 2,
            }).format(Number(latest.result_amount_major));
            return (
              <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                      Latest Illustrative Calculation Breakdown
                    </span>
                    <h3 className="mt-1 text-xl font-semibold tabular-nums text-text-primary">
                      {formattedInr}
                    </h3>
                    <p className="mt-1 text-xs text-text-secondary">
                      Conditional on user-supplied assumption ({latest.currency_code} {unitVal} per
                      entity). Not verified profit or realized savings.
                    </p>
                  </div>
                  <DataSourceBadge sourceType={latest.source_classification} />
                </div>
                <dl className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-lg border border-border bg-surface-elevated p-3">
                    <dt className="text-text-muted">Originating Run</dt>
                    <dd className="mt-1">
                      <CopyableId id={latest.experiment_run_id} label="Run" />
                    </dd>
                  </div>
                  <div className="rounded-lg border border-border bg-surface-elevated p-3">
                    <dt className="text-text-muted">Quantity Difference (D)</dt>
                    <dd className="mt-1 font-mono text-text-primary">{qtyDiff} entities</dd>
                  </div>
                  <div className="rounded-lg border border-border bg-surface-elevated p-3">
                    <dt className="text-text-muted">Unit Value Assumption (V)</dt>
                    <dd className="mt-1 font-mono text-text-primary">
                      {latest.currency_code} {unitVal}
                    </dd>
                  </div>
                  <div className="rounded-lg border border-border bg-surface-elevated p-3">
                    <dt className="text-text-muted">Expression (D × V)</dt>
                    <dd className="mt-1 font-mono text-text-primary">
                      {qtyDiff} × {unitVal} = {formattedInr}
                    </dd>
                  </div>
                </dl>
              </section>
            );
          })()}

          <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
          <h3 className="mb-3 text-sm font-semibold text-text-primary">
            Persisted Illustrative Calculations
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border uppercase text-text-muted">
                <tr>
                  <th className="py-2 pr-4">Record</th>
                  <th className="py-2 pr-4">Classification</th>
                  <th className="py-2 pr-4">Source</th>
                  <th className="py-2 pr-4">Illustrative Amount</th>
                  <th className="py-2 pr-4">Unit Value</th>
                  <th className="py-2">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 tabular-nums">
                {calcsQuery.data.items.map((c) => {
                  const isNegative = c.result_amount_minor < 0;
                  return (
                    <tr key={c.id}>
                      <td className="py-2.5 pr-4">
                        <CopyableId id={c.id} />
                      </td>
                      <td className="py-2.5 pr-4 text-text-primary">
                        {c.calculation_type === "ILLUSTRATIVE_REVENUE_DIFFERENCE"
                          ? "Illustrative revenue difference"
                          : "Illustrative contribution difference"}
                      </td>
                      <td className="py-2.5 pr-4">
                        <DataSourceBadge sourceType={c.source_classification} />
                      </td>
                      <td
                        className={`py-2.5 pr-4 font-semibold ${
                          isNegative ? "text-error" : "text-text-primary"
                        }`}
                      >
                        {c.currency_code} {c.result_amount_major}
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-text-secondary">
                        {String(c.assumptions.unit_value ?? "—")}
                      </td>
                      <td className="py-2.5 text-text-muted">{formatDateTime(c.created_at)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          </section>
        </div>
      )}

      <Accordion
        title="Financial Methodology & Interpretation Boundaries"
        subtitle="Decimal arithmetic (ROUND_HALF_UP) and non-operational assumption disclosure"
      >
        <p className="text-xs leading-relaxed text-text-secondary">
          Calculations multiply the fictional simulation completed-entity difference by your
          explicitly supplied unit value using <span className="font-mono">Decimal</span>{" "}
          arithmetic rounded half-up to minor currency units. Positive, zero, and negative results
          are preserved without clamping. These figures are illustrative only and do not represent
          verified HPCL profit or recovered revenue.
        </p>
      </Accordion>
    </div>
  );
}
