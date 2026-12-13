"""Pydantic schemas for Demand Intelligence endpoints (API-FCT-001 through API-FCT-006)."""

from typing import Any

from pydantic import BaseModel, Field

from app.schemas.common import PaginationMeta


class ForecastCreateRequest(BaseModel):
    """Request to create and execute a demand forecast."""

    dataset_version_id: str
    name: str = Field(min_length=1, max_length=200)
    method_code: str = Field(default="AUTO")
    forecast_period_count: int = Field(default=7, ge=1, le=30)
    configuration: dict[str, Any] = Field(default_factory=dict)


class ForecastSummary(BaseModel):
    """Summary of a persisted forecast."""

    id: str
    dataset_version_id: str
    name: str
    selected_method: str
    status: str
    forecast_period_count: int
    created_at: str


class ForecastListData(BaseModel):
    """Paginated forecasts list."""

    items: list[ForecastSummary]
    pagination: PaginationMeta


class ForecastDetail(BaseModel):
    """Full forecast metadata and limitations."""

    id: str
    dataset_version_id: str
    name: str
    selected_method: str
    methodology_version: str
    status: str
    forecast_period_count: int
    configuration: dict[str, Any]
    assumptions: dict[str, Any]
    limitations: list[str]
    created_at: str
    completed_at: str | None


class ForecastPointItem(BaseModel):
    """Single forecast horizon point."""

    period_index: int
    period_start: str
    predicted_value: float
    lower_bound: float | None
    upper_bound: float | None


class ForecastEvaluationItem(BaseModel):
    """Evaluation metrics for one forecasting method."""

    method_code: str
    evaluation_start: str
    evaluation_end: str
    evaluation_count: int
    mae: float
    rmse: float
    is_selected: bool
