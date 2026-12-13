"""Decision Intelligence service: advisory evaluation, persistence, and evidence retrieval."""

import json
import math
import uuid
from datetime import UTC, datetime
from typing import Any

from app.analytics.decisions.engine import (
    OBJECTIVES,
    ScenarioMetricSnapshot,
    ScenarioSnapshot,
    evaluate_decision,
)
from app.core.config import get_settings
from app.core.constants import METHODOLOGY_VERSIONS, ExecutionStatus, ResultStatus
from app.core.errors import AppError
from app.models.decision import Recommendation, RecommendationEvidence
from app.models.experiment import ExperimentRun, Scenario, ScenarioResult
from app.schemas.common import PaginationMeta
from app.schemas.decision import (
    RecommendationCreateRequest,
    RecommendationDetail,
    RecommendationEvidenceItem,
    RecommendationListData,
)
from sqlalchemy import func, select
from sqlalchemy.orm import Session


def _utc_now() -> str:
    return datetime.now(UTC).isoformat()


def get_decision_options() -> dict[str, Any]:
    """Return supported decision objectives and generic constraint schemas."""
    return {
        "objectives": [{"code": code, **meta} for code, meta in OBJECTIVES.items()],
        "constraints": [
            {
                "key": "max_utilization",
                "label": "Maximum Resource Utilization",
                "type": "number",
                "min": 0.01,
                "max": 1.0,
            },
            {
                "key": "max_wait_p90",
                "label": "Maximum 90th Percentile Wait Time",
                "type": "number",
                "min": 0.001,
            },
            {
                "key": "min_completed_count",
                "label": "Minimum Completed Entities",
                "type": "number",
                "min": 0.0,
            },
        ],
    }


def create_recommendation(db: Session, req: RecommendationCreateRequest) -> RecommendationDetail:
    """Evaluate completed experiment run and persist advisory recommendation + evidence."""
    if req.objective_code not in OBJECTIVES:
        raise AppError(
            code="INVALID_OBJECTIVE",
            message=f"Unsupported objective_code '{req.objective_code}'.",
            status_code=422,
        )

    valid_constraints = {"max_utilization", "max_wait_p90", "min_completed_count"}
    for key, val in req.constraints.items():
        if key not in valid_constraints:
            raise AppError(
                code="INVALID_CONSTRAINT",
                message=f"Unsupported constraint '{key}'.",
                status_code=422,
            )
        if key == "max_utilization" and not (0.0 < val <= 1.0):
            raise AppError(
                code="INVALID_CONSTRAINT",
                message="max_utilization must be in (0, 1.0].",
                status_code=422,
            )
        if key == "max_wait_p90" and val <= 0.0:
            raise AppError(
                code="INVALID_CONSTRAINT",
                message="max_wait_p90 must be > 0.",
                status_code=422,
            )
        if key == "min_completed_count" and val < 0.0:
            raise AppError(
                code="INVALID_CONSTRAINT",
                message="min_completed_count must be >= 0.",
                status_code=422,
            )

    run = db.get(ExperimentRun, req.experiment_run_id)
    if run is None:
        raise AppError(
            code="RECORD_NOT_FOUND", message="Experiment run not found.", status_code=404
        )
    if run.execution_status != ExecutionStatus.COMPLETED.value:
        raise AppError(
            code="EXPERIMENT_NOT_COMPLETED",
            message="Experiment run must be COMPLETED before decision evaluation.",
            status_code=409,
        )

    srs = (
        db.execute(
            select(ScenarioResult)
            .join(Scenario, ScenarioResult.scenario_id == Scenario.id)
            .where(ScenarioResult.experiment_run_id == run.id)
            .order_by(Scenario.display_order.asc())
        )
        .scalars()
        .all()
    )
    if any(sr.result_status != ResultStatus.COMPLETE.value for sr in srs):
        raise AppError(
            code="INCOMPLETE_RESULT",
            message="All scenario results must be COMPLETE before decision evaluation.",
            status_code=409,
        )

    snapshots: list[ScenarioSnapshot] = []
    for sr in srs:
        metrics_map = {
            mr.metric_code: ScenarioMetricSnapshot(
                metric_result_id=mr.id,
                metric_code=mr.metric_code,
                value=mr.value,
                lower_bound=mr.lower_bound,
                upper_bound=mr.upper_bound,
                availability_status=mr.availability_status,
            )
            for mr in sr.metric_results
        }
        snapshots.append(
            ScenarioSnapshot(
                scenario_id=sr.scenario_id,
                scenario_name=sr.scenario.name,
                role=sr.scenario.scenario_role,
                metrics=metrics_map,
            )
        )

    result = evaluate_decision(
        scenarios=snapshots,
        objective_code=req.objective_code,
        constraints=req.constraints,
    )

    now = _utc_now()
    rec_id = str(uuid.uuid4())
    settings = get_settings()
    rec = Recommendation(
        id=rec_id,
        experiment_id=run.experiment_id,
        experiment_run_id=run.id,
        selected_scenario_id=result.selected_scenario_id,
        decision_outcome=result.decision_outcome.value,
        objective_code=req.objective_code,
        constraints_json=json.dumps(req.constraints, separators=(",", ":")),
        methodology_version=METHODOLOGY_VERSIONS["decision"],
        explanation_json=json.dumps(result.explanation, separators=(",", ":")),
        limitations_json=json.dumps(result.limitations, separators=(",", ":")),
        created_at=now,
        application_version=settings.app_version,
    )
    db.add(rec)
    db.flush()

    for order_idx, ev in enumerate(result.evidence_records):
        db.add(
            RecommendationEvidence(
                id=str(uuid.uuid4()),
                recommendation_id=rec_id,
                scenario_id=ev["scenario_id"],
                metric_result_id=ev["metric_result_id"],
                evidence_type=ev["evidence_type"],
                evidence_json=json.dumps(ev["payload"], separators=(",", ":")),
                display_order=order_idx,
                created_at=now,
            )
        )
    db.commit()
    return _to_detail(rec)


