"""Decision Intelligence API endpoints (API-DEC-001 through API-DEC-005)."""

from app.api.dependencies import build_meta, ok
from app.db.session import get_db
from app.schemas.common import SuccessEnvelope
from app.schemas.decision import (
    RecommendationCreateRequest,
    RecommendationDetail,
    RecommendationEvidenceItem,
    RecommendationListData,
)
from app.services.idempotency_service import (
    check_idempotency,
    hash_request_payload,
    store_idempotency,
)
from app.services.recommendation_service import (
    create_recommendation,
    get_decision_options,
    get_recommendation_detail,
    get_recommendation_evidence,
    list_recommendations,
)
from fastapi import APIRouter, Depends, Header, Query, Request, status
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session

router = APIRouter(tags=["Decision Intelligence"])


@router.get("/decision-options")
def api_get_decision_options(request: Request) -> SuccessEnvelope[object]:
    return ok(request, get_decision_options())


@router.post(
    "/recommendations",
    response_model=SuccessEnvelope[RecommendationDetail],
    status_code=status.HTTP_201_CREATED,
)
def api_create_recommendation(
    request: Request,
    body: RecommendationCreateRequest,
    idempotency_key: str | None = Header(default=None, alias="Idempotency-Key"),
    db: Session = Depends(get_db),  # noqa: B008
) -> JSONResponse:
    endpoint = "/api/v1/recommendations"
    req_hash = hash_request_payload(body.model_dump())
    cached = check_idempotency(db, idempotency_key, endpoint, req_hash)
    if cached is not None:
        return JSONResponse(status_code=cached[0], content=cached[1])

    detail = create_recommendation(db, body)
    envelope: SuccessEnvelope[RecommendationDetail] = SuccessEnvelope(
        success=True, data=detail, meta=build_meta(request)
    )
    if idempotency_key:
        store_idempotency(
            db, idempotency_key, endpoint, req_hash, status.HTTP_201_CREATED, envelope.model_dump()
        )
        db.commit()
    return JSONResponse(status_code=status.HTTP_201_CREATED, content=envelope.model_dump())


@router.get("/recommendations", response_model=SuccessEnvelope[RecommendationListData])
def api_list_recommendations(
    request: Request,
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    experiment_run_id: str | None = Query(default=None),
    decision_outcome: str | None = Query(default=None),
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(
        request,
        list_recommendations(
            db,
            page=page,
            page_size=page_size,
            experiment_run_id=experiment_run_id,
            decision_outcome=decision_outcome,
        ),
    )


@router.get(
    "/recommendations/{recommendation_id}",
    response_model=SuccessEnvelope[RecommendationDetail],
)
def api_get_recommendation(
    request: Request,
    recommendation_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_recommendation_detail(db, recommendation_id))


@router.get(
    "/recommendations/{recommendation_id}/evidence",
    response_model=SuccessEnvelope[list[RecommendationEvidenceItem]],
)
def api_get_recommendation_evidence(
    request: Request,
    recommendation_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_recommendation_evidence(db, recommendation_id))
