const METHOD_LABELS: Record<string, string> = {
  AUTO: "Automatic selection",
  NAIVE_LAST_VALUE: "Last-value baseline",
  ROLLING_MEAN: "Rolling average",
};

const METRIC_LABELS: Record<string, string> = {
  WAIT_MEDIAN: "Median waiting time",
  WAIT_P90: "90th percentile waiting time",
  COMPLETED_COUNT: "Completed entities",
  THROUGHPUT: "Throughput rate",
  RESOURCE_UTILIZATION: "Resource utilization",
  QUEUE_SUMMARY: "Mean queue length",
};

const UNIT_LABELS: Record<string, string> = {
  ABSTRACT_TIME: "abstract time units",
  COUNT: "entities",
  COUNT_PER_PERIOD: "entities / period",
  RATIO: "ratio (0–1)",
};

const OUTCOME_LABELS: Record<string, string> = {
  ALTERNATIVE_PREFERRED: "Alternative preferred",
  BASELINE_PREFERRED: "Baseline preferred",
  INCONCLUSIVE: "Evidence inconclusive",
  NO_FEASIBLE_SCENARIO: "No feasible scenario",
};

const OBJECTIVE_LABELS: Record<string, string> = {
  MINIMIZE_WAIT_P90: "Minimize 90th percentile waiting time",
  MINIMIZE_WAIT_MEDIAN: "Minimize median waiting time",
  MAXIMIZE_THROUGHPUT: "Maximize throughput rate",
};

const STATUS_LABELS: Record<string, string> = {
  CONFIGURED: "Configured",
  RUNNING: "Running",
  COMPLETED: "Completed",
  COMPLETE: "Complete",
  INCOMPLETE: "Incomplete",
  FAILED: "Failed",
  PASSED: "Passed",
  PASSED_WITH_WARNINGS: "Passed with warnings",
  AVAILABLE: "Available",
  UNAVAILABLE: "Unavailable",
  UNDEFINED: "Undefined",
  NOT_APPLICABLE: "Not applicable",
};

export function formatMethodLabel(code: string): string {
  return METHOD_LABELS[code] ?? code;
}

export function formatMetricLabel(code: string): string {
  return METRIC_LABELS[code] ?? code;
}

export function formatUnitLabel(unit: string): string {
  return UNIT_LABELS[unit] ?? unit;
}

export function formatOutcomeLabel(outcome: string): string {
  return OUTCOME_LABELS[outcome] ?? outcome;
}

export function formatObjectiveLabel(code: string): string {
  return OBJECTIVE_LABELS[code] ?? code;
}

export function formatStatusLabel(status: string): string {
  return STATUS_LABELS[status] ?? status;
}

export function formatFrequencyLabel(freq: string | null | undefined): string {
  if (freq === "DAILY") return "Daily";
  if (freq === "WEEKLY") return "Weekly";
  return freq ?? "—";
}

export function formatShortId(id: string): string {
  return id.slice(0, 8);
}

export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  try {
    const dt = new Date(iso);
    return dt.toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export function formatNumber(val: number | null | undefined, decimals = 4): string {
  if (val === null || val === undefined || Number.isNaN(val)) return "—";
  return val.toFixed(decimals);
}
