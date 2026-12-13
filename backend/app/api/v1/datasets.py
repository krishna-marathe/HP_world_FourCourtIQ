"""Data Studio API endpoints (API-DAT-001 through API-DAT-010)."""

from app.api.dependencies import build_meta, ok
from app.core.constants import DatasetStatus, Frequency
from app.db.session import get_db
from app.schemas.common import SuccessEnvelope
from app.schemas.dataset import (
    AggregateRecordListData,
    DatasetDetailData,
    DatasetGenerateRequest,
    DatasetImportResponseData,
    DatasetListData,
    DatasetSeriesData,
    DatasetVersionDetail,
    SuitabilityData,
    ValidationReportData,
)
from app.services.dataset_service import (
    generate_synthetic_dataset,
    get_dataset_detail,
    get_dataset_version,
    get_dataset_version_records,
    get_dataset_version_series,
    get_dataset_version_suitability,
    get_dataset_version_summary,
    get_dataset_version_validation,
    get_dataset_versions,
    import_csv_dataset,
    list_datasets,
)
from app.services.idempotency_service import (
    check_idempotency,
    hash_request_payload,
    store_idempotency,
)
from fastapi import (
    APIRouter,
    Depends,
    File,
    Form,
    Header,
    Query,
    Request,
    Response,
    UploadFile,
    status,
)
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session

router = APIRouter(tags=["Data Studio"])


@router.get("/datasets", response_model=SuccessEnvelope[DatasetListData])
def api_list_datasets(
    request: Request,
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    source_type: str | None = Query(default=None),
    status_filter: str | None = Query(default=DatasetStatus.ACTIVE.value, alias="status"),
    search: str | None = Query(default=None),
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    data = list_datasets(
        db,
        page=page,
        page_size=page_size,
        source_type=source_type,
        status_filter=status_filter,
        search=search,
    )
    return ok(request, data)


@router.post(
    "/datasets/generate",
    response_model=SuccessEnvelope[DatasetImportResponseData],
    status_code=status.HTTP_201_CREATED,
)
def api_generate_dataset(
    request: Request,
    body: DatasetGenerateRequest,
    idempotency_key: str | None = Header(default=None, alias="Idempotency-Key"),
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object] | JSONResponse:
    endpoint = "/api/v1/datasets/generate"
    req_hash = hash_request_payload(body.model_dump())
    cached = check_idempotency(db, idempotency_key, endpoint, req_hash)
    if cached is not None:
        cached_status, cached_body = cached
        return JSONResponse(status_code=cached_status, content=cached_body)

    result = generate_synthetic_dataset(db, body)
    resp_status = status.HTTP_200_OK if result.reused_existing else status.HTTP_201_CREATED
    envelope: SuccessEnvelope[DatasetImportResponseData] = SuccessEnvelope(
        success=True, data=result, meta=build_meta(request)
    )
    if idempotency_key:
        store_idempotency(
            db, idempotency_key, endpoint, req_hash, resp_status, envelope.model_dump()
        )
        db.commit()
    return JSONResponse(status_code=resp_status, content=envelope.model_dump())


@router.post(
    "/datasets/import",
    response_model=SuccessEnvelope[DatasetImportResponseData],
    status_code=status.HTTP_201_CREATED,
)
async def api_import_dataset(
    request: Request,
    response: Response,
    file: UploadFile = File(...),  # noqa: B008
    name: str = Form(...),
    source_type: str = Form(...),
    schema_version: str = Form(default="aggregate-service-v1"),
    frequency: str = Form(default=Frequency.DAILY.value),
    description: str | None = Form(default=None),
    idempotency_key: str | None = Header(default=None, alias="Idempotency-Key"),
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object] | JSONResponse:
    raw_bytes = await file.read()
    endpoint = "/api/v1/datasets/import"
    req_hash = hash_request_payload(
        {
            "name": name,
            "source_type": source_type,
            "schema_version": schema_version,
            "frequency": frequency,
            "description": description,
            "file_size": len(raw_bytes),
            "file_prefix": raw_bytes[:1024].decode("utf-8", errors="replace"),
        }
    )
    cached = check_idempotency(db, idempotency_key, endpoint, req_hash)
    if cached is not None:
        cached_status, cached_body = cached
        return JSONResponse(status_code=cached_status, content=cached_body)

    result = import_csv_dataset(
        db,
        raw_bytes=raw_bytes,
        filename=file.filename,
        name=name,
        source_type=source_type,
        schema_version=schema_version,
        frequency=frequency,
        description=description,
    )
    resp_status = status.HTTP_200_OK if result.reused_existing else status.HTTP_201_CREATED
    response.status_code = resp_status
    envelope: SuccessEnvelope[DatasetImportResponseData] = SuccessEnvelope(
        success=True, data=result, meta=build_meta(request)
    )
    if idempotency_key:
        store_idempotency(
            db, idempotency_key, endpoint, req_hash, resp_status, envelope.model_dump()
        )
        db.commit()
    return JSONResponse(status_code=resp_status, content=envelope.model_dump())


@router.get("/datasets/{dataset_id}", response_model=SuccessEnvelope[DatasetDetailData])
def api_get_dataset(
    request: Request,
    dataset_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_dataset_detail(db, dataset_id))


@router.get(
    "/datasets/{dataset_id}/versions",
    response_model=SuccessEnvelope[list[DatasetVersionDetail]],
)
def api_get_dataset_versions(
    request: Request,
    dataset_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_dataset_versions(db, dataset_id))


@router.get(
    "/dataset-versions/{version_id}",
    response_model=SuccessEnvelope[DatasetVersionDetail],
)
def api_get_dataset_version(
    request: Request,
    version_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_dataset_version(db, version_id))


@router.get(
    "/dataset-versions/{version_id}/records",
    response_model=SuccessEnvelope[AggregateRecordListData],
)
def api_get_dataset_version_records(
    request: Request,
    version_id: str,
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_dataset_version_records(db, version_id, page=page, page_size=page_size))


@router.get(
    "/dataset-versions/{version_id}/series",
    response_model=SuccessEnvelope[DatasetSeriesData],
)
def api_get_dataset_version_series(
    request: Request,
    version_id: str,
    max_points: int = Query(default=240, ge=10, le=500),
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_dataset_version_series(db, version_id, max_points=max_points))


@router.get("/dataset-versions/{version_id}/summary")
def api_get_dataset_version_summary(
    request: Request,
    version_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_dataset_version_summary(db, version_id))


@router.get(
    "/dataset-versions/{version_id}/validation",
    response_model=SuccessEnvelope[ValidationReportData],
)
def api_get_dataset_version_validation(
    request: Request,
    version_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_dataset_version_validation(db, version_id))


@router.get(
    "/dataset-versions/{version_id}/suitability",
    response_model=SuccessEnvelope[SuitabilityData],
)
def api_get_dataset_version_suitability(
    request: Request,
    version_id: str,
    method_code: str | None = Query(default=None),
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_dataset_version_suitability(db, version_id, method_code))
