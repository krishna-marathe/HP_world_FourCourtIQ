"""Scenario comparison calculations (ADR-004)."""

from dataclasses import dataclass

from app.core.constants import AvailabilityStatus


@dataclass(frozen=True)
class MetricComparisonItem:
    """Comparison of one metric between baseline and an alternative scenario."""

    metric_code: str
    unit: str
    baseline_value: float | None
    alternative_value: float | None
    absolute_difference: float | None
    relative_difference_percent: float | None
    availability_status: str


def compare_metric_values(
    *,
    metric_code: str,
    unit: str,
    baseline_value: float | None,
    alternative_value: float | None,
    baseline_unit: str,
    alternative_unit: str,
    baseline_version: str,
    alternative_version: str,
) -> MetricComparisonItem:
    """Compute absolute and relative differences with zero-reference and unit checks."""
    if baseline_unit != alternative_unit or baseline_version != alternative_version:
        return MetricComparisonItem(
            metric_code=metric_code,
            unit=unit,
            baseline_value=baseline_value,
            alternative_value=alternative_value,
            absolute_difference=None,
            relative_difference_percent=None,
            availability_status=AvailabilityStatus.NOT_APPLICABLE.value,
        )

    if baseline_value is None or alternative_value is None:
        return MetricComparisonItem(
            metric_code=metric_code,
            unit=unit,
            baseline_value=baseline_value,
            alternative_value=alternative_value,
            absolute_difference=None,
            relative_difference_percent=None,
            availability_status=AvailabilityStatus.UNAVAILABLE.value,
        )

    abs_diff = round(alternative_value - baseline_value, 6)
    if baseline_value == 0.0:
        return MetricComparisonItem(
            metric_code=metric_code,
            unit=unit,
            baseline_value=baseline_value,
            alternative_value=alternative_value,
            absolute_difference=abs_diff,
            relative_difference_percent=None,
            availability_status=AvailabilityStatus.UNDEFINED.value,
        )

    rel_pct = round(((alternative_value - baseline_value) / baseline_value) * 100.0, 6)
    return MetricComparisonItem(
        metric_code=metric_code,
        unit=unit,
        baseline_value=baseline_value,
        alternative_value=alternative_value,
        absolute_difference=abs_diff,
        relative_difference_percent=rel_pct,
        availability_status=AvailabilityStatus.AVAILABLE.value,
    )
