"""Dataset service: transactional persistence, duplicate reuse, queries, and analytics."""

import json
import math
import uuid
from dataclasses import asdict
from datetime import UTC, datetime
from typing import Any

from app.analytics.descriptive.summary import (
    compute_descriptive_summary,
    evaluate_forecast_suitability,
    summary_to_dict,
)
from app.core.constants import DatasetStatus, SourceType, ValidationStatus
from app.core.errors import AppError, ErrorDetail
from app.models.dataset import AggregateRecord, Dataset, DatasetVersion, ValidationReport
from app.schemas.common import PaginationMeta
from app.schemas.dataset import (
    AggregateRecordItem,
    AggregateRecordListData,
    DatasetDetailData,
    DatasetGenerateRequest,
    DatasetImportResponseData,
    DatasetListData,
    DatasetSeriesData,
    DatasetSeriesPoint,
    DatasetSummaryItem,
    DatasetVersionDetail,
    SuitabilityData,
    SuitabilityReason,
    ValidationReportData,
)
from app.services.data_processing import (
    GENERATOR_VERSION,
    MAX_CSV_BYTES,
    VALIDATOR_VERSION,
    ParsedDatasetResult,
    compute_canonical_hash,
    generate_synthetic_records,
    parse_and_validate_csv,
)
from sqlalchemy import func, select
from sqlalchemy.orm import Session


def _utc_now() -> str:
    return datetime.now(UTC).isoformat()


def _find_duplicate_version(
    db: Session,
    content_hash: str,
    frequency: str,
    source_type: str,
) -> DatasetVersion | None:
    return db.execute(
        select(DatasetVersion)
        .where(
            DatasetVersion.content_hash == content_hash,
            DatasetVersion.frequency == frequency,
            DatasetVersion.source_type == source_type,
        )
        .order_by(DatasetVersion.created_at.asc())
        .limit(1)
    ).scalar_one_or_none()


def _persist_accepted_dataset(
    db: Session,
    *,
    name: str,
    description: str | None,
    source_type: str,
    schema_version: str,
    frequency: str,
    parsed: ParsedDatasetResult,
    generator_version: str | None = None,
    generation_seed: str | None = None,
    extra_metadata: dict[str, Any] | None = None,
) -> DatasetImportResponseData:
    assert parsed.content_hash is not None
    assert parsed.coverage_start is not None
    assert parsed.coverage_end is not None

    existing = _find_duplicate_version(db, parsed.content_hash, frequency, source_type)
    if existing is not None:
        latest_report = db.execute(
            select(ValidationReport)
            .where(ValidationReport.dataset_version_id == existing.id)
            .order_by(ValidationReport.created_at.desc())
            .limit(1)
        ).scalar_one_or_none()
        return DatasetImportResponseData(
            dataset_id=existing.dataset_id,
            dataset_version_id=existing.id,
            source_type=existing.source_type,
            frequency=existing.frequency,
            validation_status=latest_report.validation_status
            if latest_report
            else ValidationStatus.PASSED.value,
            record_count=existing.record_count,
            content_hash=existing.content_hash,
            validation_report_id=latest_report.id if latest_report else "",
            reused_existing=True,
        )

    now = _utc_now()
    dataset_id = str(uuid.uuid4())
    version_id = str(uuid.uuid4())
    report_id = str(uuid.uuid4())

    dataset = Dataset(
        id=dataset_id,
        name=name.strip(),
        description=description,
        source_type=source_type,
        status=DatasetStatus.ACTIVE.value,
        created_at=now,
        updated_at=now,
    )
    db.add(dataset)

    metadata_payload: dict[str, Any] = {
        "schema_version": schema_version,
        "frequency": frequency,
        "source_type": source_type,
        "record_count": len(parsed.records),
    }
    if extra_metadata:
        metadata_payload.update(extra_metadata)

    version = DatasetVersion(
        id=version_id,
        dataset_id=dataset_id,
        version_number=1,
        schema_version=schema_version,
        frequency=frequency,
        content_hash=parsed.content_hash,
        record_count=len(parsed.records),
        coverage_start=parsed.coverage_start,
        coverage_end=parsed.coverage_end,
        source_type=source_type,
        metadata_json=json.dumps(metadata_payload, separators=(",", ":")),
        generator_version=generator_version,
        generation_seed=generation_seed,
        created_at=now,
    )
    db.add(version)
    db.flush()

    db.bulk_save_objects(
        [
            AggregateRecord(
                id=str(uuid.uuid4()),
                dataset_version_id=version_id,
                period_index=rec.period_index,
                period_start=rec.period_start,
                demand_count=rec.demand_count,
                completed_count=rec.completed_count,
                summary_json=None,
            )
            for rec in parsed.records
        ]
    )

    report_payload = {
        "status": parsed.validation_status.value,
        "examined_record_count": parsed.examined_record_count,
        "error_count": parsed.error_count,
        "warning_count": parsed.warning_count,
        "issues": [asdict(i) for i in parsed.issues],
        "issues_truncated": parsed.issues_truncated,
        "validator_version": VALIDATOR_VERSION,
    }
    report = ValidationReport(
        id=report_id,
        dataset_version_id=version_id,
        validation_status=parsed.validation_status.value,
        examined_record_count=parsed.examined_record_count,
        error_count=parsed.error_count,
        warning_count=parsed.warning_count,
        report_json=json.dumps(report_payload, separators=(",", ":")),
        validator_version=VALIDATOR_VERSION,
        created_at=now,
    )
    db.add(report)
    db.commit()

    return DatasetImportResponseData(
        dataset_id=dataset_id,
        dataset_version_id=version_id,
        source_type=source_type,
        frequency=frequency,
        validation_status=parsed.validation_status.value,
        record_count=len(parsed.records),
        content_hash=parsed.content_hash,
        validation_report_id=report_id,
        reused_existing=False,
    )


