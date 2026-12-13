"""Forecasting service: validation, chronological evaluation, persistence, retrieval."""

import json
import math
import uuid
from datetime import UTC, datetime, timedelta
from typing import Any

from app.analytics.forecasting.engine import (
    DEFAULT_ROLLING_WINDOW,
    EVALUATION_HORIZON,
    MIN_HISTORY_OBSERVATIONS,
    run_forecast_pipeline,
)
from app.core.config import get_settings
from app.core.constants import METHODOLOGY_VERSIONS, ExecutionStatus, Frequency
from app.core.errors import AppError
from app.models.dataset import AggregateRecord, DatasetVersion
from app.models.forecast import Forecast, ForecastEvaluation, ForecastPoint
from app.schemas.common import PaginationMeta
from app.schemas.forecast import (
    ForecastCreateRequest,
    ForecastDetail,
    ForecastEvaluationItem,
    ForecastListData,
    ForecastPointItem,
    ForecastSummary,
)
from sqlalchemy import func, select
from sqlalchemy.orm import Session


def _utc_now() -> str:
    return datetime.now(UTC).isoformat()


def _parse_iso_utc(raw: str) -> datetime:
    text = raw.strip()
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    return datetime.fromisoformat(text).astimezone(UTC)


def get_forecast_methods() -> dict[str, Any]:
    """Return supported forecasting methods and configuration limits."""
    return {
        "methods": [
            {
                "method_code": "AUTO",
                "label": "Automatic Evidence-Based Selection",
                "description": "Evaluates NAIVE_LAST_VALUE and ROLLING_MEAN on rolling-origin MAE.",
            },
            {
                "method_code": "NAIVE_LAST_VALUE",
                "label": "Naive Last Value Baseline",
                "description": "Repeats the final observed demand value.",
            },
            {
                "method_code": "ROLLING_MEAN",
                "label": "Rolling Mean",
                "description": "Arithmetic mean of final k observations.",
                "default_window_size": DEFAULT_ROLLING_WINDOW,
            },
        ],
        "min_history_observations": MIN_HISTORY_OBSERVATIONS,
        "evaluation_horizon": EVALUATION_HORIZON,
        "max_forecast_periods": 30,
    }


def create_and_run_forecast(db: Session, req: ForecastCreateRequest) -> ForecastDetail:
    """Validate dataset suitability, run chronological forecast, and persist results."""
    ver = db.get(DatasetVersion, req.dataset_version_id)
    if ver is None:
        raise AppError(
            code="DATASET_VERSION_NOT_FOUND",
            message="Dataset version not found.",
            status_code=404,
        )

    records = (
        db.execute(
            select(AggregateRecord)
            .where(AggregateRecord.dataset_version_id == ver.id)
            .order_by(AggregateRecord.period_index.asc())
        )
        .scalars()
        .all()
    )
    if len(records) < MIN_HISTORY_OBSERVATIONS:
        raise AppError(
            code="INSUFFICIENT_HISTORY",
            message=(
                f"Minimum {MIN_HISTORY_OBSERVATIONS} observations required "
                f"(found {len(records)})."
            ),
            status_code=422,
        )

    if req.method_code not in ("AUTO", "NAIVE_LAST_VALUE", "ROLLING_MEAN"):
        raise AppError(
            code="UNSUPPORTED_METHOD",
            message=f"Unsupported forecast method '{req.method_code}'.",
            status_code=422,
        )

    window_size = int(req.configuration.get("window_size", DEFAULT_ROLLING_WINDOW))
    series = [float(r.demand_count) for r in records]
    try:
        output = run_forecast_pipeline(
            series,
            requested_method=req.method_code,
            forecast_period_count=req.forecast_period_count,
            window_size=window_size,
        )
    except ValueError as exc:
        raise AppError(code="VALIDATION_ERROR", message=str(exc), status_code=422) from exc

    now = _utc_now()
    settings = get_settings()
    fc_id = str(uuid.uuid4())
    assumptions = {
        "frequency": ver.frequency,
        "window_size": window_size,
        "evaluation_horizon": EVALUATION_HORIZON,
        "selection_outcome": output.selection_outcome,
        "limitations": output.limitations,
    }

    fc = Forecast(
        id=fc_id,
        dataset_version_id=ver.id,
        name=req.name.strip(),
        method_code=output.selected_method,
        methodology_version=METHODOLOGY_VERSIONS["forecasting"],
        configuration_json=json.dumps(
            {"requested_method": req.method_code, "window_size": window_size},
            separators=(",", ":"),
        ),
        forecast_period_count=req.forecast_period_count,
        status=ExecutionStatus.COMPLETED.value,
        created_at=now,
        completed_at=now,
        assumptions_json=json.dumps(assumptions, separators=(",", ":")),
        application_version=settings.app_version,
    )
    db.add(fc)
    db.flush()

    last_idx = records[-1].period_index
    last_dt = _parse_iso_utc(records[-1].period_start)
    delta = timedelta(days=1) if ver.frequency == Frequency.DAILY.value else timedelta(days=7)

    for step, pred_val in enumerate(output.future_predictions, start=1):
        fut_dt = last_dt + step * delta
        db.add(
            ForecastPoint(
                id=str(uuid.uuid4()),
                forecast_id=fc_id,
                period_index=last_idx + step,
                period_start=fut_dt.isoformat().replace("+00:00", "Z"),
                predicted_value=pred_val,
                lower_bound=None,
                upper_bound=None,
            )
        )

    eval_start = records[-EVALUATION_HORIZON].period_start
    eval_end = records[-1].period_start
    for ev in output.evaluations:
        db.add(
            ForecastEvaluation(
                id=str(uuid.uuid4()),
                forecast_id=fc_id,
                method_code=ev.method_code,
                evaluation_start=eval_start,
                evaluation_end=eval_end,
                evaluation_count=ev.evaluation_count,
                mae=round(ev.mae, 6),
                additional_metrics_json=json.dumps(
                    {"rmse": round(ev.rmse, 6)}, separators=(",", ":")
                ),
                evaluation_metadata_json=json.dumps(
                    {"window_size": window_size, "strategy": "ROLLING_ORIGIN_FINAL_5"},
                    separators=(",", ":"),
                ),
                is_selected=1 if ev.method_code == output.selected_method else 0,
                created_at=now,
            )
        )

    db.commit()
    return _to_forecast_detail(fc)