def _to_detail(rec: Recommendation) -> RecommendationDetail:
    return RecommendationDetail(
        id=rec.id,
        experiment_id=rec.experiment_id,
        experiment_run_id=rec.experiment_run_id,
        decision_outcome=rec.decision_outcome,
        selected_scenario_id=rec.selected_scenario_id,
        objective_code=rec.objective_code,
        constraints=json.loads(rec.constraints_json),
        methodology_version=rec.methodology_version,
        explanation=json.loads(rec.explanation_json),
        limitations=json.loads(rec.limitations_json),
        created_at=rec.created_at,
    )


def list_recommendations(
    db: Session,
    *,
    page: int,
    page_size: int,
    experiment_run_id: str | None = None,
    decision_outcome: str | None = None,
) -> RecommendationListData:
    stmt = select(Recommendation)
    count_stmt = select(func.count()).select_from(Recommendation)
    if experiment_run_id:
        stmt = stmt.where(Recommendation.experiment_run_id == experiment_run_id)
        count_stmt = count_stmt.where(Recommendation.experiment_run_id == experiment_run_id)
    if decision_outcome:
        stmt = stmt.where(Recommendation.decision_outcome == decision_outcome)
        count_stmt = count_stmt.where(Recommendation.decision_outcome == decision_outcome)

    total_items = int(db.execute(count_stmt).scalar_one())
    total_pages = math.ceil(total_items / page_size) if total_items > 0 else 0
    rows = (
        db.execute(
            stmt.order_by(Recommendation.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        .scalars()
        .all()
    )
    return RecommendationListData(
        items=[_to_detail(r) for r in rows],
        pagination=PaginationMeta(
            page=page,
            page_size=page_size,
            total_items=total_items,
            total_pages=total_pages,
        ),
    )


def get_recommendation_detail(db: Session, recommendation_id: str) -> RecommendationDetail:
    rec = db.get(Recommendation, recommendation_id)
    if rec is None:
        raise AppError(
            code="RECORD_NOT_FOUND", message="Recommendation not found.", status_code=404
        )
    return _to_detail(rec)


def get_recommendation_evidence(
    db: Session, recommendation_id: str
) -> list[RecommendationEvidenceItem]:
    rec = db.get(Recommendation, recommendation_id)
    if rec is None:
        raise AppError(
            code="RECORD_NOT_FOUND", message="Recommendation not found.", status_code=404
        )
    return [
        RecommendationEvidenceItem(
            id=ev.id,
            evidence_type=ev.evidence_type,
            scenario_id=ev.scenario_id,
            metric_result_id=ev.metric_result_id,
            evidence=json.loads(ev.evidence_json),
            display_order=ev.display_order,
        )
        for ev in rec.evidence_items
    ]
