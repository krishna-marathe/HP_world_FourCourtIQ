"""Scenario Comparison API endpoints (API-CMP-001, API-CMP-002)."""

from app.api.dependencies import ok
from app.db.session import get_db
from app.schemas.common import SuccessEnvelope
from app.schemas.decision import RunComparisonData
from app.services.comparison_service import get_run_assumptions, get_run_comparison
from fastapi import APIRouter, Depends, Request
from sqlalchemy.orm import Session

router = APIRouter(tags=["Scenario Comparison"])


@router.get(
    "/experiment-runs/{run_id}/comparison",
    response_model=SuccessEnvelope[RunComparisonData],
)
def api_get_run_comparison(
    request: Request,
    run_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_run_comparison(db, run_id))


@router.get("/experiment-runs/{run_id}/assumptions")
def api_get_run_assumptions(
    request: Request,
    run_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_run_assumptions(db, run_id))
