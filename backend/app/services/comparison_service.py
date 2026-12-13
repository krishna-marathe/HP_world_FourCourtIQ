"""Scenario comparison and assumptions service."""

import json
from typing import Any

from app.analytics.decisions.comparison import compare_metric_values
from app.core.constants import ExecutionStatus, ResultStatus, ScenarioRole
from app.core.errors import AppError
from app.models.experiment import Experiment, ExperimentRun, Scenario, ScenarioResult
from app.schemas.decision import (
    AlternativeComparisonItem,
    MetricDifferenceItem,
    RunComparisonData,
)
from sqlalchemy import select
from sqlalchemy.orm import Session


def get_run_comparison(db: Session, run_id: str) -> RunComparisonData:
    """Compare all alternative scenarios against baseline for a completed run."""
    run = db.get(ExperimentRun, run_id)
    if run is None:
        raise AppError(
            code="RECORD_NOT_FOUND", message="Experiment run not found.", status_code=404
        )
    if run.execution_status != ExecutionStatus.COMPLETED.value:
        raise AppError(
            code="EXPERIMENT_NOT_COMPLETED",
            message="Experiment run must be COMPLETED before comparison.",
            status_code=409,
        )

    scenario_results = (
        db.execute(
            select(ScenarioResult)
            .join(Scenario, ScenarioResult.scenario_id == Scenario.id)
            .where(ScenarioResult.experiment_run_id == run_id)
            .order_by(Scenario.display_order.asc())
        )
        .scalars()
        .all()
    )
    if any(sr.result_status != ResultStatus.COMPLETE.value for sr in scenario_results):
        raise AppError(
            code="INCOMPLETE_RESULT",
            message="All scenario results must be COMPLETE for comparison.",
            status_code=409,
        )

    baseline_sr = next(
        (sr for sr in scenario_results if sr.scenario.scenario_role == ScenarioRole.BASELINE.value),
        None,
    )
    alt_srs = [
        sr for sr in scenario_results if sr.scenario.scenario_role == ScenarioRole.ALTERNATIVE.value
    ]
    if baseline_sr is None or not alt_srs:
        raise AppError(
            code="INCOMPATIBLE_RECORD",
            message="Run must contain 1 baseline and >=1 alternative scenario result.",
            status_code=409,
        )

    base_metrics = {mr.metric_code: mr for mr in baseline_sr.metric_results}
    alt_items: list[AlternativeComparisonItem] = []

    for alt_sr in alt_srs:
        alt_metrics = {mr.metric_code: mr for mr in alt_sr.metric_results}
        diffs: list[MetricDifferenceItem] = []
        for code, b_mr in base_metrics.items():
            a_mr = alt_metrics.get(code)
            if a_mr is None:
                continue
            cmp_res = compare_metric_values(
                metric_code=code,
                unit=b_mr.unit,
                baseline_value=b_mr.value,
                alternative_value=a_mr.value,
                baseline_unit=b_mr.unit,
                alternative_unit=a_mr.unit,
                baseline_version=b_mr.metric_definition_version,
                alternative_version=a_mr.metric_definition_version,
            )
            diffs.append(
                MetricDifferenceItem(
                    metric_code=cmp_res.metric_code,
                    unit=cmp_res.unit,
                    baseline_value=cmp_res.baseline_value,
                    alternative_value=cmp_res.alternative_value,
                    absolute_difference=cmp_res.absolute_difference,
                    relative_difference_percent=cmp_res.relative_difference_percent,
                    availability_status=cmp_res.availability_status,
                )
            )
        alt_items.append(
            AlternativeComparisonItem(
                scenario_id=alt_sr.scenario_id,
                scenario_name=alt_sr.scenario.name,
                metrics=diffs,
            )
        )

    return RunComparisonData(
        experiment_id=run.experiment_id,
        run_id=run.id,
        baseline_scenario_id=baseline_sr.scenario_id,
        baseline_scenario_name=baseline_sr.scenario.name,
        alternatives=alt_items,
    )


def get_run_assumptions(db: Session, run_id: str) -> dict[str, Any]:
    """Return experiment assumptions, scenario configs, and reproducibility metadata."""
    run = db.get(ExperimentRun, run_id)
    if run is None:
        raise AppError(
            code="RECORD_NOT_FOUND", message="Experiment run not found.", status_code=404
        )
    exp = db.get(Experiment, run.experiment_id)
    assert exp is not None
    return {
        "experiment_id": exp.id,
        "run_id": run.id,
        "source_type": exp.source_type,
        "methodology_version": run.methodology_version,
        "assumptions": json.loads(exp.assumptions_json),
        "reproducibility": json.loads(run.reproducibility_json),
        "scenarios": [
            {
                "scenario_id": sc.id,
                "name": sc.name,
                "role": sc.scenario_role,
                "configuration": json.loads(sc.configuration_json),
            }
            for sc in exp.scenarios
        ],
    }
