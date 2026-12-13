"""Descriptive historical analytics and suitability evaluation."""

from dataclasses import dataclass
from typing import Any

import numpy as np


@dataclass(frozen=True)
class DescriptiveSummary:
    """Computed descriptive statistics for an aggregate dataset version."""

    record_count: int
    total_demand: int
    mean_demand: float
    median_demand: float
    std_demand: float | None
    min_demand: int
    max_demand: int
    missing_completed_count: int
    total_completed: int | None


def compute_descriptive_summary(
    demand_values: list[int],
    completed_values: list[int | None],
) -> DescriptiveSummary:
    """Compute actual descriptive statistics using NumPy."""
    if not demand_values:
        raise ValueError("Cannot compute descriptive summary on empty demand series.")

    arr = np.asarray(demand_values, dtype=np.float64)
    std_val = float(np.std(arr, ddof=1)) if len(arr) >= 2 else None
    non_null_completed = [c for c in completed_values if c is not None]
    missing_completed = len(completed_values) - len(non_null_completed)

    return DescriptiveSummary(
        record_count=len(demand_values),
        total_demand=int(np.sum(arr)),
        mean_demand=float(np.mean(arr)),
        median_demand=float(np.median(arr)),
        std_demand=std_val,
        min_demand=int(np.min(arr)),
        max_demand=int(np.max(arr)),
        missing_completed_count=missing_completed,
        total_completed=sum(non_null_completed) if non_null_completed else None,
    )


def evaluate_forecast_suitability(
    record_count: int,
    frequency: str,
    method_code: str | None = None,
) -> tuple[bool, list[dict[str, str]]]:
    """Evaluate whether a dataset version is suitable for forecasting."""
    reasons: list[dict[str, str]] = []
    if frequency not in ("DAILY", "WEEKLY"):
        reasons.append(
            {
                "code": "UNSUPPORTED_FREQUENCY",
                "message": f"Frequency '{frequency}' is not supported for forecasting.",
            }
        )
    if record_count < 14:
        reasons.append(
            {
                "code": "INSUFFICIENT_HISTORY",
                "message": (
                    f"Minimum 14 observations required for forecasting (found {record_count})."
                ),
            }
        )
    if method_code and method_code not in ("AUTO", "NAIVE_LAST_VALUE", "ROLLING_MEAN"):
        reasons.append(
            {
                "code": "UNSUPPORTED_METHOD",
                "message": f"Forecast method '{method_code}' is not supported.",
            }
        )

    suitable = len(reasons) == 0
    if suitable:
        reasons.append(
            {
                "code": "SUITABLE",
                "message": "Dataset meets chronological and minimum history requirements.",
            }
        )
    return suitable, reasons


def summary_to_dict(summary: DescriptiveSummary) -> dict[str, Any]:
    """Serialize DescriptiveSummary to API dictionary."""
    return {
        "record_count": summary.record_count,
        "total_demand": summary.total_demand,
        "mean_demand": round(summary.mean_demand, 6),
        "median_demand": round(summary.median_demand, 6),
        "std_demand": round(summary.std_demand, 6) if summary.std_demand is not None else None,
        "min_demand": summary.min_demand,
        "max_demand": summary.max_demand,
        "missing_completed_count": summary.missing_completed_count,
        "total_completed": summary.total_completed,
    }