def import_csv_dataset(
    db: Session,
    *,
    raw_bytes: bytes,
    filename: str | None,
    name: str,
    source_type: str,
    schema_version: str,
    frequency: str,
    description: str | None = None,
) -> DatasetImportResponseData:
    """Validate and persist an uploaded CSV aggregate dataset."""
    if filename and not filename.lower().endswith(".csv"):
        raise AppError(
            code="UNSUPPORTED_FILE_TYPE",
            message="Only .csv files are supported.",
            status_code=415,
        )
    if len(raw_bytes) > MAX_CSV_BYTES:
        raise AppError(
            code="FILE_TOO_LARGE",
            message="CSV file exceeds maximum allowed size of 10 MB.",
            status_code=413,
        )
    if source_type not in (SourceType.SYNTHETIC.value, SourceType.APPROVED_AGGREGATE.value):
        raise AppError(
            code="VALIDATION_ERROR",
            message="source_type must be SYNTHETIC or APPROVED_AGGREGATE.",
            status_code=422,
            details=[ErrorDetail(field="source_type", issue="Invalid source_type")],
        )
    if not name.strip():
        raise AppError(
            code="VALIDATION_ERROR",
            message="Dataset name must not be empty.",
            status_code=422,
            details=[ErrorDetail(field="name", issue="Dataset name is required")],
        )

    parsed = parse_and_validate_csv(raw_bytes, schema_version, frequency)
    if parsed.validation_status == ValidationStatus.FAILED:
        raise AppError(
            code="DATASET_INVALID",
            message="Dataset failed schema or consistency validation.",
            status_code=422,
            details=[
                ErrorDetail(field=issue.field, issue=f"[{issue.rule_id}] {issue.message}")
                for issue in parsed.issues[:20]
            ],
        )

    return _persist_accepted_dataset(
        db,
        name=name,
        description=description,
        source_type=source_type,
        schema_version=schema_version,
        frequency=frequency,
        parsed=parsed,
        extra_metadata={"original_filename": filename},
    )


def generate_synthetic_dataset(
    db: Session,
    req: DatasetGenerateRequest,
) -> DatasetImportResponseData:
    """Generate and persist a controlled synthetic dataset."""
    try:
        frequency, records, seed_str = generate_synthetic_records(
            req.generator_code, req.generation_config
        )
    except ValueError as exc:
        raise AppError(
            code="VALIDATION_ERROR",
            message=str(exc),
            status_code=422,
        ) from exc

    content_hash = compute_canonical_hash("aggregate-service-v1", frequency, records)
    parsed = ParsedDatasetResult(
        validation_status=(
            ValidationStatus.PASSED_WITH_WARNINGS if len(records) < 14 else ValidationStatus.PASSED
        ),
        examined_record_count=len(records),
        error_count=0,
        warning_count=1 if len(records) < 14 else 0,
        issues=[],
        issues_truncated=False,
        records=records,
        content_hash=content_hash,
        coverage_start=records[0].period_start,
        coverage_end=records[-1].period_start,
    )
    return _persist_accepted_dataset(
        db,
        name=req.name,
        description=req.description,
        source_type=SourceType.SYNTHETIC.value,
        schema_version="aggregate-service-v1",
        frequency=frequency,
        parsed=parsed,
        generator_version=GENERATOR_VERSION,
        generation_seed=seed_str,
        extra_metadata={"generator_code": req.generator_code},
    )


