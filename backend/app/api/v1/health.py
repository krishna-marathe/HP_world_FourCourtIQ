"""Platform health, application info, and workspace summary endpoints."""

from app.api.dependencies import build_meta, ok
from app.core.config import get_settings
from app.core.constants import (
    ENABLED_MODULES,
    METHODOLOGY_VERSIONS,
    SUPPORTED_SCHEMA_VERSIONS,
)
from app.db.initialization import check_database_health
from app.db.session import get_db
from app.models.dataset import Dataset, DatasetVersion
from app.models.decision import Recommendation
from app.models.experiment import Experiment
from app.models.forecast import Forecast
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

    selected_dataset = None
    if dataset_version_id:
        ver = db.get(DatasetVersion, dataset_version_id)
        if ver is not None:
            selected_dataset = {
                "dataset_id": ver.dataset_id,
                "dataset_version_id": ver.id,
                "frequency": ver.frequency,
                "record_count": ver.record_count,
                "source_type": ver.source_type,
            }
    summary = WorkspaceSummaryData(
        dataset_count=dataset_count,
        selected_dataset=selected_dataset,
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
