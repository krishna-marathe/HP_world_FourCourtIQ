"""Advisory decision engine and 9-section structured explanation builder (ADR-004)."""

from dataclasses import dataclass
from typing import Any

from app.core.constants import DecisionOutcome, ScenarioRole

OBJECTIVES: dict[str, dict[str, str]] = {
    "MINIMIZE_WAIT_P90": {
        "label": "Minimize 90th Percentile Queue Wait Time",
        "metric_code": "WAIT_P90",
        "direction": "LOWER_IS_BETTER",
    },
    "MINIMIZE_WAIT_MEDIAN": {
        "label": "Minimize Median Queue Wait Time",
        "metric_code": "WAIT_MEDIAN",
        "direction": "LOWER_IS_BETTER",
    },
    "MAXIMIZE_THROUGHPUT": {
        "label": "Maximize Mean Throughput Rate",
        "metric_code": "THROUGHPUT",
        "direction": "HIGHER_IS_BETTER",
    },
}


@dataclass(frozen=True)
class ScenarioMetricSnapshot:
    """Metric snapshot for decision evaluation."""

    metric_result_id: str
    metric_code: str
    value: float | None
    lower_bound: float | None
    upper_bound: float | None
    availability_status: str


@dataclass(frozen=True)
class ScenarioSnapshot:
    """Scenario metrics for decision evaluation."""

    scenario_id: str
    scenario_name: str
    role: str
    metrics: dict[str, ScenarioMetricSnapshot]


@dataclass(frozen=True)
class DecisionEvaluationResult:
    """Complete output of advisory decision evaluation."""

    decision_outcome: DecisionOutcome
    selected_scenario_id: str | None
    explanation: dict[str, Any]
    limitations: list[str]
    evidence_records: list[dict[str, Any]]


def _check_constraints(
    scenario: ScenarioSnapshot,
    constraints: dict[str, float],
) -> tuple[bool, list[dict[str, Any]]]:
    checks: list[dict[str, Any]] = []
    feasible = True

    if "max_utilization" in constraints:
        limit = float(constraints["max_utilization"])
        m = scenario.metrics.get("RESOURCE_UTILIZATION")
        passed = m is not None and m.value is not None and m.value <= limit
        feasible = feasible and passed
        checks.append(
            {
                "constraint": "max_utilization",
                "limit": limit,
                "actual": m.value if m else None,
                "passed": passed,
            }
        )

    if "max_wait_p90" in constraints:
        limit = float(constraints["max_wait_p90"])
        m = scenario.metrics.get("WAIT_P90")
        passed = m is not None and m.value is not None and m.value <= limit
        feasible = feasible and passed
        checks.append(
            {
                "constraint": "max_wait_p90",
                "limit": limit,
                "actual": m.value if m else None,
                "passed": passed,
            }
        )

    if "min_completed_count" in constraints:
        limit = float(constraints["min_completed_count"])
        m = scenario.metrics.get("COMPLETED_COUNT")
        passed = m is not None and m.value is not None and m.value >= limit
        feasible = feasible and passed
        checks.append(
            {
                "constraint": "min_completed_count",
                "limit": limit,
                "actual": m.value if m else None,
                "passed": passed,
            }
        )

    return feasible, checks


def _intervals_overlap(
    a_low: float | None,
    a_high: float | None,
    b_low: float | None,
    b_high: float | None,
) -> bool | None:
    if a_low is None or a_high is None or b_low is None or b_high is None:
        return None
    return not (a_high < b_low or b_high < a_low)


