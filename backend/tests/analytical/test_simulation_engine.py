"""Unit and reproducibility tests for Phase 03 SimPy simulation engine."""

import pytest
from app.analytics.simulation.engine import parse_scenario_config, run_scenario_simulation


def test_simulation_reproducibility_with_same_seed() -> None:
    cfg = parse_scenario_config(
        {
            "service_channels": 2,
            "arrival_rate_per_period": 8.0,
            "mean_service_time": 0.15,
            "horizon_periods": 20,
            "replications": 10,
            "seed": 99,
        }
    )
    res1 = run_scenario_simulation(cfg)
    res2 = run_scenario_simulation(cfg)
    assert res1 == res2

    metrics = {r.metric_code: r for r in res1}
    assert metrics["COMPLETED_COUNT"].value is not None
    assert metrics["COMPLETED_COUNT"].value > 0
    assert metrics["WAIT_MEDIAN"].lower_bound is not None
    assert metrics["WAIT_MEDIAN"].upper_bound is not None
    assert metrics["WAIT_MEDIAN"].uncertainty_method == "STUDENT_T_95_CI"


def test_higher_capacity_reduces_or_matches_wait_under_congestion() -> None:
    base_cfg = parse_scenario_config(
        {
            "service_channels": 1,
            "arrival_rate_per_period": 10.0,
            "mean_service_time": 0.12,
            "horizon_periods": 24,
            "replications": 15,
            "seed": 42,
        }
    )
    expanded_cfg = parse_scenario_config(
        {
            "service_channels": 3,
            "arrival_rate_per_period": 10.0,
            "mean_service_time": 0.12,
            "horizon_periods": 24,
            "replications": 15,
            "seed": 42,
        }
    )
    base_metrics = {r.metric_code: r for r in run_scenario_simulation(base_cfg)}
    exp_metrics = {r.metric_code: r for r in run_scenario_simulation(expanded_cfg)}

    assert base_metrics["WAIT_P90"].value is not None
    assert exp_metrics["WAIT_P90"].value is not None
    assert exp_metrics["WAIT_P90"].value <= base_metrics["WAIT_P90"].value
    assert exp_metrics["RESOURCE_UTILIZATION"].value is not None
    assert exp_metrics["RESOURCE_UTILIZATION"].value <= 1.0


def test_zero_arrival_rate_yields_unavailable_wait_metrics() -> None:
    cfg = parse_scenario_config(
        {
            "service_channels": 2,
            "arrival_rate_per_period": 0.0,
            "mean_service_time": 0.15,
            "horizon_periods": 10,
            "replications": 5,
            "seed": 7,
        }
    )
    metrics = {r.metric_code: r for r in run_scenario_simulation(cfg)}
    assert metrics["WAIT_MEDIAN"].availability_status == "UNAVAILABLE"
    assert metrics["WAIT_MEDIAN"].value is None
    assert metrics["COMPLETED_COUNT"].value == pytest.approx(0.0, abs=1e-8)
