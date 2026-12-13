"""Pydantic schemas for Simulation Lab endpoints (API-SIM-001 through API-SIM-008)."""

from typing import Any

from pydantic import BaseModel, Field

from app.core.constants import ScenarioRole, SourceType
from app.schemas.common import PaginationMeta


class ScenarioInput(BaseModel):
    """Input specification for a baseline or alternative scenario."""

    name: str = Field(min_length=1, max_length=200)
    description: str | None = None
    role: ScenarioRole
    configuration: dict[str, Any]


class ExperimentCreateRequest(BaseModel):
    """Request to create an experiment with 1 baseline and >=2 alternatives."""

    name: str = Field(min_length=1, max_length=200)
    description: str | None = None
    dataset_version_id: str | None = None
    forecast_id: str | None = None
    source_type: SourceType = SourceType.SYNTHETIC
    configuration: dict[str, Any] = Field(default_factory=dict)
    assumptions: dict[str, Any] = Field(default_factory=dict)
    scenarios: list[ScenarioInput] = Field(min_length=3)


class ScenarioDetail(BaseModel):
    """Persisted scenario details."""

    id: str
    name: str
    description: str | None
    role: str
    configuration: dict[str, Any]
    display_order: int


class ExperimentSummary(BaseModel):
    """Experiment summary for list endpoints."""

    id: str
    name: str
    description: str | None
    dataset_version_id: str | None
    source_type: str
    status: str
    scenario_count: int
    latest_run_id: str | None
    created_at: str


class ExperimentDetail(BaseModel):
    """Full experiment detail with scenarios."""

    id: str
    name: str
    description: str | None
    dataset_version_id: str | None
    forecast_id: str | None
    source_type: str
    methodology_version: str
    status: str
    configuration: dict[str, Any]
    assumptions: dict[str, Any]
    scenarios: list[ScenarioDetail]
    created_at: str


class ExperimentListData(BaseModel):
    """Paginated experiments list."""

    items: list[ExperimentSummary]
    pagination: PaginationMeta


class ExperimentRunDetail(BaseModel):
    """Execution run status and reproducibility metadata."""

    id: str
    experiment_id: str
    attempt_number: int
    status: str
    requested_evaluation_count: int
    completed_evaluation_count: int
    execution_duration_ms: int | None
    started_at: str | None
    completed_at: str | None
    error: str | None
    reproducibility: dict[str, Any]


class MetricUncertainty(BaseModel):
    """Confidence interval metadata."""

    lower_bound: float
    upper_bound: float
    method: str


class StandardMetricSchema(BaseModel):
    """Standard analytical metric output."""

    metric_code: str
    label: str
    value: float | None
    unit: str
    availability_status: str
    definition_version: str
    uncertainty: MetricUncertainty | None = None


class ScenarioResultDetail(BaseModel):
    """Results for a single scenario within an experiment run."""

    scenario_id: str
    scenario_name: str
    role: str
    result_status: str
    completed_evaluation_count: int
    metrics: list[StandardMetricSchema]


class ExperimentRunResultsData(BaseModel):
    """Complete results for an experiment run."""

    experiment_id: str
    run_id: str
    status: str
    methodology_version: str
    scenarios: list[ScenarioResultDetail]