def list_datasets(
    db: Session,
    *,
    page: int,
    page_size: int,
    source_type: str | None = None,
    status_filter: str | None = DatasetStatus.ACTIVE.value,
    search: str | None = None,
) -> DatasetListData:
    """Return paginated list of datasets with latest version metadata."""
    stmt = select(Dataset)
    count_stmt = select(func.count()).select_from(Dataset)

    if source_type:
        stmt = stmt.where(Dataset.source_type == source_type)
        count_stmt = count_stmt.where(Dataset.source_type == source_type)
    if status_filter:
        stmt = stmt.where(Dataset.status == status_filter)
        count_stmt = count_stmt.where(Dataset.status == status_filter)
    if search:
        pattern = f"%{search.strip()}%"
        stmt = stmt.where(Dataset.name.ilike(pattern))
        count_stmt = count_stmt.where(Dataset.name.ilike(pattern))

    total_items = int(db.execute(count_stmt).scalar_one())
    total_pages = math.ceil(total_items / page_size) if total_items > 0 else 0
    rows = (
        db.execute(
            stmt.order_by(Dataset.created_at.desc()).offset((page - 1) * page_size).limit(page_size)
        )
        .scalars()
        .all()
    )

    items: list[DatasetSummaryItem] = []
    for ds in rows:
        latest = ds.versions[0] if ds.versions else None
        items.append(
            DatasetSummaryItem(
                id=ds.id,
                name=ds.name,
                description=ds.description,
                source_type=ds.source_type,
                status=ds.status,
                latest_version_id=latest.id if latest else None,
                frequency=latest.frequency if latest else None,
                record_count=latest.record_count if latest else None,
                created_at=ds.created_at,
            )
        )

    return DatasetListData(
        items=items,
        pagination=PaginationMeta(
            page=page,
            page_size=page_size,
            total_items=total_items,
            total_pages=total_pages,
        ),
    )


def _to_version_detail(ver: DatasetVersion) -> DatasetVersionDetail:
    return DatasetVersionDetail(
        id=ver.id,
        dataset_id=ver.dataset_id,
        version_number=ver.version_number,
        schema_version=ver.schema_version,
        frequency=ver.frequency,
        content_hash=ver.content_hash,
        source_type=ver.source_type,
        record_count=ver.record_count,
        coverage_start=ver.coverage_start,
        coverage_end=ver.coverage_end,
        metadata=json.loads(ver.metadata_json),
        generator_version=ver.generator_version,
        generation_seed=ver.generation_seed,
        created_at=ver.created_at,
    )


def get_dataset_detail(db: Session, dataset_id: str) -> DatasetDetailData:
    ds = db.get(Dataset, dataset_id)
    if ds is None:
        raise AppError(code="DATASET_NOT_FOUND", message="Dataset not found.", status_code=404)
    return DatasetDetailData(
        id=ds.id,
        name=ds.name,
        description=ds.description,
        source_type=ds.source_type,
        status=ds.status,
        created_at=ds.created_at,
        updated_at=ds.updated_at,
        versions=[_to_version_detail(v) for v in ds.versions],
    )


def get_dataset_versions(db: Session, dataset_id: str) -> list[DatasetVersionDetail]:
    ds = db.get(Dataset, dataset_id)
    if ds is None:
        raise AppError(code="DATASET_NOT_FOUND", message="Dataset not found.", status_code=404)
    return [_to_version_detail(v) for v in ds.versions]


def get_dataset_version(db: Session, version_id: str) -> DatasetVersionDetail:
    ver = db.get(DatasetVersion, version_id)
    if ver is None:
        raise AppError(
            code="DATASET_VERSION_NOT_FOUND",
            message="Dataset version not found.",
            status_code=404,
        )
    return _to_version_detail(ver)


