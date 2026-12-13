"""Pydantic schemas for Scenario Comparison and Decision Intelligence."""

from typing import Any

from pydantic import BaseModel, Field

from app.schemas.common import PaginationMeta


class MetricDifferenceItem(BaseModel):
    """Comparison of a single metric against baseline."""

    metric_code: str
    unit: str
    baseline_value: float | None
    alternative_value: float | None
    absolute_difference: float | None
    relative_difference_percent: float | None
    availability_status: str


class AlternativeComparisonItem(BaseModel):
    """Comparison of one alternative scenario against baseline."""

    scenario_id: str
    scenario_name: str
    metrics: list[MetricDifferenceItem]


class RunComparisonData(BaseModel):
    """Complete scenario comparison for an experiment run."""

    experiment_id: str
    run_id: str
    baseline_scenario_id: str
    baseline_scenario_name: str
    alternatives: list[AlternativeComparisonItem]


class RecommendationCreateRequest(BaseModel):
    """Request to evaluate an advisory recommendation for a completed run."""

    experiment_run_id: str
    objective_code: str = Field(default="MINIMIZE_WAIT_P90")
    constraints: dict[str, float] = Field(default_factory=dict)


class RecommendationDetail(BaseModel):
    """Persisted advisory recommendation and 9-section explanation."""

    id: str
    experiment_id: str
    experiment_run_id: str
    decision_outcome: str
    selected_scenario_id: str | None
    objective_code: str
    constraints: dict[str, float]
    methodology_version: str
    explanation: dict[str, Any]
    limitations: list[str]
    created_at: str


class RecommendationListData(BaseModel):
    """Paginated recommendations list."""

    items: list[RecommendationDetail]
    pagination: PaginationMeta


class RecommendationEvidenceItem(BaseModel):
    """Single evidence record attached to a recommendation."""

    id: str
    evidence_type: str
    scenario_id: str | None
    metric_result_id: str | None
    evidence: dict[str, Any]
    display_order: int
