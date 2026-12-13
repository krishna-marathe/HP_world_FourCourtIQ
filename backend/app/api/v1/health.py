"""Platform health, application info, and workspace summary endpoints."""

import json
import math

from app.api.dependencies import build_meta, ok
from app.core.config import get_settings
from app.core.constants import (
    ENABLED_MODULES,
    METHODOLOGY_VERSIONS,
    SUPPORTED_SCHEMA_VERSIONS,
)
from app.db.initialization import check_database_health
from app.db.session import get_db
from app.models.dataset import AggregateRecord, Dataset, DatasetVersion
from app.models.decision import Recommendation, RecommendationEvidence
from app.models.experiment import Experiment
from app.models.forecast import Forecast, ForecastEvaluation
from app.schemas.common import SuccessEnvelope
from app.schemas.platform import ApplicationInfoData, HealthData, WorkspaceSummaryData
from fastapi import APIRouter, Depends, Query, Request, status
from fastapi.responses import JSONResponse
from sqlalchemy import func, select
from sqlalchemy.orm import Session

router = APIRouter(tags=["Platform"])


@router.get("/health", response_model=SuccessEnvelope[HealthData])
def get_health(
    request: Request,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[HealthData] | JSONResponse:
    """Return service and SQLite database health status."""
    settings = get_settings()
    db_ok, fk_state = check_database_health(db)
    fk_enabled = fk_state == 1
    if not db_ok:
        payload: SuccessEnvelope[HealthData] = SuccessEnvelope(
            success=True,
            data=HealthData(
                status="UNAVAILABLE",
                database="UNAVAILABLE",
                foreign_keys_enabled=False,
                application_version=settings.app_version,
            ),
            meta=build_meta(request),
        )
        return JSONResponse(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            content=payload.model_dump(),
        )

    health_status = "HEALTHY" if fk_enabled else "DEGRADED"
    return SuccessEnvelope(
        success=True,
        data=HealthData(
            status=health_status,
            database="AVAILABLE",
            foreign_keys_enabled=fk_enabled,
            application_version=settings.app_version,
        ),
        meta=build_meta(request),
    )


@router.get("/application/info", response_model=SuccessEnvelope[ApplicationInfoData])
def get_application_info(request: Request) -> SuccessEnvelope[object]:
    """Return application metadata, enabled modules, and methodology versions."""
    settings = get_settings()
    info = ApplicationInfoData(
        application_name=settings.app_name,
        application_version=settings.app_version,
        api_version=settings.api_version,
        enabled_modules=list(ENABLED_MODULES),
        supported_schema_versions=list(SUPPORTED_SCHEMA_VERSIONS),
        methodology_versions=dict(METHODOLOGY_VERSIONS),
    )
    return ok(request, info)


@router.get("/workspace/summary", response_model=SuccessEnvelope[WorkspaceSummaryData])
def get_workspace_summary(
    request: Request,
    dataset_version_id: str | None = Query(default=None),
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    """Return live workspace summary from persisted tables."""
    dataset_count = int(db.execute(select(func.count()).select_from(Dataset)).scalar_one())
    rec_count = int(db.execute(select(func.count()).select_from(Recommendation)).scalar_one())
    recent_fc = (
        db.execute(select(Forecast).order_by(Forecast.created_at.desc()).limit(5)).scalars().all()
    )
    recent_exp = (
        db.execute(select(Experiment).order_by(Experiment.created_at.desc()).limit(5))
        .scalars()
        .all()
    )

    ver: DatasetVersion | None = None
    if dataset_version_id:
        ver = db.get(DatasetVersion, dataset_version_id)
    if ver is None:
        ver = (
            db.execute(select(DatasetVersion).order_by(DatasetVersion.created_at.desc()).limit(1))
            .scalars()
            .first()
        )

    selected_dataset = None
    historical_series = None
    if ver is not None:
        ds = db.get(Dataset, ver.dataset_id)
        selected_dataset = {
            "dataset_id": ver.dataset_id,
            "dataset_version_id": ver.id,
            "dataset_name": ds.name if ds is not None else "Dataset",
            "frequency": ver.frequency,
            "record_count": ver.record_count,
            "source_type": ver.source_type,
            "coverage_start": ver.coverage_start,
            "coverage_end": ver.coverage_end,
            "content_hash": ver.content_hash,
        }
        agg_rows = (
            db.execute(
                select(AggregateRecord)
                .where(AggregateRecord.dataset_version_id == ver.id)
                .order_by(AggregateRecord.period_index.asc())
            )
            .scalars()
            .all()
        )
        total_records = len(agg_rows)
        max_points = 240
        if total_records <= max_points:
            points = [
                {"period_start": r.period_start, "demand_count": r.demand_count} for r in agg_rows
            ]
            series_mode = "EXACT"
        else:
            bucket_size = math.ceil(total_records / max_points)
            points = []
            for start in range(0, total_records, bucket_size):
                chunk = agg_rows[start : start + bucket_size]
                mean_val = round(sum(c.demand_count for c in chunk) / len(chunk), 2)
                points.append({"period_start": chunk[0].period_start, "demand_count": mean_val})
            series_mode = "BUCKET_MEAN"
        historical_series = {
            "series_mode": series_mode,
            "total_records": total_records,
            "returned_points": len(points),
            "points": points,
        }

    latest_fc_row: Forecast | None = None
    compatible_with_selected = False
    if ver is not None:
        latest_fc_row = (
            db.execute(
                select(Forecast)
                .where(Forecast.dataset_version_id == ver.id)
                .order_by(Forecast.created_at.desc())
                .limit(1)
            )
            .scalars()
            .first()
        )
        compatible_with_selected = latest_fc_row is not None
    if latest_fc_row is None and recent_fc:
        latest_fc_row = recent_fc[0]

    latest_forecast = None
    if latest_fc_row is not None:
        eval_rows = (
            db.execute(
                select(ForecastEvaluation)
                .where(ForecastEvaluation.forecast_id == latest_fc_row.id)
                .order_by(ForecastEvaluation.is_selected.desc(), ForecastEvaluation.mae.asc())
            )
            .scalars()
            .all()
        )
        evaluations = []
        for ev in eval_rows:
            rmse_val: float | None = None
            if ev.additional_metrics_json:
                try:
                    extra = json.loads(ev.additional_metrics_json)
                    if isinstance(extra, dict) and extra.get("rmse") is not None:
                        rmse_val = float(extra["rmse"])
                except (ValueError, TypeError):
                    rmse_val = None
            evaluations.append(
                {
                    "method_code": ev.method_code,
                    "mae": ev.mae,
                    "rmse": rmse_val,
                    "evaluation_count": ev.evaluation_count,
                    "is_selected": bool(ev.is_selected),
                }
            )
        latest_forecast = {
            "id": latest_fc_row.id,
            "name": latest_fc_row.name,
            "dataset_version_id": latest_fc_row.dataset_version_id,
            "compatible_with_selected": compatible_with_selected,
            "selected_method": latest_fc_row.method_code,
            "status": latest_fc_row.status,
            "forecast_period_count": latest_fc_row.forecast_period_count,
            "created_at": latest_fc_row.created_at,
            "evaluations": evaluations,
        }

    latest_rec_row = (
        db.execute(select(Recommendation).order_by(Recommendation.created_at.desc()).limit(1))
        .scalars()
        .first()
    )
    latest_recommendation = None
    if latest_rec_row is not None:
        ev_items = (
            db.execute(
                select(RecommendationEvidence)
                .where(RecommendationEvidence.recommendation_id == latest_rec_row.id)
                .order_by(RecommendationEvidence.display_order.asc())
                .limit(5)
            )
            .scalars()
            .all()
        )
        summary_text: str | None = None
        try:
            exp_obj = json.loads(latest_rec_row.explanation_json)
            if isinstance(exp_obj, dict) and exp_obj.get("summary"):
                summary_text = str(exp_obj["summary"])
        except (ValueError, TypeError):
            summary_text = None
        limitations: list[str] = []
        try:
            lim_obj = json.loads(latest_rec_row.limitations_json)
            if isinstance(lim_obj, list):
                limitations = [str(item) for item in lim_obj[:3]]
        except (ValueError, TypeError):
            limitations = []
        parsed_evidence: list[dict[str, str]] = []
        for item in ev_items:
            interp = ""
            try:
                ev_obj = json.loads(item.evidence_json)
                if isinstance(ev_obj, dict):
                    if item.evidence_type == "OBJECTIVE" and "label" in ev_obj:
                        direction = (
                            "Lower is better"
                            if ev_obj.get("direction") == "LOWER_IS_BETTER"
                            else "Higher is better"
                        )
                        interp = f"{ev_obj['label']} ({direction})"
                    elif item.evidence_type == "LIMITATION" and isinstance(
                        ev_obj.get("limitations"), list
                    ):
                        interp = " ".join(str(x) for x in ev_obj["limitations"])
                    elif item.evidence_type == "ELIGIBILITY" and "feasible" in ev_obj:
                        status_txt = "Feasible" if ev_obj["feasible"] else "Infeasible"
                        checks = ev_obj.get("checks", [])
                        if isinstance(checks, list) and checks:
                            c0 = checks[0]
                            interp = (
                                f"{status_txt} — {c0.get('constraint', 'constraint')}: "
                                f"{c0.get('actual')} (limit {c0.get('limit')})"
                            )
                        else:
                            interp = status_txt
                    elif item.evidence_type == "METRIC_COMPARISON" and "metric_code" in ev_obj:
                        val = ev_obj.get("value")
                        lo = ev_obj.get("lower_bound")
                        hi = ev_obj.get("upper_bound")
                        val_str = f"{float(val):.4f}" if isinstance(val, int | float) else str(val)
                        ci_str = (
                            f" (95% CI: {float(lo):.4f} to {float(hi):.4f})"
                            if isinstance(lo, int | float) and isinstance(hi, int | float)
                            else ""
                        )
                        interp = f"{ev_obj['metric_code']}: {val_str}{ci_str}"
                    else:
                        interp = str(
                            ev_obj.get("interpretation")
                            or ev_obj.get("summary")
                            or ev_obj.get("reason")
                            or item.evidence_json
                        )
                else:
                    interp = item.evidence_json
            except (ValueError, TypeError):
                interp = item.evidence_json
            parsed_evidence.append(
                {
                    "evidence_type": item.evidence_type,
                    "interpretation": interp,
                }
            )
        latest_recommendation = {
            "id": latest_rec_row.id,
            "experiment_id": latest_rec_row.experiment_id,
            "experiment_run_id": latest_rec_row.experiment_run_id,
            "decision_outcome": latest_rec_row.decision_outcome,
            "objective_code": latest_rec_row.objective_code,
            "created_at": latest_rec_row.created_at,
            "summary_text": summary_text,
            "limitations": limitations,
            "evidence": parsed_evidence,
        }

    summary = WorkspaceSummaryData(
        dataset_count=dataset_count,
        selected_dataset=selected_dataset,
        historical_series=historical_series,
        latest_forecast=latest_forecast,
        latest_recommendation=latest_recommendation,
        recent_forecasts=[
            {
                "id": f.id,
                "name": f.name,
                "selected_method": f.method_code,
                "status": f.status,
                "created_at": f.created_at,
            }
            for f in recent_fc
        ],
        recent_experiments=[
            {
                "id": e.id,
                "name": e.name,
                "status": e.status,
                "source_type": e.source_type,
                "created_at": e.created_at,
            }
            for e in recent_exp
        ],
        available_recommendations=rec_count,
    )
    return ok(request, summary)