def get_dataset_version_records(
    db: Session,
    version_id: str,
    *,
    page: int,
    page_size: int,
) -> AggregateRecordListData:
    ver = db.get(DatasetVersion, version_id)
    if ver is None:
        raise AppError(
            code="DATASET_VERSION_NOT_FOUND",
            message="Dataset version not found.",
            status_code=404,
        )
    total_items = int(
        db.execute(
            select(func.count())
            .select_from(AggregateRecord)
            .where(AggregateRecord.dataset_version_id == version_id)
        ).scalar_one()
    )
    total_pages = math.ceil(total_items / page_size) if total_items > 0 else 0
    rows = (
        db.execute(
            select(AggregateRecord)
            .where(AggregateRecord.dataset_version_id == version_id)
            .order_by(AggregateRecord.period_index.asc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        .scalars()
        .all()
    )
    return AggregateRecordListData(
        items=[
            AggregateRecordItem(
                id=r.id,
                period_index=r.period_index,
                period_start=r.period_start,
                demand_count=r.demand_count,
                completed_count=r.completed_count,
            )
            for r in rows
        ],
        pagination=PaginationMeta(
            page=page,
            page_size=page_size,
            total_items=total_items,
            total_pages=total_pages,
        ),
    )


def get_dataset_version_series(
    db: Session,
    version_id: str,
    *,
    max_points: int = 240,
) -> DatasetSeriesData:
    """Return bounded full-series historical points (exact or uniform bucket mean)."""
    ver = db.get(DatasetVersion, version_id)
    if ver is None:
        raise AppError(
            code="DATASET_VERSION_NOT_FOUND",
            message="Dataset version not found.",
            status_code=404,
        )
    rows = (
        db.execute(
            select(AggregateRecord)
            .where(AggregateRecord.dataset_version_id == version_id)
            .order_by(AggregateRecord.period_index.asc())
        )
        .scalars()
        .all()
    )
    total_records = len(rows)
    if total_records <= max_points:
        bucket_size = 1
        series_mode = "EXACT"
        points = [
            DatasetSeriesPoint(
                period_index=r.period_index,
                period_start=r.period_start,
                demand_count=float(r.demand_count),
                min_demand=r.demand_count,
                max_demand=r.demand_count,
                point_count=1,
            )
            for r in rows
        ]
    else:
        bucket_size = math.ceil(total_records / max_points)
        series_mode = "BUCKET_MEAN"
        points = []
        for start in range(0, total_records, bucket_size):
            chunk = rows[start : start + bucket_size]
            demands = [c.demand_count for c in chunk]
            points.append(
                DatasetSeriesPoint(
                    period_index=chunk[0].period_index,
                    period_start=chunk[0].period_start,
                    demand_count=round(sum(demands) / len(demands), 2),
                    min_demand=min(demands),
                    max_demand=max(demands),
                    point_count=len(chunk),
                )
            )
    return DatasetSeriesData(
        dataset_version_id=ver.id,
        frequency=ver.frequency,
        source_type=ver.source_type,
        series_mode=series_mode,
        total_records=total_records,
        returned_points=len(points),
        bucket_size=bucket_size,
        coverage_start=ver.coverage_start,
        coverage_end=ver.coverage_end,
        points=points,
    )


def get_dataset_version_summary(db: Session, version_id: str) -> dict[str, Any]:
    ver = db.get(DatasetVersion, version_id)
    if ver is None:
        raise AppError(
            code="DATASET_VERSION_NOT_FOUND",
            message="Dataset version not found.",
            status_code=404,
        )
    rows = (
        db.execute(
            select(AggregateRecord)
            .where(AggregateRecord.dataset_version_id == version_id)
            .order_by(AggregateRecord.period_index.asc())
        )
        .scalars()
        .all()
    )
    summary = compute_descriptive_summary(
        [r.demand_count for r in rows],
        [r.completed_count for r in rows],
    )
    result = summary_to_dict(summary)
    result["dataset_version_id"] = version_id
    result["frequency"] = ver.frequency
    result["source_type"] = ver.source_type
    return result


def get_dataset_version_validation(db: Session, version_id: str) -> ValidationReportData:
    ver = db.get(DatasetVersion, version_id)
    if ver is None:
        raise AppError(
            code="DATASET_VERSION_NOT_FOUND",
            message="Dataset version not found.",
            status_code=404,
        )
    report = db.execute(
        select(ValidationReport)
        .where(ValidationReport.dataset_version_id == version_id)
        .order_by(ValidationReport.created_at.desc())
        .limit(1)
    ).scalar_one_or_none()
    if report is None:
        raise AppError(
            code="RECORD_NOT_FOUND",
            message="Validation report not found.",
            status_code=404,
        )
    payload = json.loads(report.report_json)
    return ValidationReportData(
        id=report.id,
        dataset_version_id=report.dataset_version_id,
        validation_status=report.validation_status,
        examined_record_count=report.examined_record_count,
        error_count=report.error_count,
        warning_count=report.warning_count,
        validator_version=report.validator_version,
        validation_timestamp=report.created_at,
        issues=payload.get("issues", []),
        issues_truncated=bool(payload.get("issues_truncated", False)),
    )


def get_dataset_version_suitability(
    db: Session,
    version_id: str,
    method_code: str | None = None,
) -> SuitabilityData:
    ver = db.get(DatasetVersion, version_id)
    if ver is None:
        raise AppError(
            code="DATASET_VERSION_NOT_FOUND",
            message="Dataset version not found.",
            status_code=404,
        )
    suitable, reasons = evaluate_forecast_suitability(ver.record_count, ver.frequency, method_code)
    return SuitabilityData(
        dataset_version_id=version_id,
        method_code=method_code,
        suitable=suitable,
        reasons=[SuitabilityReason(**r) for r in reasons],
    )