def _to_forecast_detail(fc: Forecast) -> ForecastDetail:
    assumptions = json.loads(fc.assumptions_json)
    return ForecastDetail(
        id=fc.id,
        dataset_version_id=fc.dataset_version_id,
        name=fc.name,
        selected_method=fc.method_code,
        methodology_version=fc.methodology_version,
        status=fc.status,
        forecast_period_count=fc.forecast_period_count,
        configuration=json.loads(fc.configuration_json),
        assumptions=assumptions,
        limitations=list(assumptions.get("limitations", [])),
        created_at=fc.created_at,
        completed_at=fc.completed_at,
    )


def list_forecasts(
    db: Session,
    *,
    page: int,
    page_size: int,
    dataset_version_id: str | None = None,
    status_filter: str | None = None,
) -> ForecastListData:
    stmt = select(Forecast)
    count_stmt = select(func.count()).select_from(Forecast)
    if dataset_version_id:
        stmt = stmt.where(Forecast.dataset_version_id == dataset_version_id)
        count_stmt = count_stmt.where(Forecast.dataset_version_id == dataset_version_id)
    if status_filter:
        stmt = stmt.where(Forecast.status == status_filter)
        count_stmt = count_stmt.where(Forecast.status == status_filter)

    total_items = int(db.execute(count_stmt).scalar_one())
    total_pages = math.ceil(total_items / page_size) if total_items > 0 else 0
    rows = (
        db.execute(
            stmt.order_by(Forecast.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        .scalars()
        .all()
    )
    return ForecastListData(
        items=[
            ForecastSummary(
                id=fc.id,
                dataset_version_id=fc.dataset_version_id,
                name=fc.name,
                selected_method=fc.method_code,
                status=fc.status,
                forecast_period_count=fc.forecast_period_count,
                created_at=fc.created_at,
            )
            for fc in rows
        ],
        pagination=PaginationMeta(
            page=page,
            page_size=page_size,
            total_items=total_items,
            total_pages=total_pages,
        ),
    )


def get_forecast_detail(db: Session, forecast_id: str) -> ForecastDetail:
    fc = db.get(Forecast, forecast_id)
    if fc is None:
        raise AppError(code="RECORD_NOT_FOUND", message="Forecast not found.", status_code=404)
    return _to_forecast_detail(fc)


def get_forecast_points(db: Session, forecast_id: str) -> list[ForecastPointItem]:
    fc = db.get(Forecast, forecast_id)
    if fc is None:
        raise AppError(code="RECORD_NOT_FOUND", message="Forecast not found.", status_code=404)
    return [
        ForecastPointItem(
            period_index=p.period_index,
            period_start=p.period_start,
            predicted_value=p.predicted_value,
            lower_bound=p.lower_bound,
            upper_bound=p.upper_bound,
        )
        for p in fc.points
    ]


def get_forecast_evaluation(db: Session, forecast_id: str) -> list[ForecastEvaluationItem]:
    fc = db.get(Forecast, forecast_id)
    if fc is None:
        raise AppError(code="RECORD_NOT_FOUND", message="Forecast not found.", status_code=404)
    items: list[ForecastEvaluationItem] = []
    for ev in fc.evaluations:
        extra = json.loads(ev.additional_metrics_json) if ev.additional_metrics_json else {}
        items.append(
            ForecastEvaluationItem(
                method_code=ev.method_code,
                evaluation_start=ev.evaluation_start,
                evaluation_end=ev.evaluation_end,
                evaluation_count=ev.evaluation_count,
                mae=ev.mae,
                rmse=float(extra.get("rmse", 0.0)),
                is_selected=bool(ev.is_selected),
            )
        )
    return items
