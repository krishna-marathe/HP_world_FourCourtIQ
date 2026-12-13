"""Generic abstract multi-channel service-queue simulation using SimPy."""

from dataclasses import dataclass
from typing import Any

import numpy as np
import simpy
from app.analytics.metrics.registry import METRIC_REGISTRY
from app.analytics.uncertainty.summary import UncertaintyEstimate, summarize_replications
from app.core.constants import AvailabilityStatus


@dataclass(frozen=True)
class ScenarioSimConfig:
    """Validated input configuration for a single abstract scenario."""

    service_channels: int
    arrival_rate_per_period: float
    mean_service_time: float
    horizon_periods: int
    replications: int
    seed: int


@dataclass(frozen=True)
class AggregatedMetricResult:
    """Aggregated metric output across all replications."""

    metric_code: str
    value: float | None
    unit: str
    definition_version: str
    availability_status: str
    lower_bound: float | None
    upper_bound: float | None
    uncertainty_method: str | None


def parse_scenario_config(raw: dict[str, Any], default_seed: int = 42) -> ScenarioSimConfig:
    """Validate and coerce raw scenario configuration dictionary."""
    channels = int(raw.get("service_channels", 2))
    arrival_rate = float(raw.get("arrival_rate_per_period", 10.0))
    service_time = float(raw.get("mean_service_time", 0.15))
    horizon = int(raw.get("horizon_periods", 24))
    replications = int(raw.get("replications", 30))
    seed = int(raw.get("seed", default_seed))

    if not (1 <= channels <= 20):
        raise ValueError("service_channels must be between 1 and 20.")
    if not (0.0 <= arrival_rate <= 10000.0):
        raise ValueError("arrival_rate_per_period must be between 0 and 10000.")
    if not (0.001 <= service_time <= 100.0):
        raise ValueError("mean_service_time must be between 0.001 and 100.")
    if not (1 <= horizon <= 100):
        raise ValueError("horizon_periods must be between 1 and 100.")
    if not (1 <= replications <= 100):
        raise ValueError("replications must be between 1 and 100.")

    return ScenarioSimConfig(
        service_channels=channels,
        arrival_rate_per_period=arrival_rate,
        mean_service_time=service_time,
        horizon_periods=horizon,
        replications=replications,
        seed=seed,
    )


def _run_single_replication(cfg: ScenarioSimConfig, rep_seed: int) -> dict[str, float | None]:
    """Execute one deterministic SimPy replication."""
    rng = np.random.Generator(np.random.PCG64(rep_seed))
    env = simpy.Environment()
    server = simpy.Resource(env, capacity=cfg.service_channels)

    wait_times: list[float] = []
    completed = 0
    total_busy_time = 0.0
    queue_area = 0.0
    last_q_time = 0.0
    last_q_len = 0

    def _update_queue_area() -> None:
        nonlocal queue_area, last_q_time, last_q_len
        now = env.now
        queue_area += last_q_len * (now - last_q_time)
        last_q_time = now
        last_q_len = len(server.queue)

    def _entity_process() -> Any:
        nonlocal completed, total_busy_time
        arrival_time = env.now
        with server.request() as req:
            _update_queue_area()
            yield req
            _update_queue_area()
            wait_times.append(env.now - arrival_time)
            service_dur = float(rng.exponential(cfg.mean_service_time))
            remaining_horizon = max(0.0, float(cfg.horizon_periods) - env.now)
            actual_busy = min(service_dur, remaining_horizon)
            total_busy_time += actual_busy
            yield env.timeout(service_dur)
            if env.now <= float(cfg.horizon_periods):
                completed += 1

    def _arrival_generator() -> Any:
        if cfg.arrival_rate_per_period <= 0.0:
            return
        mean_interarrival = 1.0 / cfg.arrival_rate_per_period
        while True:
            interarrival = float(rng.exponential(mean_interarrival))
            yield env.timeout(interarrival)
            if env.now >= float(cfg.horizon_periods):
                break
            env.process(_entity_process())

    env.process(_arrival_generator())
    env.run(until=float(cfg.horizon_periods))
    _update_queue_area()

    wait_median = float(np.median(wait_times)) if wait_times else None
    wait_p90 = float(np.percentile(wait_times, 90, method="linear")) if wait_times else None
    throughput = float(completed) / float(cfg.horizon_periods)
    utilization = min(
        1.0,
        total_busy_time / float(cfg.service_channels * cfg.horizon_periods),
    )
    mean_queue = queue_area / float(cfg.horizon_periods)

    return {
        "WAIT_MEDIAN": wait_median,
        "WAIT_P90": wait_p90,
        "COMPLETED_COUNT": float(completed),
        "THROUGHPUT": throughput,
        "RESOURCE_UTILIZATION": utilization,
        "QUEUE_SUMMARY": mean_queue,
    }


def run_scenario_simulation(cfg: ScenarioSimConfig) -> list[AggregatedMetricResult]:
    """Run all replications for a scenario and summarize metrics with Student's t CIs."""
    per_metric: dict[str, list[float]] = {code: [] for code in METRIC_REGISTRY}

    for rep_idx in range(cfg.replications):
        rep_out = _run_single_replication(cfg, cfg.seed + rep_idx)
        for code, val in rep_out.items():
            if val is not None and np.isfinite(val):
                per_metric[code].append(float(val))

    results: list[AggregatedMetricResult] = []
    for code, mdef in METRIC_REGISTRY.items():
        vals = per_metric[code]
        summary: UncertaintyEstimate | None = summarize_replications(vals)
        if summary is None:
            results.append(
                AggregatedMetricResult(
                    metric_code=code,
                    value=None,
                    unit=mdef.unit,
                    definition_version=mdef.definition_version,
                    availability_status=AvailabilityStatus.UNAVAILABLE.value,
                    lower_bound=None,
                    upper_bound=None,
                    uncertainty_method=None,
                )
            )
        else:
            results.append(
                AggregatedMetricResult(
                    metric_code=code,
                    value=round(summary.mean, 6),
                    unit=mdef.unit,
                    definition_version=mdef.definition_version,
                    availability_status=AvailabilityStatus.AVAILABLE.value,
                    lower_bound=round(summary.lower_bound, 6)
                    if summary.lower_bound is not None
                    else None,
                    upper_bound=round(summary.upper_bound, 6)
                    if summary.upper_bound is not None
                    else None,
                    uncertainty_method=summary.uncertainty_method,
                )
            )
    return results
