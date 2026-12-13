"""Mathematical and leakage tests for Phase 04 forecasting engine."""

import pytest
from app.analytics.forecasting.engine import (
    evaluate_rolling_origin,
    run_forecast_pipeline,
)


def test_constant_series_tie_retains_naive_baseline() -> None:
    series = [100.0] * 16
    out = run_forecast_pipeline(series, requested_method="AUTO", forecast_period_count=5)
    assert out.selected_method == "NAIVE_LAST_VALUE"
    assert out.selection_outcome == "BASELINE_SELECTED"
    assert out.future_predictions == [100.0] * 5
    for ev in out.evaluations:
        assert ev.mae == pytest.approx(0.0, abs=1e-8)
        assert ev.rmse == pytest.approx(0.0, abs=1e-8)


def test_rolling_mean_exact_mae_fixture() -> None:
    # 14 values: first 9 are 100, then [100, 100, 100, 100, 100] -> test alternating noise
    # With [10, 20, 10, 20, ...] rolling mean(3) has lower MAE than naive last value!
    series = [10.0 if i % 2 == 0 else 20.0 for i in range(15)]
    naive_ev = evaluate_rolling_origin(series, "NAIVE_LAST_VALUE")
    roll_ev = evaluate_rolling_origin(series, "ROLLING_MEAN", window_size=3)
    assert naive_ev.mae == pytest.approx(10.0, abs=1e-8)
    assert roll_ev.mae < naive_ev.mae

    out = run_forecast_pipeline(series, requested_method="AUTO", forecast_period_count=3)
    assert out.selected_method == "ROLLING_MEAN"
    assert out.selection_outcome == "CANDIDATE_SELECTED"


def test_no_future_information_leakage() -> None:
    base = [100.0 + i for i in range(15)]
    modified = list(base)
    modified[-1] = 9999.0  # alter final observation

    ev_base = evaluate_rolling_origin(base, "ROLLING_MEAN", window_size=3)
    ev_mod = evaluate_rolling_origin(modified, "ROLLING_MEAN", window_size=3)
    # Predictions for t = 10, 11, 12, 13, 14 depend only on series[:t], so ALL 5 predictions
    # must be identical even when series[14] is changed!
    assert ev_base.predictions == ev_mod.predictions