def evaluate_decision(
    *,
    scenarios: list[ScenarioSnapshot],
    objective_code: str,
    constraints: dict[str, float],
) -> DecisionEvaluationResult:
    """Evaluate baseline and alternative scenarios against objective, constraints, and CIs."""
    if objective_code not in OBJECTIVES:
        raise ValueError(f"Unsupported objective_code '{objective_code}'.")

    obj = OBJECTIVES[objective_code]
    primary_metric = obj["metric_code"]
    lower_is_better = obj["direction"] == "LOWER_IS_BETTER"

    baseline = next((s for s in scenarios if s.role == ScenarioRole.BASELINE.value), None)
    alternatives = [s for s in scenarios if s.role == ScenarioRole.ALTERNATIVE.value]
    if baseline is None or not alternatives:
        raise ValueError("Decision evaluation requires 1 baseline and >=1 alternative.")

    eligibility_map: dict[str, tuple[bool, list[dict[str, Any]]]] = {}
    feasible_scenarios: list[ScenarioSnapshot] = []
    for sc in scenarios:
        ok_const, checks = _check_constraints(sc, constraints)
        pm = sc.metrics.get(primary_metric)
        has_primary = (
            pm is not None and pm.value is not None and pm.availability_status == "AVAILABLE"
        )
        is_feasible = ok_const and has_primary
        eligibility_map[sc.scenario_id] = (is_feasible, checks)
        if is_feasible:
            feasible_scenarios.append(sc)

    feasible_alts = [s for s in feasible_scenarios if s.role == ScenarioRole.ALTERNATIVE.value]
    baseline_feasible = eligibility_map[baseline.scenario_id][0]

    limitations = [
        "Advisory evaluation is derived from generic fictional service-queue simulations.",
        "Real-world HPCL operational deployment requires independent site-level validation.",
    ]

    selected_id: str | None = None
    if not feasible_scenarios:
        outcome = DecisionOutcome.NO_FEASIBLE_SCENARIO
        summary_text = "No scenario satisfied all configured eligibility constraints."
    else:

        def _score(s: ScenarioSnapshot) -> float:
            val = s.metrics[primary_metric].value
            assert val is not None
            return val if lower_is_better else -val

        best_alt = min(feasible_alts, key=_score) if feasible_alts else None
        if baseline_feasible and best_alt is None:
            outcome = DecisionOutcome.BASELINE_PREFERRED
            selected_id = baseline.scenario_id
            summary_text = (
                f"Baseline '{baseline.scenario_name}' is preferred because no alternative "
                "satisfied all eligibility constraints."
            )
        elif baseline_feasible and best_alt is not None:
            base_val = baseline.metrics[primary_metric].value
            alt_val = best_alt.metrics[primary_metric].value
            assert base_val is not None and alt_val is not None
            improves = (alt_val < base_val) if lower_is_better else (alt_val > base_val)
            if not improves:
                outcome = DecisionOutcome.BASELINE_PREFERRED
                selected_id = baseline.scenario_id
                summary_text = (
                    f"Baseline '{baseline.scenario_name}' remains preferred on "
                    f"{primary_metric} ({base_val:.4f} vs {alt_val:.4f})."
                )
            else:
                bm = baseline.metrics[primary_metric]
                am = best_alt.metrics[primary_metric]
                overlap = _intervals_overlap(
                    bm.lower_bound, bm.upper_bound, am.lower_bound, am.upper_bound
                )
                if overlap is False:
                    outcome = DecisionOutcome.ALTERNATIVE_PREFERRED
                    selected_id = best_alt.scenario_id
                    summary_text = (
                        f"Alternative '{best_alt.scenario_name}' is preferred on {primary_metric} "
                        f"({alt_val:.4f} vs baseline {base_val:.4f}) with non-overlapping 95% CIs."
                    )
                else:
                    outcome = DecisionOutcome.INCONCLUSIVE
                    selected_id = None
                    summary_text = (
                        f"Alternative '{best_alt.scenario_name}' improved point estimate on "
                        f"{primary_metric} ({alt_val:.4f} vs {base_val:.4f}), but 95% CIs "
                        "overlap or uncertainty bounds are unavailable."
                    )
        else:
            # Baseline is infeasible, at least one alternative is feasible
            assert best_alt is not None
            outcome = DecisionOutcome.INCONCLUSIVE
            selected_id = None
            summary_text = (
                f"Baseline '{baseline.scenario_name}' failed constraints while "
                f"'{best_alt.scenario_name}' passed; comparative baseline reference is unavailable."
            )

    explanation: dict[str, Any] = {
        "decision_outcome": outcome.value,
        "evaluated_objective": {"code": objective_code, **obj},
        "scenario_references": [
            {"scenario_id": s.scenario_id, "name": s.scenario_name, "role": s.role}
            for s in scenarios
        ],
        "eligibility_requirements": [
            {
                "scenario_id": s.scenario_id,
                "scenario_name": s.scenario_name,
                "feasible": eligibility_map[s.scenario_id][0],
                "checks": eligibility_map[s.scenario_id][1],
            }
            for s in scenarios
        ],
        "comparative_evidence": [
            {
                "scenario_id": s.scenario_id,
                "scenario_name": s.scenario_name,
                "primary_metric": primary_metric,
                "value": s.metrics[primary_metric].value if primary_metric in s.metrics else None,
            }
            for s in scenarios
        ],
        "uncertainty": [
            {
                "scenario_id": s.scenario_id,
                "lower_bound": (
                    s.metrics[primary_metric].lower_bound if primary_metric in s.metrics else None
                ),
                "upper_bound": (
                    s.metrics[primary_metric].upper_bound if primary_metric in s.metrics else None
                ),
            }
            for s in scenarios
        ],
        "assumptions": [
            "All scenarios evaluated under identical arrival and horizon assumptions.",
        ],
        "limitations": limitations,
        "advisory_interpretation": summary_text,
    }

    evidence_records: list[dict[str, Any]] = [
        {
            "evidence_type": "OBJECTIVE",
            "scenario_id": None,
            "metric_result_id": None,
            "payload": obj,
        },
        {
            "evidence_type": "LIMITATION",
            "scenario_id": None,
            "metric_result_id": None,
            "payload": {"limitations": limitations},
        },
    ]
    for s in scenarios:
        pm_snap = s.metrics.get(primary_metric)
        evidence_records.append(
            {
                "evidence_type": "ELIGIBILITY",
                "scenario_id": s.scenario_id,
                "metric_result_id": pm_snap.metric_result_id if pm_snap else None,
                "payload": {
                    "feasible": eligibility_map[s.scenario_id][0],
                    "checks": eligibility_map[s.scenario_id][1],
                },
            }
        )
        if pm_snap is not None:
            evidence_records.append(
                {
                    "evidence_type": "METRIC_COMPARISON",
                    "scenario_id": s.scenario_id,
                    "metric_result_id": pm_snap.metric_result_id,
                    "payload": {
                        "metric_code": primary_metric,
                        "value": pm_snap.value,
                        "lower_bound": pm_snap.lower_bound,
                        "upper_bound": pm_snap.upper_bound,
                    },
                }
            )

    return DecisionEvaluationResult(
        decision_outcome=outcome,
        selected_scenario_id=selected_id,
        explanation=explanation,
        limitations=limitations,
        evidence_records=evidence_records,
    )
