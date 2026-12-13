# ADR-004: Advisory Decision Methodology and Comparison Rules (Phase 05)

- **Status:** Accepted (Phase 05 Prerequisite)
- **Date:** 2026-12-13

## 1. Scenario Comparison
For baseline value `B` and alternative value `A` with matching `metric_code`, `unit`, and `metric_definition_version`:
- `absolute_difference = A - B`
- `relative_difference_percent = ((A - B) / B) * 100` when `B != 0`; `null` (`UNDEFINED`) when `B == 0`.

## 2. Supported Decision Objectives
- `MINIMIZE_WAIT_P90` (`WAIT_P90`, `LOWER_IS_BETTER`)
- `MINIMIZE_WAIT_MEDIAN` (`WAIT_MEDIAN`, `LOWER_IS_BETTER`)
- `MAXIMIZE_THROUGHPUT` (`THROUGHPUT`, `HIGHER_IS_BETTER`)

## 3. Generic Eligibility Constraints
Optional per-request thresholds:
- `max_utilization` (`RESOURCE_UTILIZATION <= max_utilization`)
- `max_wait_p90` (`WAIT_P90 <= max_wait_p90`)
- `min_completed_count` (`COMPLETED_COUNT >= min_completed_count`)

## 4. Decision Outcome Rules
1. `NO_FEASIBLE_SCENARIO`: No scenario satisfies all constraints, or primary metric is unavailable across all scenarios. (`selected_scenario_id = null`)
2. `BASELINE_PREFERRED`: Baseline is feasible and no feasible alternative improves upon baseline on the primary objective. (`selected_scenario_id = baseline.id`)
3. `ALTERNATIVE_PREFERRED`: A feasible alternative improves upon baseline on the primary objective **and** its 95% Student's *t* confidence interval does not overlap with baseline's 95% CI. (`selected_scenario_id = best_alternative.id`)
4. `INCONCLUSIVE`: A feasible alternative shows a point-estimate improvement over baseline (or baseline is infeasible while an alternative is feasible without baseline reference), but 95% CIs overlap or uncertainty bounds are unavailable (`replications < 2`). (`selected_scenario_id = null`)
