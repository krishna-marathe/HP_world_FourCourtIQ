"""Pydantic schemas for Data Studio endpoints."""

from typing import Any

from pydantic import BaseModel, Field

from app.core.constants import Frequency, SourceType
from app.schemas.common import PaginationMeta


class DatasetSummaryItem(BaseModel):
    """Dataset summary in list responses."""

    id: str
    name: str
    description: str | None
    source_type: str
    status: str
    latest_version_id: str | None
    frequency: str | None
    record_count: int | None
    created_at: str


class DatasetListData(BaseModel):
    """Paginated datasets response."""

    items: list[DatasetSummaryItem]
    pagination: PaginationMeta


class DatasetGenerateRequest(BaseModel):
    """Request to generate a controlled synthetic dataset."""

    name: str = Field(min_length=1, max_length=200)
    description: str | None = None
    generator_code: str = Field(default="SYNTHETIC_WEEKLY_PATTERN")
    generation_config: dict[str, Any] = Field(default_factory=dict)


class DatasetImportResponseData(BaseModel):
    """Response after importing or generating a dataset."""

    dataset_id: str
    dataset_version_id: str
    source_type: SourceType | str
    frequency: Frequency | str
    validation_status: str
    record_count: int
    content_hash: str
    validation_report_id: str
    reused_existing: bool


class DatasetVersionDetail(BaseModel):
    """Detailed dataset version metadata."""

    id: str
    dataset_id: str
    version_number: int
    schema_version: str
    frequency: str
    content_hash: str
    source_type: str
    record_count: int
    coverage_start: str
    coverage_end: str
    metadata: dict[str, Any]
    generator_version: str | None
    generation_seed: str | None
    created_at: str


class DatasetDetailData(BaseModel):
    """Logical dataset detail with its versions."""

    id: str
    name: str
    description: str | None
    source_type: str
    status: str
    created_at: str
    updated_at: str
    versions: list[DatasetVersionDetail]


class AggregateRecordItem(BaseModel):
    """Single canonical aggregate record."""

    id: str
    period_index: int
    period_start: str
    demand_count: int
    completed_count: int | None


class AggregateRecordListData(BaseModel):
    """Paginated aggregate records."""

    items: list[AggregateRecordItem]
    pagination: PaginationMeta


class DatasetSeriesPoint(BaseModel):
    """Single point in a bounded full-series dataset visualization."""

    period_index: int
    period_start: str
    demand_count: float
    min_demand: int
    max_demand: int
    point_count: int


class DatasetSeriesData(BaseModel):
    """Bounded full-series dataset response."""

    dataset_version_id: str
    frequency: str
    source_type: str
    series_mode: str
    total_records: int
    returned_points: int
    bucket_size: int
    coverage_start: str
    coverage_end: str
    points: list[DatasetSeriesPoint]


class ValidationReportData(BaseModel):
    """Structured validation report response."""

    id: str
    dataset_version_id: str | None
    validation_status: str
    examined_record_count: int
    error_count: int
    warning_count: int
    validator_version: str
    validation_timestamp: str
    issues: list[dict[str, Any]]
    issues_truncated: bool


class SuitabilityReason(BaseModel):
    """Suitability check reason."""

    code: str
    message: str


class SuitabilityData(BaseModel):
    """Dataset analytical suitability check result."""

    dataset_version_id: str
    method_code: str | None
    suitable: bool
    reasons: list[SuitabilityReason]
