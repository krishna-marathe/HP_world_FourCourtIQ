"""Platform health, application info, and workspace summary schemas."""

from typing import Any, Literal

from pydantic import BaseModel


class HealthData(BaseModel):
    """Health check response data."""

    status: Literal["HEALTHY", "DEGRADED", "UNAVAILABLE"]
    database: Literal["AVAILABLE", "UNAVAILABLE"]
    foreign_keys_enabled: bool
    application_version: str


class ApplicationInfoData(BaseModel):
    """Application capability and version metadata."""

    application_name: str
    application_version: str
    api_version: str
    enabled_modules: list[str]
    supported_schema_versions: list[str]
    methodology_versions: dict[str, str]


class WorkspaceSummaryData(BaseModel):
    """Workspace overview summary data."""

    dataset_count: int
    selected_dataset: dict[str, Any] | None = None
    historical_series: dict[str, Any] | None = None
    latest_forecast: dict[str, Any] | None = None
    latest_recommendation: dict[str, Any] | None = None
    recent_forecasts: list[dict[str, Any]]
    recent_experiments: list[dict[str, Any]]
    available_recommendations: int
