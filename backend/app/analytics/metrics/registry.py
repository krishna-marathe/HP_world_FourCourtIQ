"""Analytical metrics registry (ADR-003)."""

from dataclasses import dataclass


@dataclass(frozen=True)
class MetricDefinition:
    """Metadata for an analytical simulation metric."""

    code: str
    label: str
    unit: str
    definition_version: str
    direction: str  # "LOWER_IS_BETTER" | "HIGHER_IS_BETTER" | "NEUTRAL"


METRIC_REGISTRY: dict[str, MetricDefinition] = {
    "WAIT_MEDIAN": MetricDefinition(
        code="WAIT_MEDIAN",
        label="Median Queue Wait Time",
        unit="ABSTRACT_TIME",
        definition_version="1.0.0",
        direction="LOWER_IS_BETTER",
    ),
    "WAIT_P90": MetricDefinition(
        code="WAIT_P90",
        label="90th Percentile Wait Time",
        unit="ABSTRACT_TIME",
        definition_version="1.0.0",
        direction="LOWER_IS_BETTER",
    ),
    "COMPLETED_COUNT": MetricDefinition(
        code="COMPLETED_COUNT",
        label="Mean Completed Entities",
        unit="COUNT",
        definition_version="1.0.0",
        direction="HIGHER_IS_BETTER",
    ),
    "THROUGHPUT": MetricDefinition(
        code="THROUGHPUT",
        label="Mean Throughput Rate",
        unit="COUNT_PER_PERIOD",
        definition_version="1.0.0",
        direction="HIGHER_IS_BETTER",
    ),
    "RESOURCE_UTILIZATION": MetricDefinition(
        code="RESOURCE_UTILIZATION",
        label="Resource Utilization Ratio",
        unit="RATIO",
        definition_version="1.0.0",
        direction="NEUTRAL",
    ),
    "QUEUE_SUMMARY": MetricDefinition(
        code="QUEUE_SUMMARY",
        label="Mean Queue Length",
        unit="COUNT",
        definition_version="1.0.0",
        direction="LOWER_IS_BETTER",
    ),
}
