import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";

import {
  createRecommendation,
  fetchRecommendationEvidence,
  fetchRecommendations,
  RecommendationDetail,
} from "../api/contracts/decisions";
import { fetchExperiments } from "../api/contracts/experiments";
import { ApiClientError } from "../api/errors";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { StatusIndicator } from "../components/feedback/StatusIndicator";
import { PageHeader } from "../components/layout/PageHeader";
import { Accordion } from "../components/ui/Accordion";
import { CopyableId } from "../components/ui/CopyableId";
import { SkeletonBlock } from "../components/ui/SkeletonBlock";
import { useToast } from "../hooks/useAppContexts";
import { useWorkspace } from "../hooks/useAppContexts";
import {
  formatDateTime,
  formatObjectiveLabel,
  formatOutcomeLabel,
  formatShortId,
} from "../utils/formatters";

function humanizeInterpretation(text: string): string {
  return text
    .replace(/\bWAIT_P90\b/g, "90th percentile waiting time")
    .replace(/\bWAIT_MEDIAN\b/g, "median waiting time")
    .replace(/\bTHROUGHPUT\b/g, "throughput rate");
}

function outcomeTone(
  outcome: RecommendationDetail["decision_outcome"]
): "success" | "info" | "warning" | "error" {
  if (outcome === "ALTERNATIVE_PREFERRED") return "success";
  if (outcome === "BASELINE_PREFERRED") return "info";
  if (outcome === "INCONCLUSIVE") return "warning";
  return "error";
}

