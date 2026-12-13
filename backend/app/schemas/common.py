"""Standard API response envelopes and pagination schemas."""

from datetime import UTC, datetime
from typing import Generic, TypeVar

from pydantic import BaseModel, Field

T = TypeVar("T")


class ResponseMeta(BaseModel):
    """Standard metadata attached to every API response."""

    request_id: str
    timestamp: str = Field(default_factory=lambda: datetime.now(UTC).isoformat())
    api_version: str = "v1"


class ErrorDetailSchema(BaseModel):
    """Field-level or contextual error detail."""

    field: str | None = None
    issue: str


class ErrorBody(BaseModel):
    """Standard error payload."""

    code: str
    message: str
    details: list[ErrorDetailSchema] = Field(default_factory=list)
    retryable: bool = False


class SuccessEnvelope(BaseModel, Generic[T]):
    """Standard success response envelope."""

    success: bool = True
    data: T
    meta: ResponseMeta


class ErrorEnvelope(BaseModel):
    """Standard error response envelope."""

    success: bool = False
    error: ErrorBody
    meta: ResponseMeta


class PaginationMeta(BaseModel):
    """Standard pagination metadata."""

    page: int
    page_size: int
    total_items: int
    total_pages: int
