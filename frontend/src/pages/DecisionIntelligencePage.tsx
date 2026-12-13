import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FormEvent, useState } from "react";

import {
  createRecommendation,
  fetchRecommendations,
  RecommendationDetail,
} from "../api/contracts/decisions";
import { fetchExperiments } from "../api/contracts/experiments";
import { ApiClientError } from "../api/errors";
import { EmptyState } from "../components/feedback/EmptyState";
import { ErrorState } from "../components/feedback/ErrorState";
import { LoadingState } from "../components/feedback/LoadingState";
import { StatusIndicator } from "../components/feedback/StatusIndicator";
import { PageHeader } from "../components/layout/PageHeader";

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
  const activeRunId = runId || completedRuns[0]?.latest_run_id || "";

  const activeRec =
    recsQuery.data?.items.find((r) => r.id === selectedRecId) ?? recsQuery.data?.items[0] ?? null;

  const evalMutation = useMutation({
    mutationFn: createRecommendation,
    onSuccess: (res) => {
      setSelectedRecId(res.id);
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
      />

      {err ? (
        <ErrorState title="Evaluation failed" message={err.message} code={err.code} />
      ) : null}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-border bg-surface p-5"
      >
        <h2 className="text-base font-semibold text-text-primary">Evaluate Advisory Decision</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="text-xs text-text-secondary">
            Completed Experiment Run
            <select
              value={activeRunId}
              onChange={(e) => setRunId(e.target.value)}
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
            Decision Objective
            <select
              value={objectiveCode}
              onChange={(e) => setObjectiveCode(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
            >
              <option value="MINIMIZE_WAIT_P90">Minimize 90th Percentile Wait</option>
              <option value="MINIMIZE_WAIT_MEDIAN">Minimize Median Wait</option>
              <option value="MAXIMIZE_THROUGHPUT">Maximize Throughput</option>
            </select>
          </label>
          <label className="text-xs text-text-secondary">
            Max Utilization Constraint (0–1)
            <input
              type="number"
              step="0.05"
              min="0.05"
              max="1"
              value={maxUtil}
              onChange={(e) => setMaxUtil(e.target.value)}
              className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary"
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
        <LoadingState message="Loading recommendations..." />
      ) : !activeRec ? (
        <EmptyState
          title="No recommendations generated yet"
          description="Select a completed experiment run above to compute an evidence-based advisory recommendation."
        />
      ) : (
        <div className="space-y-4 rounded-xl border border-border bg-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-text-primary">
                Advisory Outcome: {activeRec.objective_code}
              </h3>
              <p className="mt-1 text-sm text-text-secondary">
                {activeRec.explanation.advisory_interpretation}
              </p>
            </div>
            <StatusIndicator
              label={activeRec.decision_outcome}
              tone={outcomeTone(activeRec.decision_outcome)}
            />
          </div>

          <div className="border-t border-border pt-4">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
              Scenario Eligibility
            </h4>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {activeRec.explanation.eligibility_requirements.map((el) => (
                <div
                  key={el.scenario_id}
                  className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-xs"
                >
                  <span>{el.scenario_name}</span>
                  <StatusIndicator
                    label={el.feasible ? "Feasible" : "Infeasible"}
                    tone={el.feasible ? "success" : "error"}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-4">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
              Analytical Limitations
            </h4>
            <ul className="list-disc space-y-1 pl-5 text-xs text-text-secondary">
              {activeRec.limitations.map((lim) => (
                <li key={lim}>{lim}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
