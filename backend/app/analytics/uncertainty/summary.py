"""Statistical summarization and Student's t confidence intervals."""

from dataclasses import dataclass

import numpy as np
from scipy import stats


@dataclass(frozen=True)
class UncertaintyEstimate:
    """Mean and optional 95% confidence interval for a repeated-evaluation metric."""

    mean: float
    std: float | None
    lower_bound: float | None
    upper_bound: float | None
    sample_count: int
    uncertainty_method: str | None


def summarize_replications(
    values: list[float],
    confidence_level: float = 0.95,
) -> UncertaintyEstimate | None:
    """Compute sample mean and Student's t confidence interval across replications."""
    if not values:
        return None

    arr = np.asarray(values, dtype=np.float64)
    n = len(arr)
    mean_val = float(np.mean(arr))
    if n < 2:
        return UncertaintyEstimate(
            mean=mean_val,
            std=None,
            lower_bound=None,
            upper_bound=None,
            sample_count=n,
            uncertainty_method=None,
        )

    std_val = float(np.std(arr, ddof=1))
    se = std_val / float(np.sqrt(n))
    alpha = 1.0 - confidence_level
    t_crit = float(stats.t.ppf(1.0 - alpha / 2.0, df=n - 1))
    margin = t_crit * se

    return UncertaintyEstimate(
        mean=mean_val,
        std=std_val,
        lower_bound=mean_val - margin,
        upper_bound=mean_val + margin,
        sample_count=n,
        uncertainty_method="STUDENT_T_95_CI",
    )