export function DecisionIntelligencePage() {
  const queryClient = useQueryClient();
  const { notify } = useToast();
  const { selectedRunId } = useWorkspace();
  const [selectedRecId, setSelectedRecId] = useState<string | null>(null);
  const [runId, setRunId] = useState("");
  const [objectiveCode, setObjectiveCode] = useState("MINIMIZE_WAIT_P90");
  const [maxUtil, setMaxUtil] = useState("0.95");

  const experimentsQuery = useQuery({
    queryKey: ["experiments"],
    queryFn: () => fetchExperiments(1, 50),
  });

  const recsQuery = useQuery({
    queryKey: ["recommendations"],
    queryFn: () => fetchRecommendations(1, 50),
  });

  const completedRuns =
    experimentsQuery.data?.items.filter((e) => e.latest_run_id && e.status === "COMPLETED") ?? [];
  const activeRunId = runId || selectedRunId || completedRuns[0]?.latest_run_id || "";

  const activeRec =
    recsQuery.data?.items.find((r) => r.id === selectedRecId) ?? recsQuery.data?.items[0] ?? null;

  const evidenceQuery = useQuery({
    queryKey: ["recommendation-evidence", activeRec?.id],
    queryFn: () => fetchRecommendationEvidence(activeRec!.id),
    enabled: Boolean(activeRec?.id),
  });

  const evalMutation = useMutation({
    mutationFn: createRecommendation,
    onSuccess: (res) => {
      setSelectedRecId(res.id);
      notify(`Advisory outcome: ${formatOutcomeLabel(res.decision_outcome)}.`, "success");
      void queryClient.invalidateQueries({ queryKey: ["recommendations"] });
      void queryClient.invalidateQueries({ queryKey: ["workspace-summary"] });
    },
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!activeRunId) return;
    const constraints: Record<string, number> = {};
    const parsedUtil = Number(maxUtil);
    if (maxUtil.trim() !== "" && !Number.isNaN(parsedUtil)) {
      constraints.max_utilization = parsedUtil;
    }
    evalMutation.mutate({
      experiment_run_id: activeRunId,
      objective_code: objectiveCode,
      constraints,
    });
  }

  const err = evalMutation.error as ApiClientError | null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Decision Intelligence"
        description="Evidence-based advisory evaluation across feasible scenarios with statistical uncertainty checks."
        actions={
          <Link
            to="/revenueguard"
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-surface-elevated px-4 text-sm font-medium text-text-primary hover:bg-surface-hover"
          >
            <span>Open RevenueGuard</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      {err ? (
        <ErrorState title="Evaluation failed" message={err.message} code={err.code} />
      ) : null}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-border bg-surface p-5 shadow-sm"
      >
        <h2 className="text-sm font-semibold text-text-primary">Evaluate Advisory Decision</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="text-xs text-text-secondary">
            Completed Experiment Run
            <select
              value={activeRunId}
              onChange={(e) => setRunId(e.target.value)}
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
            Decision Objective
            <select
              value={objectiveCode}
              onChange={(e) => setObjectiveCode(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
            >
              <option value="MINIMIZE_WAIT_P90">Minimize 90th percentile waiting time</option>
              <option value="MINIMIZE_WAIT_MEDIAN">Minimize median waiting time</option>
              <option value="MAXIMIZE_THROUGHPUT">Maximize throughput rate</option>
            </select>
          </label>
          <label className="text-xs text-text-secondary">
            Max Utilization Constraint (0.05–1.0)
            <input
              type="number"
              step="0.05"
              min="0.05"
              max="1"
              value={maxUtil}
              onChange={(e) => setMaxUtil(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-surface-elevated px-3 text-sm text-text-primary"
            />
          </label>
        </div>
        <button
          type="submit"
          disabled={evalMutation.isPending || !activeRunId}
          className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-50"
        >
          {evalMutation.isPending ? "Evaluating..." : "Generate Advisory Recommendation"}
        </button>
      </form>

      {recsQuery.isLoading ? (
        <SkeletonBlock className="h-56 w-full" />
      ) : !activeRec ? (
        <EmptyState
          title="No recommendations generated yet"
          description="Select a completed experiment run above to compute an evidence-based advisory recommendation."
        />
      ) : (
        <div className="space-y-5">
          <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                    Advisory Outcome
                  </span>
                  <CopyableId id={activeRec.id} label="Rec" />
                  <span className="text-xs text-text-muted">
                    {formatDateTime(activeRec.created_at)}
                  </span>
                </div>
                <h3 className="mt-1.5 text-lg font-semibold text-text-primary">
                  {formatOutcomeLabel(activeRec.decision_outcome)}
                </h3>
                <p className="mt-1 text-xs text-text-muted">
                  Objective: {formatObjectiveLabel(activeRec.objective_code)}
                </p>
              </div>
              <StatusIndicator
                label={formatOutcomeLabel(activeRec.decision_outcome)}
                tone={outcomeTone(activeRec.decision_outcome)}
              />
            </div>

            <p className="mt-4 rounded-lg border border-border bg-surface-elevated p-3.5 text-sm text-text-primary">
              {humanizeInterpretation(activeRec.explanation.advisory_interpretation)}
            </p>

            <div className="mt-5">
              <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-text-muted">
                Scenario Eligibility Checks
              </h4>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {activeRec.explanation.eligibility_requirements.map((el) => (
                  <div
                    key={el.scenario_id}
                    className="flex items-center justify-between rounded-lg border border-border bg-surface-elevated px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-medium text-text-primary">{el.scenario_name}</span>
                    <StatusIndicator
                      label={el.feasible ? "Feasible" : "Infeasible"}
                      tone={el.feasible ? "success" : "error"}
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {evidenceQuery.data && evidenceQuery.data.length > 0 ? (
            <section className="rounded-xl border border-border bg-surface p-5 shadow-sm">
              <h3 className="mb-3 text-sm font-semibold text-text-primary">
                Persisted Supporting Evidence ({evidenceQuery.data.length} records)
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-border uppercase text-text-muted">
                    <tr>
                      <th className="py-2 pr-4">Evidence Type</th>
                      <th className="py-2 pr-4">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {evidenceQuery.data.map((ev) => (
                      <tr key={ev.id}>
                        <td className="py-2 pr-4 font-medium text-text-primary">
                          {ev.evidence_type.replace(/_/g, " ")}
                        </td>
                        <td className="py-2 font-mono text-text-secondary">
                          {JSON.stringify(ev.evidence)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          <Accordion
            title="Decision Methodology & Analytical Limitations"
            subtitle="Advisory scope, 95% CI overlap rules, and non-operational boundaries"
            defaultOpen
          >
            <ul className="list-disc space-y-1.5 pl-5 text-xs text-text-secondary">
              {activeRec.limitations.map((lim) => (
                <li key={lim}>{lim}</li>
              ))}
            </ul>
          </Accordion>
        </div>
      )}
    </div>
  );
}
