"""NetworkFlow Lite anonymous aggregate benchmarking API (API-NET-001 through API-NET-003)."""

import json
import math
import uuid
from datetime import UTC, datetime
from typing import Any

from app.api.dependencies import ok
from app.core.constants import METHODOLOGY_VERSIONS, SourceType
from app.core.errors import AppError
from app.db.session import get_db
from app.models.extensions import BenchmarkEntity, BenchmarkSummary
from app.schemas.common import PaginationMeta, SuccessEnvelope
from fastapi import APIRouter, Depends, Query, Request, status
from pydantic import BaseModel, Field
from sqlalchemy import func, select
from sqlalchemy.orm import Session

router = APIRouter(tags=["NetworkFlow"])


class BenchmarkSummaryCreateRequest(BaseModel):
    """Create an anonymous synthetic or approved aggregate benchmark summary."""

    anonymous_code: str = Field(min_length=2, max_length=64)
    display_name: str = Field(min_length=2, max_length=200)
    source_type: SourceType = SourceType.SYNTHETIC
    coverage_start: str = "2026-01-01T00:00:00Z"
    coverage_end: str = "2026-01-31T00:00:00Z"
    metrics: dict[str, float]


class BenchmarkCompareRequest(BaseModel):
    """Compare two or more anonymous benchmark summaries."""

    summary_ids: list[str] = Field(min_length=2)


@router.get("/benchmarks/entities")
def api_list_benchmark_entities(
    request: Request,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    rows = (
        db.execute(select(BenchmarkEntity).order_by(BenchmarkEntity.created_at.desc()))
        .scalars()
        .all()
    )
    return ok(
        request,
        [
            {
                "id": e.id,
                "anonymous_code": e.anonymous_code,
                "display_name": e.display_name,
                "source_type": e.source_type,
                "created_at": e.created_at,
            }
            for e in rows
        ],
    )


@router.post("/benchmarks/summaries", status_code=status.HTTP_201_CREATED)
def api_create_benchmark_summary(
    request: Request,
    body: BenchmarkSummaryCreateRequest,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    entity = db.execute(
        select(BenchmarkEntity).where(BenchmarkEntity.anonymous_code == body.anonymous_code)
    ).scalar_one_or_none()
    now = datetime.now(UTC).isoformat()
    if entity is None:
        entity = BenchmarkEntity(
            id=str(uuid.uuid4()),
            anonymous_code=body.anonymous_code,
            display_name=body.display_name,
            source_type=body.source_type.value,
            metadata_json=None,
            created_at=now,
        )
        db.add(entity)
        db.flush()

    summary = BenchmarkSummary(
        id=str(uuid.uuid4()),
        benchmark_entity_id=entity.id,
        source_type=body.source_type.value,
        coverage_start=body.coverage_start,
        coverage_end=body.coverage_end,
        methodology_version=METHODOLOGY_VERSIONS["simulation"],
        metrics_json=json.dumps(body.metrics, separators=(",", ":")),
        provenance_json=json.dumps(
            {"anonymous_code": body.anonymous_code, "source_type": body.source_type.value},
            separators=(",", ":"),
        ),
        created_at=now,
    )
    db.add(summary)
    db.commit()
    return ok(
        request,
        {
            "id": summary.id,
            "benchmark_entity_id": entity.id,
            "anonymous_code": entity.anonymous_code,
            "display_name": entity.display_name,
            "source_type": summary.source_type,
            "metrics": body.metrics,
        },
    )


@router.get("/benchmarks/summaries")
def api_list_benchmark_summaries(
    request: Request,
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    anonymous_entity_id: str | None = Query(default=None),
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    stmt = select(BenchmarkSummary)
    count_stmt = select(func.count()).select_from(BenchmarkSummary)
    if anonymous_entity_id:
        stmt = stmt.where(BenchmarkSummary.benchmark_entity_id == anonymous_entity_id)
        count_stmt = count_stmt.where(BenchmarkSummary.benchmark_entity_id == anonymous_entity_id)

    total_items = int(db.execute(count_stmt).scalar_one())
    total_pages = math.ceil(total_items / page_size) if total_items > 0 else 0
    rows = (
        db.execute(
            stmt.order_by(BenchmarkSummary.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        .scalars()
        .all()
    )
    return ok(
        request,
        {
            "items": [
                {
                    "id": s.id,
                    "benchmark_entity_id": s.benchmark_entity_id,
                    "anonymous_code": s.entity.anonymous_code,
                    "display_name": s.entity.display_name,
                    "source_type": s.source_type,
                    "coverage_start": s.coverage_start,
                    "coverage_end": s.coverage_end,
                    "methodology_version": s.methodology_version,
                    "metrics": json.loads(s.metrics_json),
                }
                for s in rows
            ],
            "pagination": PaginationMeta(
                page=page,
                page_size=page_size,
                total_items=total_items,
                total_pages=total_pages,
            ).model_dump(),
        },
    )


@router.post("/benchmarks/compare")
def api_compare_benchmarks(
    request: Request,
    body: BenchmarkCompareRequest,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    summaries = (
        db.execute(select(BenchmarkSummary).where(BenchmarkSummary.id.in_(body.summary_ids)))
        .scalars()
        .all()
    )
    if len(summaries) < 2:
        raise AppError(
            code="RECORD_NOT_FOUND",
            message="At least two valid benchmark summaries are required.",
            status_code=404,
        )
    versions = {s.methodology_version for s in summaries}
    if len(versions) > 1:
        raise AppError(
            code="INCOMPATIBLE_RECORD",
            message="Benchmark summaries have incompatible methodology versions.",
            status_code=409,
        )

    items: list[dict[str, Any]] = [
        {
            "summary_id": s.id,
            "anonymous_code": s.entity.anonymous_code,
            "display_name": s.entity.display_name,
            "source_type": s.source_type,
            "metrics": json.loads(s.metrics_json),
        }
        for s in summaries
    ]
    return ok(request, {"comparable": True, "items": items})
