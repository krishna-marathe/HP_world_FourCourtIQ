"""Chronological demand forecasting and rolling-origin evaluation engine."""

import math
from dataclasses import dataclass

import numpy as np

EVALUATION_HORIZON = 5
MIN_HISTORY_OBSERVATIONS = 14
DEFAULT_ROLLING_WINDOW = 3
REL_TIE_TOL = 1e-6
ABS_TIE_TOL = 1e-8


@dataclass(frozen=True)
class MethodEvaluationResult:
    """Rolling-origin evaluation metrics for one forecasting method."""

    method_code: str
    mae: float
    rmse: float
    evaluation_count: int
    predictions: list[float]
    actuals: list[float]


@dataclass(frozen=True)
class ForecastRunOutput:
    """Complete output of forecasting + chronological evaluation."""

    selected_method: str
    selection_outcome: str  # BASELINE_SELECTED | CANDIDATE_SELECTED
    evaluations: list[MethodEvaluationResult]
    future_predictions: list[float]
    limitations: list[str]


def predict_next_naive(history: list[float]) -> float:
    """NAIVE_LAST_VALUE: repeat final observed value."""
    if not history:
        raise ValueError("History must not be empty.")
    return float(history[-1])


def predict_next_rolling_mean(
    history: list[float], window_size: int = DEFAULT_ROLLING_WINDOW
) -> float:
    """ROLLING_MEAN: arithmetic mean of final k observations."""
    if len(history) < window_size:
        raise ValueError(f"Need at least {window_size} observations for ROLLING_MEAN.")
    window = history[-window_size:]
    return float(sum(window)) / float(window_size)


def evaluate_rolling_origin(
    series: list[float],
    method_code: str,
    window_size: int = DEFAULT_ROLLING_WINDOW,
    eval_count: int = EVALUATION_HORIZON,
) -> MethodEvaluationResult:
    """Evaluate one-step rolling-origin predictions on final eval_count observations."""
    n = len(series)
    if n < MIN_HISTORY_OBSERVATIONS:
        raise ValueError(f"Minimum {MIN_HISTORY_OBSERVATIONS} observations required (got {n}).")
    if eval_count < 1 or n - eval_count < window_size:
        raise ValueError("Insufficient training history before evaluation window.")

    preds: list[float] = []
    actuals: list[float] = []
    start_idx = n - eval_count
    for t in range(start_idx, n):
        # Strict chronological slice: never inspect series[t:]
        prefix = series[:t]
        if method_code == "NAIVE_LAST_VALUE":
            pred = predict_next_naive(prefix)
        elif method_code == "ROLLING_MEAN":
            pred = predict_next_rolling_mean(prefix, window_size=window_size)
        else:
            raise ValueError(f"Unsupported method_code '{method_code}'.")
        preds.append(pred)
        actuals.append(float(series[t]))

    err = np.asarray(actuals, dtype=np.float64) - np.asarray(preds, dtype=np.float64)
    mae = float(np.mean(np.abs(err)))
    rmse = float(np.sqrt(np.mean(err**2)))
    return MethodEvaluationResult(
        method_code=method_code,
        mae=mae,
        rmse=rmse,
        evaluation_count=len(actuals),
        predictions=preds,
        actuals=actuals,
    )


def run_forecast_pipeline(
    series: list[float],
    *,
    requested_method: str = "AUTO",
    forecast_period_count: int = 7,
    window_size: int = DEFAULT_ROLLING_WINDOW,
) -> ForecastRunOutput:
    """Run chronological evaluation, select method, and produce multi-period point forecasts."""
    if len(series) < MIN_HISTORY_OBSERVATIONS:
        raise ValueError(
            f"Minimum {MIN_HISTORY_OBSERVATIONS} observations required (got {len(series)})."
        )
    if forecast_period_count < 1 or forecast_period_count > 30:
        raise ValueError("forecast_period_count must be between 1 and 30.")
    if window_size < 2 or window_size > min(30, len(series) - EVALUATION_HORIZON):
        raise ValueError("window_size is out of valid bounds for series length.")

    naive_eval = evaluate_rolling_origin(series, "NAIVE_LAST_VALUE", window_size=window_size)
    rolling_eval = evaluate_rolling_origin(series, "ROLLING_MEAN", window_size=window_size)
    evaluations = [naive_eval, rolling_eval]

    if requested_method == "AUTO":
        if math.isclose(
            rolling_eval.mae,
            naive_eval.mae,
            rel_tol=REL_TIE_TOL,
            abs_tol=ABS_TIE_TOL,
        ):
            selected = "NAIVE_LAST_VALUE"
            outcome = "BASELINE_SELECTED"
        elif rolling_eval.mae < naive_eval.mae:
            selected = "ROLLING_MEAN"
            outcome = "CANDATE_SELECTED" if False else "CANDIDATE_SELECTED"
        else:
            selected = "NAIVE_LAST_VALUE"
            outcome = "BASELINE_SELECTED"
    elif requested_method in ("NAIVE_LAST_VALUE", "ROLLING_MEAN"):
        selected = requested_method
        outcome = "BASELINE_SELECTED" if selected == "NAIVE_LAST_VALUE" else "CANDIDATE_SELECTED"
    else:
        raise ValueError(f"Unsupported forecast method '{requested_method}'.")

    if selected == "NAIVE_LAST_VALUE":
        point = predict_next_naive(series)
    else:
        point = predict_next_rolling_mean(series, window_size=window_size)

    future_predictions = [round(point, 6) for _ in range(forecast_period_count)]
    limitations = [
        "Forecast uncertainty intervals are unavailable in initial release and are not fabricated.",
        "Multi-period predictions repeat the final evaluated point estimate across the horizon.",
    ]

    return ForecastRunOutput(
        selected_method=selected,
        selection_outcome=outcome,
        evaluations=evaluations,
        future_predictions=future_predictions,
        limitations=limitations,
    )
