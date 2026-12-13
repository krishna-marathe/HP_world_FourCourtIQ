"""Demand Intelligence API endpoints (API-FCT-001 through API-FCT-006)."""

from app.api.dependencies import build_meta, ok
from app.db.session import get_db
from app.schemas.common import SuccessEnvelope
from app.schemas.forecast import (
    ForecastCreateRequest,
    ForecastDetail,
    ForecastEvaluationItem,
    ForecastListData,
    ForecastPointItem,
)
from app.services.forecast_service import (
    create_and_run_forecast,
    get_forecast_detail,
    get_forecast_evaluation,
    get_forecast_methods,
    get_forecast_points,
    list_forecasts,
)
from app.services.idempotency_service import (
    check_idempotency,
    hash_request_payload,
    store_idempotency,
)
from fastapi import APIRouter, Depends, Header, Query, Request, status
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session

router = APIRouter(tags=["Demand Intelligence"])


@router.get("/forecast-methods")
def api_get_forecast_methods(request: Request) -> SuccessEnvelope[object]:
    return ok(request, get_forecast_methods())


@router.post(
    "/forecasts",
    response_model=SuccessEnvelope[ForecastDetail],
    status_code=status.HTTP_201_CREATED,
)
def api_create_forecast(
    request: Request,
    body: ForecastCreateRequest,
    idempotency_key: str | None = Header(default=None, alias="Idempotency-Key"),
    db: Session = Depends(get_db),  # noqa: B008
) -> JSONResponse:
    endpoint = "/api/v1/forecasts"
    req_hash = hash_request_payload(body.model_dump())
    cached = check_idempotency(db, idempotency_key, endpoint, req_hash)
    if cached is not None:
        return JSONResponse(status_code=cached[0], content=cached[1])

    detail = create_and_run_forecast(db, body)
    envelope: SuccessEnvelope[ForecastDetail] = SuccessEnvelope(
        success=True, data=detail, meta=build_meta(request)
    )
    if idempotency_key:
        store_idempotency(
            db, idempotency_key, endpoint, req_hash, status.HTTP_201_CREATED, envelope.model_dump()
        )
        db.commit()
    return JSONResponse(status_code=status.HTTP_201_CREATED, content=envelope.model_dump())


@router.get("/forecasts", response_model=SuccessEnvelope[ForecastListData])
def api_list_forecasts(
    request: Request,
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    dataset_version_id: str | None = Query(default=None),
    status_filter: str | None = Query(default=None, alias="status"),
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(
        request,
        list_forecasts(
            db,
            page=page,
            page_size=page_size,
            dataset_version_id=dataset_version_id,
            status_filter=status_filter,
        ),
    )


@router.get("/forecasts/{forecast_id}", response_model=SuccessEnvelope[ForecastDetail])
def api_get_forecast(
    request: Request,
    forecast_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_forecast_detail(db, forecast_id))


@router.get(
    "/forecasts/{forecast_id}/points",
    response_model=SuccessEnvelope[list[ForecastPointItem]],
)
def api_get_forecast_points(
    request: Request,
    forecast_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_forecast_points(db, forecast_id))


@router.get(
    "/forecasts/{forecast_id}/evaluation",
    response_model=SuccessEnvelope[list[ForecastEvaluationItem]],
)
def api_get_forecast_evaluation(
    request: Request,
    forecast_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_forecast_evaluation(db, forecast_id))
