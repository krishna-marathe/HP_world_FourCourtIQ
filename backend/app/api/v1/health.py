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
from app.schemas.common import SuccessEnvelope
from app.schemas.platform import ApplicationInfoData, HealthData, WorkspaceSummaryData
from fastapi import APIRouter, Depends, Query, Request, status
from fastapi.responses import JSONResponse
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
) -> SuccessEnvelope[object]:
    """Return workspace summary (zero-state in Phase 01 until Phase 02-05 tables)."""
    _ = dataset_version_id
    summary = WorkspaceSummaryData(
        dataset_count=0,
        selected_dataset=None,
        recent_forecasts=[],
        recent_experiments=[],
        available_recommendations=0,
    )
    return ok(request, summary)
