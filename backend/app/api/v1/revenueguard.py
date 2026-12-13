"""RevenueGuard illustrative financial calculation API (API-REV-001 through API-REV-004)."""

import json
import math
import uuid
from datetime import UTC, datetime
from typing import Any

from app.analytics.decisions.revenueguard import compute_illustrative_financial
from app.api.dependencies import build_meta, ok
from app.core.config import get_settings
from app.core.constants import METHODOLOGY_VERSIONS, ExecutionStatus, ScenarioRole
from app.core.errors import AppError
from app.db.session import get_db
from app.models.experiment import Experiment, ExperimentRun, ScenarioResult
from app.models.extensions import FinancialCalculation
from app.schemas.common import PaginationMeta, SuccessEnvelope
from app.services.idempotency_service import (
    check_idempotency,
    hash_request_payload,
    store_idempotency,
)
from fastapi import APIRouter, Depends, Header, Query, Request, status
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field
from sqlalchemy import func, select
from sqlalchemy.orm import Session

router = APIRouter(tags=["RevenueGuard"])


class FinancialCalculationRequest(BaseModel):
    """Request to compute an illustrative financial difference."""

    experiment_run_id: str
    comparison_scenario_id: str
    calculation_type: str = Field(default="ILLUSTRATIVE_REVENUE_DIFFERENCE")
    currency_code: str = Field(default="INR", min_length=3, max_length=3)
    economic_assumptions: dict[str, Any] = Field(default_factory=dict)


def _to_calc_dict(calc: FinancialCalculation) -> dict[str, Any]:
    explanation = json.loads(calc.explanation_json)
    return {
        "id": calc.id,
        "experiment_run_id": calc.experiment_run_id,
        "baseline_scenario_id": calc.baseline_scenario_id,
        "comparison_scenario_id": calc.comparison_scenario_id,
        "calculation_type": calc.calculation_type,
        "currency_code": calc.currency_code,
        "assumptions": json.loads(calc.assumptions_json),
        "result_amount_minor": calc.result_amount_minor,
        "result_amount_major": f"{calc.result_amount_minor / 100:.2f}",
        "methodology_version": calc.methodology_version,
        "source_classification": calc.source_classification,
        "explanation": explanation,
        "limitations": explanation.get("limitations", []),
        "created_at": calc.created_at,
    }


@router.get("/revenueguard/options")
def api_get_revenueguard_options(request: Request) -> SuccessEnvelope[object]:
    return ok(
        request,
        {
            "calculation_types": [
                "ILLUSTRATIVE_REVENUE_DIFFERENCE",
                "ILLUSTRATIVE_CONTRIBUTION_DIFFERENCE",
            ],
            "supported_currencies": ["INR"],
            "rounding_policy": "ROUND_HALF_UP_2DP",
            "required_assumptions": ["unit_value"],
            "note": "User-supplied economic assumptions required; no official HPCL defaults.",
        },
    )


