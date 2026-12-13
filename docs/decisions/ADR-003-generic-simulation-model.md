# ADR-003: Generic Fictional Service-Process Simulation Contract (Phase 03)

- **Status:** Accepted (Phase 03 Prerequisite)
- **Date:** 2026-12-13

## 1. Scope & Independence Boundaries
The simulation environment uses `SimPy` to model an **abstract generic multi-channel service queue**. It is strictly independent of physical fuel station geometry, pump/nozzle hardware, hazardous processes, or site-specific layouts.

## 2. Scenario Input Contract
Each scenario configuration specifies:
- `service_channels` (`int`, `1..20`): Parallel abstract service resources (`simpy.Resource(env, capacity=service_channels)`).
- `arrival_rate_per_period` (`float`, `> 0`, `<= 10000`): Mean Poisson arrivals per abstract period (may be supplied explicitly or derived from dataset mean demand).
- `mean_service_time` (`float`, `> 0`, `<= 100`): Mean exponential service time in abstract time units (`ABSTRACT_TIME`).
- `horizon_periods` (`int`, `1..100`, default `24`): Simulation horizon in abstract periods.
- `replications` (`int`, `1..100`, default `30`): Number of independent seeded replications (`seed + rep_idx` using `numpy.random.Generator(PCG64)`).

## 3. Metric Definitions (`metric_definition_version = "1.0.0"`)
- `WAIT_MEDIAN` (`ABSTRACT_TIME`): Mean across replications of median per-entity queue wait time. `UNAVAILABLE` if zero entities waited.
- `WAIT_P90` (`ABSTRACT_TIME`): Mean across replications of 90th-percentile queue wait time (`np.percentile(..., 90, method="linear")`).
- `COMPLETED_COUNT` (`COUNT`): Mean across replications of entities completing service within `horizon_periods`.
- `THROUGHPUT` (`COUNT_PER_PERIOD`): `COMPLETED_COUNT / horizon_periods`.
- `RESOURCE_UTILIZATION` (`RATIO`): `total_busy_time / (service_channels * horizon_periods)` averaged across replications (`[0.0, 1.0]`).
- `QUEUE_SUMMARY` (`COUNT`): Time-averaged queue length across `horizon_periods`, averaged across replications.

## 4. Uncertainty Bounds
When `replications >= 2`, 95% confidence intervals are computed using Student's *t* critical value (`scipy.stats.t.ppf(0.975, df=n-1)`) as `mean ± t_crit * (sample_std / sqrt(n))`. When `replications < 2`, bounds remain `null`.
