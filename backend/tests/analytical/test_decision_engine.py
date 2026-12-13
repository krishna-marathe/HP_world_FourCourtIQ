"""Unit tests for Phase 05 comparison and all four decision outcome branches."""

import pytest
from app.analytics.decisions.comparison import compare_metric_values
from app.analytics.decisions.engine import (
    ScenarioMetricSnapshot,
    ScenarioSnapshot,
    evaluate_decision,
)
from app.core.constants import DecisionOutcome


def _make_scenario(
    sid: str,
    name: str,
    role: str,
    wait_p90: float,
    wait_low: float | None,
    wait_high: float | None,
    util: float = 0.5,
) -> ScenarioSnapshot:
    return ScenarioSnapshot(
        scenario_id=sid,
        scenario_name=name,
        role=role,
        metrics={
            "WAIT_P90": ScenarioMetricSnapshot(
                metric_result_id=f"mr-{sid}",
                metric_code="WAIT_P90",
                value=wait_p90,
                lower_bound=wait_low,
                upper_bound=wait_high,
                availability_status="AVAILABLE",
            ),
            "RESOURCE_UTILIZATION": ScenarioMetricSnapshot(
                metric_result_id=f"mr-util-{sid}",
                metric_code="RESOURCE_UTILIZATION",
                value=util,
                lower_bound=None,
                upper_bound=None,
                availability_status="AVAILABLE",
            ),
        },
    )


def test_comparison_handles_zero_reference_as_undefined() -> None:
    res = compare_metric_values(
        metric_code="WAIT_P90",
        unit="ABSTRACT_TIME",
        baseline_value=0.0,
        alternative_value=0.5,
        baseline_unit="ABSTRACT_TIME",
        alternative_unit="ABSTRACT_TIME",
        baseline_version="1.0.0",
        alternative_version="1.0.0",
    )
    assert res.absolute_difference == pytest.approx(0.5, abs=1e-8)
    assert res.relative_difference_percent is None
    assert res.availability_status == "UNDEFINED"


def test_decision_all_four_outcomes() -> None:
    base = _make_scenario("b", "Baseline", "BASELINE", 1.0, 0.9, 1.1, util=0.8)

    # 1. ALTERNATIVE_PREFERRED (non-overlapping 95% CI)
    alt_clear = _make_scenario("a1", "Alt Clear", "ALTERNATIVE", 0.4, 0.3, 0.5, util=0.5)
    r1 = evaluate_decision(
        scenarios=[base, alt_clear], objective_code="MINIMIZE_WAIT_P90", constraints={}
    )
    assert r1.decision_outcome == DecisionOutcome.ALTERNATIVE_PREFERRED
    assert r1.selected_scenario_id == "a1"
    assert len(r1.explanation) == 9

    # 2. BASELINE_PREFERRED (alternative is worse)
    alt_worse = _make_scenario("a2", "Alt Worse", "ALTERNATIVE", 1.5, 1.4, 1.6, util=0.9)
    r2 = evaluate_decision(
        scenarios=[base, alt_worse], objective_code="MINIMIZE_WAIT_P90", constraints={}
    )
    assert r2.decision_outcome == DecisionOutcome.BASELINE_PREFERRED
    assert r2.selected_scenario_id == "b"

    # 3. INCONCLUSIVE (point improvement but overlapping CIs)
    alt_overlap = _make_scenario("a3", "Alt Overlap", "ALTERNATIVE", 0.85, 0.75, 0.95, util=0.6)
    r3 = evaluate_decision(
        scenarios=[base, alt_overlap], objective_code="MINIMIZE_WAIT_P90", constraints={}
    )
    assert r3.decision_outcome == DecisionOutcome.INCONCLUSIVE
    assert r3.selected_scenario_id is None

    # 4. NO_FEASIBLE_SCENARIO (all violate max_utilization=0.3)
    r4 = evaluate_decision(
        scenarios=[base, alt_clear],
        objective_code="MINIMIZE_WAIT_P90",
        constraints={"max_utilization": 0.3},
    )
    assert r4.decision_outcome == DecisionOutcome.NO_FEASIBLE_SCENARIO
    assert r4.selected_scenario_id is None