@router.post("/revenueguard/calculations", status_code=status.HTTP_201_CREATED)
def api_create_financial_calculation(
    request: Request,
    body: FinancialCalculationRequest,
    idempotency_key: str | None = Header(default=None, alias="Idempotency-Key"),
    db: Session = Depends(get_db),  # noqa: B008
) -> JSONResponse:
    endpoint = "/api/v1/revenueguard/calculations"
    req_hash = hash_request_payload(body.model_dump())
    cached = check_idempotency(db, idempotency_key, endpoint, req_hash)
    if cached is not None:
        return JSONResponse(status_code=cached[0], content=cached[1])

    if body.calculation_type not in (
        "ILLUSTRATIVE_REVENUE_DIFFERENCE",
        "ILLUSTRATIVE_CONTRIBUTION_DIFFERENCE",
    ):
        raise AppError(
            code="VALIDATION_ERROR",
            message="Unsupported calculation_type.",
            status_code=422,
        )

    unit_val_raw = body.economic_assumptions.get("unit_value")
    if unit_val_raw is None or str(unit_val_raw).strip() == "":
        raise AppError(
            code="MISSING_FINANCIAL_ASSUMPTION",
            message="Explicit non-empty 'unit_value' assumption is required.",
            status_code=422,
        )

    run = db.get(ExperimentRun, body.experiment_run_id)
    if run is None:
        raise AppError(
            code="RECORD_NOT_FOUND", message="Experiment run not found.", status_code=404
        )
    if run.execution_status != ExecutionStatus.COMPLETED.value:
        raise AppError(
            code="EXPERIMENT_NOT_COMPLETED",
            message="Experiment run must be COMPLETED.",
            status_code=409,
        )

    exp = db.get(Experiment, run.experiment_id)
    assert exp is not None
    srs = (
        db.execute(select(ScenarioResult).where(ScenarioResult.experiment_run_id == run.id))
        .scalars()
        .all()
    )
    base_sr = next(
        (sr for sr in srs if sr.scenario.scenario_role == ScenarioRole.BASELINE.value), None
    )
    comp_sr = next((sr for sr in srs if sr.scenario_id == body.comparison_scenario_id), None)
    if base_sr is None or comp_sr is None:
        raise AppError(
            code="INCOMPATIBLE_RECORD",
            message="Baseline or comparison scenario result not found in run.",
            status_code=404,
        )

    base_completed = next(
        (m.value for m in base_sr.metric_results if m.metric_code == "COMPLETED_COUNT"), None
    )
    comp_completed = next(
        (m.value for m in comp_sr.metric_results if m.metric_code == "COMPLETED_COUNT"), None
    )
    if base_completed is None or comp_completed is None:
        raise AppError(
            code="INCOMPLETE_RESULT",
            message="COMPLETED_COUNT metric unavailable for financial comparison.",
            status_code=409,
        )

    qty_diff = comp_completed - base_completed
    try:
        fin = compute_illustrative_financial(
            quantity_difference=qty_diff,
            unit_value_str=str(unit_val_raw),
        )
    except ValueError as exc:
        raise AppError(code="VALIDATION_ERROR", message=str(exc), status_code=422) from exc

    now = datetime.now(UTC).isoformat()
    explanation = {
        "quantity_difference": str(fin.quantity_difference),
        "unit_value": str(fin.unit_value),
        "rounding_policy": fin.rounding_policy,
        "formula": "illustrative_amount = (comparison_completed - baseline_completed) * unit_value",
        "limitations": fin.limitations,
    }
    calc = FinancialCalculation(
        id=str(uuid.uuid4()),
        experiment_run_id=run.id,
        baseline_scenario_id=base_sr.scenario_id,
        comparison_scenario_id=comp_sr.scenario_id,
        calculation_type=body.calculation_type,
        currency_code=body.currency_code.upper(),
        assumptions_json=json.dumps(body.economic_assumptions, separators=(",", ":")),
        result_amount_minor=fin.amount_minor,
        methodology_version=METHODOLOGY_VERSIONS["revenueguard"],
        source_classification=exp.source_type,
        explanation_json=json.dumps(explanation, separators=(",", ":")),
        created_at=now,
    )
    db.add(calc)
    db.commit()

    envelope: SuccessEnvelope[dict[str, Any]] = SuccessEnvelope(
        success=True, data=_to_calc_dict(calc), meta=build_meta(request)
    )
    if idempotency_key:
        store_idempotency(
            db,
            idempotency_key,
            endpoint,
            req_hash,
            status.HTTP_201_CREATED,
            envelope.model_dump(),
        )
        db.commit()
    _ = get_settings()
    return JSONResponse(status_code=status.HTTP_201_CREATED, content=envelope.model_dump())


@router.get("/revenueguard/calculations")
def api_list_financial_calculations(
    request: Request,
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    experiment_run_id: str | None = Query(default=None),
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    stmt = select(FinancialCalculation)
    count_stmt = select(func.count()).select_from(FinancialCalculation)
    if experiment_run_id:
        stmt = stmt.where(FinancialCalculation.experiment_run_id == experiment_run_id)
        count_stmt = count_stmt.where(FinancialCalculation.experiment_run_id == experiment_run_id)

    total_items = int(db.execute(count_stmt).scalar_one())
    total_pages = math.ceil(total_items / page_size) if total_items > 0 else 0
    rows = (
        db.execute(
            stmt.order_by(FinancialCalculation.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        .scalars()
        .all()
    )
    return ok(
        request,
        {
            "items": [_to_calc_dict(r) for r in rows],
            "pagination": PaginationMeta(
                page=page,
                page_size=page_size,
                total_items=total_items,
                total_pages=total_pages,
            ).model_dump(),
        },
    )


@router.get("/revenueguard/calculations/{calculation_id}")
def api_get_financial_calculation(
    request: Request,
    calculation_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    calc = db.get(FinancialCalculation, calculation_id)
    if calc is None:
        raise AppError(
            code="RECORD_NOT_FOUND", message="Financial calculation not found.", status_code=404
        )
    return ok(request, _to_calc_dict(calc))
