# HP ForecourtIQ — Analytical Engine Specification

## Document Information

| Attribute | Value |
|---|---|
| Product | HP ForecourtIQ |
| Document | Analytical Engine Specification |
| Version | 2.0 |
| Engine Architecture | Modular Computational Services |
| Programming Language | Python |
| Numerical Libraries | NumPy and Pandas |
| Forecast Evaluation | Statistical Baseline and Candidate Methods |
| Experiment Framework | SimPy |
| Decision Methodology | Explainable Evidence-Based Evaluation |
| Status | Proposed Engineering Specification |

---

# 1. Document Purpose

This document defines the analytical methodology and computational responsibilities of HP ForecourtIQ.

The development agent must use this document when implementing:

- Historical descriptive analytics.
- Time-series preparation.
- Demand forecasting.
- Forecast evaluation.
- Generic fictional service experimentation.
- Performance metric calculation.
- Statistical uncertainty evaluation.
- Scenario comparison.
- Decision intelligence.
- Recommendation explanations.
- Illustrative business calculations.
- Analytical reproducibility.
- Numerical verification.

All significant analytical outputs must originate from actual computational services.

Hardcoded analytical results, predetermined recommendations and fabricated accuracy values are prohibited.

The analytical engine must remain independent of actual fuel equipment, physical facilities, sensitive infrastructure and safety-critical operations.

---

# 2. Analytical Engine Objectives

## AN-OBJ-001 — Computational Correctness

Ensure that analytical outputs correspond to documented mathematical definitions.

## AN-OBJ-002 — Predictive Intelligence

Generate supported demand forecasts from validated aggregate historical observations.

## AN-OBJ-003 — Comparative Experimentation

Enable reproducible comparison of generic fictional service scenarios.

## AN-OBJ-004 — Statistical Transparency

Communicate relevant variability, uncertainty and analytical limitations.

## AN-OBJ-005 — Explainable Decisions

Generate advisory recommendations from structured comparative evidence.

## AN-OBJ-006 — Reproducibility

Preserve sufficient configuration and methodology information to reproduce supported results.

## AN-OBJ-007 — Business Interpretation

Translate eligible analytical outcomes into illustrative business opportunity estimates.

## AN-OBJ-008 — Independent Verification

Allow analytical services to be tested independently of frontend rendering and persistence.

## AN-OBJ-009 — Responsible Interpretation

Distinguish computational findings from verified real-world business outcomes.

---

# 3. Analytical Engine Architecture

The analytical engine consists of the following modules.

| Module ID | Module | Responsibility |
|---|---|---|
| AN-MOD-01 | Descriptive Analytics | Historical statistical summaries |
| AN-MOD-02 | Time-Series Preparation | Ordered forecasting inputs |
| AN-MOD-03 | Forecasting Engine | Demand predictions |
| AN-MOD-04 | Forecast Evaluation | Baseline and candidate comparison |
| AN-MOD-05 | Experiment Engine | Fictional service-process experiments |
| AN-MOD-06 | Metrics Engine | Calculated performance indicators |
| AN-MOD-07 | Uncertainty Engine | Statistical evidence summarization |
| AN-MOD-08 | Comparison Engine | Comparative analytical differences |
| AN-MOD-09 | Decision Engine | Supported advisory outcomes |
| AN-MOD-10 | Explanation Engine | Structured analytical explanations |
| AN-MOD-11 | RevenueGuard Engine | Illustrative business calculations |

Each module must have an identifiable responsibility.

Avoid implementing all analytical capabilities in a single oversized Python module.

---

# 4. Analytical Processing Workflow

The primary analytical workflow is:

Validated Aggregate Data

→ Historical Descriptive Analysis

→ Time-Series Preparation

→ Forecast Generation

→ Forecast Evaluation

→ Fictional Experiment Configuration

→ Repeated Computational Evaluation

→ Performance Measurement

→ Statistical Summarization

→ Scenario Comparison

→ Decision Evaluation

→ Structured Explanation

→ Optional Business Opportunity Calculation

Every stage must validate its required analytical inputs.

An unsuccessful or unavailable upstream operation must not silently generate fictional downstream results.

---

# 5. Analytical Methodology Versioning

Maintain identifiable versions for:

| Methodology | Proposed Initial Version |
|---|---|
| Descriptive analytics | 1.0.0 |
| Forecast preparation | 1.0.0 |
| Forecast evaluation | 1.0.0 |
| Fictional experiment model | 1.0.0 |
| Metric definitions | 1.0.0 |
| Uncertainty evaluation | 1.0.0 |
| Scenario comparison | 1.0.0 |
| Decision methodology | 1.0.0 |
| Financial calculation | 1.0.0 |

Version identifiers must be preserved in relevant analytical records.

Changing a calculation definition must not silently alter the interpretation of historical results.

Recalculated results must be separately identifiable.

---

# 6. Approved Analytical Scope

The engine operates using:

- Validated anonymous aggregate observations.
- Reproducibly generated synthetic datasets.
- Generic mathematical service-process representations.
- Fictional analytical configurations.
- Explicitly supplied illustrative economic assumptions.

The engine must not represent:

- Physical fuel infrastructure.
- Actual fuel dispensing equipment.
- Real facility layouts.
- Site-specific operational weaknesses.
- Hazardous material handling.
- Sensitive infrastructure configurations.
- Safety-critical control logic.
- Automatic physical interventions.

Observed aggregate information may support descriptive analytics and forecasting where appropriately approved.

The experimentation engine must remain a generic fictional computational environment.

---

# 7. Numerical Processing Standards

## AN-NUM-001 — Finite Values

All numerical analytical inputs and outputs must be checked for unsupported non-finite values.

NaN and infinity must not be serialized as valid analytical results.

## AN-NUM-002 — Intermediate Precision

Preserve appropriate numerical precision throughout intermediate calculations.

Round values at the appropriate presentation boundary unless a documented calculation rule requires earlier rounding.

## AN-NUM-003 — Missing Values

Missing and undefined analytical quantities must remain distinguishable from numerical zero.

## AN-NUM-004 — Count Integrity

Observed count fields must remain non-negative integers.

Forecast estimates may contain fractional expected counts where justified.

Fractional forecast estimates must not be described as observed counts.

## AN-NUM-005 — Unit Consistency

Every analytical metric must use a documented unit.

## AN-NUM-006 — Numerical Verification

Use independently established expected values to test significant numerical calculations.

Proposed floating-point verification tolerances:

- Relative tolerance: 1e-6.
- Absolute tolerance: 1e-8.

Individual calculations may require different justified tolerances.

Do not use excessively permissive tolerances to conceal numerical defects.

---

# 8. Historical Descriptive Analytics

The descriptive analytics engine consumes accepted immutable dataset versions.

For a historical demand sequence:

    x = [x1, x2, ..., xn]

The following statistics must be supported.

## AN-DES-001 — Observation Count

    n = number of accepted observations

Missing required observations are not valid records.

## AN-DES-002 — Total Observed Demand

    total_demand = sum(x)

Unit: COUNT.

## AN-DES-003 — Mean Observed Demand

    mean_demand = sum(x) / n

Unit: COUNT per observation period.

Undefined when no observations exist.

## AN-DES-004 — Median Observed Demand

The median is the middle value of the ordered observation sequence.

For an even number of observations, use the arithmetic mean of the two middle values.

## AN-DES-005 — Minimum Demand

    minimum_demand = min(x)

## AN-DES-006 — Maximum Demand

    maximum_demand = max(x)

## AN-DES-007 — Standard Deviation

Use sample standard deviation for historical variability reporting:

    sample_variance = sum((xi - mean)^2) / (n - 1)

    sample_standard_deviation = sqrt(sample_variance)

The metric is undefined when fewer than two observations exist.

## AN-DES-008 — Zero Observation Count

Count observations whose demand_count equals zero.

Zero remains a valid observation.

## AN-DES-009 — Optional Completion Coverage

Count observations with an available completed_count field.

## AN-DES-010 — Missing Completion Count

Count accepted observations where completed_count is null.

Do not replace missing completion values with zero.

---

# 9. Historical Analytics Verification Example

Controlled fictional sequence:

    [10, 20, 30, 40, 50]

Expected results:

| Metric | Expected Value |
|---|---|
| Observation count | 5 |
| Total | 150 |
| Mean | 30 |
| Median | 30 |
| Minimum | 10 |
| Maximum | 50 |
| Sample variance | 250 |
| Sample standard deviation | 15.8113883 |
| Zero observation count | 0 |

This fixture provides independently calculable expected values.

The fixture does not represent an actual HPCL dataset.

Automated tests must calculate and compare the actual service output.

---

# 10. Time-Series Preparation

## AN-TS-001 — Forecast Target

The initial forecasting target is:

    demand_count

## AN-TS-002 — Input Ordering

Observations must be ordered chronologically according to period_index and period_start.

## AN-TS-003 — Supported Frequency

Initial supported aggregate frequencies:

- DAILY
- WEEKLY

The analytical engine must use the frequency preserved in dataset metadata.

## AN-TS-004 — Missing Periods

Forecasting methods requiring regular sequences must reject datasets containing unsupported gaps.

Do not silently interpolate, insert or fabricate missing historical observations.

## AN-TS-005 — Input Provenance

Preserve the originating dataset version identifier.

## AN-TS-006 — Future Information Boundary

Forecast evaluation must not use future observations when constructing predictions for earlier periods.

Randomly shuffled train-test partitions are prohibited for the initial chronological forecasting workflow.

---

# 11. Forecasting Method Selection

The initial application should prioritize understandable forecasting methods.

Proposed mandatory methods:

- NAIVE_LAST_VALUE
- ROLLING_MEAN

Optional future methods may include appropriately evaluated statistical or machine-learning methods.

An advanced method must not be included merely to support an artificial intelligence branding claim.

Forecast methodology selection must depend on measured analytical evidence.

---

# 12. Naive Baseline Forecast

## Method Code

    NAIVE_LAST_VALUE

## Purpose

Provide a simple reference forecasting method.

## Mathematical Definition

For an observed historical sequence ending at observation xt:

    forecast = xt

For a fixed multi-period forecast without additional observations, the initial naive baseline repeats the final available observation.

## Example

Historical sequence:

    [10, 12, 14, 16]

Three-period forecast:

    [16, 16, 16]

## Properties

- Transparent.
- Computationally inexpensive.
- Easy to reproduce.
- Suitable as a baseline comparison.

## Limitations

The method does not independently account for trend, seasonality or more complex temporal patterns.

The application must communicate these limitations.

---

# 13. Rolling Mean Forecast

## Method Code

    ROLLING_MEAN

## Purpose

Provide a lightweight candidate forecasting method that smooths recent historical observations.

## Mathematical Definition

For a supported window containing k observations:

    forecast = sum(last k observations) / k

## Proposed Window

    window_size = 3

This is a proposed mathematical modelling default.

The final supported window configuration must be reviewed during Phase 00.

## Example

Historical sequence:

    [10, 12, 14, 16]

For a window of three observations:

    forecast = (12 + 14 + 16) / 3

    forecast = 14

## Multi-Period Behaviour

The initial implementation may repeat the final calculated rolling mean across the requested forecast horizon.

This behaviour must be explicitly documented.

Do not mix fixed-horizon and recursive forecasting methods without identifying the distinction.

## Limitations

Rolling averages may respond slowly to abrupt changes and persistent trends.

The candidate method must be evaluated against the naive baseline.

---

# 14. Forecasting Configuration Contract

The forecast configuration should preserve:

| Field | Meaning |
|---|---|
| dataset_version_id | Originating accepted dataset |
| method_code | Supported method or AUTO selection |
| forecast_period_count | Requested prediction periods |
| window_size | Rolling mean configuration, where applicable |
| evaluation_strategy | Approved chronological methodology |
| methodology_version | Implementation version |

Only supported configuration fields may be accepted.

Unsupported fields must produce validation errors.

Forecast period limits and minimum historical requirements must be established as software-level analytical constraints.

---

# 15. Chronological Forecast Evaluation

## AN-EVL-001 — Evaluation Strategy

Use chronological rolling-origin or another explicitly approved time-series evaluation strategy.

At each evaluated historical position, a method may use only observations available before that position.

## AN-EVL-002 — Comparable Evaluation Points

The baseline and candidate methods must be evaluated against the same historical observations.

Do not compare error metrics calculated over materially different evaluation periods without explicit qualification.

## AN-EVL-003 — Proposed Minimum History

For the initial supported evaluation workflow, propose:

- Minimum accepted historical observations for evaluated forecasting: 14.
- Minimum evaluated historical predictions: 5.
- Rolling mean window: 3.

These are engineering defaults for generic mathematical sequences.

They are not verified retail-specific forecasting requirements.

## AN-EVL-004 — Evaluation Metadata

Preserve:

- Evaluation strategy.
- Evaluation start.
- Evaluation end.
- Number of evaluated predictions.
- Method configuration.
- Actual evaluated values.
- Predicted evaluated values.
- Calculated error metrics.

## AN-EVL-005 — Evaluation Interpretation

One-step historical prediction performance must not automatically be described as verified multi-period forecasting accuracy.

The application must identify the evaluated prediction horizon.

---

# 16. Forecast Error Metrics

## AN-ERR-001 — Mean Absolute Error

Metric code:

    MAE

Definition:

    MAE = sum(abs(actual - prediction)) / n

MAE is the primary initial method-comparison metric.

Lower values indicate smaller average absolute prediction errors.

## AN-ERR-002 — Root Mean Squared Error

Metric code:

    RMSE

Definition:

    RMSE = sqrt(sum((actual - prediction)^2) / n)

RMSE gives greater weight to larger individual prediction errors.

This metric may be included as a supporting evaluation measurement.

## AN-ERR-003 — Mean Absolute Percentage Error

Metric code:

    MAPE

MAPE is not mandatory for the initial release because actual values may be zero.

Do not calculate or display MAPE without an explicit valid-zero handling policy.

## AN-ERR-004 — Undefined Evaluation

When no valid evaluated observations exist, forecast-error metrics remain unavailable.

Do not report unavailable evaluation as zero error.

---

# 17. Forecast Error Verification Example

Controlled mathematical fixture:

    Actual values:    [10, 20, 30]
    Predicted values: [12, 18, 33]

Absolute errors:

    [2, 2, 3]

Expected MAE:

    7 / 3 = 2.3333333

Squared errors:

    [4, 4, 9]

Expected RMSE:

    sqrt(17 / 3) = 2.3804761

These values must be included in independent numerical verification.

---

# 18. Automatic Forecast Method Selection

When AUTO is supported, the selection service must:

1. Validate the eligible forecasting methods.
2. Evaluate them using the same historical evaluation points.
3. Calculate the approved error metrics.
4. Compare their measured performance.
5. Select the supported method according to documented rules.
6. Preserve the selection evidence.

## Proposed Selection Rules

- Prefer the method with lower compatible MAE.
- Retain the simpler baseline when errors are effectively equal.
- Reject comparisons when evaluation evidence is incompatible.
- Return an unavailable state when mandatory evaluation cannot be performed.

Numerical tie tolerance must follow the approved numerical verification policy.

## Forecast Selection Outcomes

- BASELINE_SELECTED
- CANDIDATE_SELECTED
- INSUFFICIENT_EVIDENCE
- FORECAST_UNAVAILABLE

Do not describe a method as universally superior based on one dataset.

---

# 19. Forecast Result Contract

A completed forecast must preserve:

- Forecast identifier.
- Dataset version identifier.
- Source classification.
- Selected method.
- Forecast period count.
- Predicted values.
- Evaluation results.
- Methodology version.
- Configuration.
- Relevant limitations.
- Completion timestamp.

Forecast estimates must remain visually distinguishable from historical observations.

Forecast uncertainty bounds must remain unavailable unless an approved uncertainty methodology has actually produced them.

---

# 20. Generic Experiment Engine

## 20.1 Purpose

The experiment engine provides a computational environment for evaluating fictional customer-service processes.

The engine supports transparent software-level comparisons of hypothetical configurations.

## 20.2 Framework

SimPy is the proposed process-based discrete-event simulation framework.

## 20.3 Model Boundary

The model represents generic abstract service entities and computational events.

The model must remain independent of:

- Actual retail facility geometry.
- Real fuel equipment.
- Physical resource placement.
- Sensitive site-specific conditions.
- Hazardous operational processes.
- Actual infrastructure limitations.

## 20.4 Analytical Interpretation

Experiment outputs describe the behaviour of the configured fictional model.

They do not establish expected performance at a particular HPCL outlet.

## 20.5 Implementation Responsibility

The development agent must implement and verify the approved generic model during Phase 03.

The exact fictional model contract must be reviewed before implementation to ensure that it remains within the authorized scope.

---

# 21. Experiment Configuration Architecture

Each comparative experiment must preserve:

- Experiment identifier.
- Fictional input source.
- Model version.
- Baseline scenario.
- Alternative scenarios.
- Approved abstract assumptions.
- Requested evaluation count.
- Reproducibility metadata.
- Software workload limits.

The initial comparative workflow must support:

- Exactly one baseline.
- At least two alternatives.

All compared scenarios must belong to the same experiment.

Configuration changes must produce distinguishable analytical records.

The experiment must not expose actual facility configurations or equipment-related parameters.

---

# 22. Experiment Lifecycle

Supported lifecycle states:

- CONFIGURED
- RUNNING
- COMPLETED
- FAILED

## CONFIGURED

A validated analytical configuration exists, but computation has not completed.

## RUNNING

The application is executing the approved fictional analytical operation.

## COMPLETED

All required computational outputs have been generated and persisted successfully.

## FAILED

Execution could not complete according to its approved requirements.

An incomplete computation must not be represented as a completed experiment.

---

# 23. Repeated Evaluation Policy

Repeated computational evaluation is necessary when a fictional model incorporates controlled randomness.

The engine must distinguish:

- Requested evaluation count.
- Completed evaluation count.
- Failed evaluation count.
- Scenario-level results.
- Aggregate analytical summaries.

## Proposed Software Evaluation Defaults

- Development verification: 30 repeated evaluations.
- Formal analytical evaluation: 100 repeated evaluations, subject to performance verification.

These values are proposed computational experiment defaults.

They are not guarantees of statistical sufficiency.

If a smaller evaluation count produces inadequate evidence, the application must communicate that limitation.

Do not claim statistical certainty solely because a specified number of evaluations completed.

---

# 24. Reproducibility Architecture

Where controlled randomness is used, preserve:

- Experiment configuration.
- Input data identity.
- Randomness identifier.
- Approved randomness-management strategy.
- Analytical methodology version.
- Relevant dependency versions.
- Application version.

Equivalent supported experiments executed under the same documented environment must produce equivalent results within approved tolerances.

Comparative evaluation must use a consistent experimental methodology.

Do not claim reproducibility across untested dependency or platform changes.

Generated timestamps and identifiers may differ without changing computational equivalence.

---

# 25. Analytical Metrics Registry

The metric registry defines the authoritative analytical meaning of supported result fields.

Proposed initial metric categories:

| Metric Code | Description | Unit |
|---|---|---|
| WAIT_MEDIAN | Median fictional waiting measurement | ABSTRACT_TIME |
| WAIT_P90 | 90th-percentile fictional waiting measurement | ABSTRACT_TIME |
| COMPLETED_COUNT | Completed fictional service observations | COUNT |
| THROUGHPUT | Completed observations per analytical period | COUNT_PER_PERIOD |
| RESOURCE_UTILIZATION | Generic model resource-use proportion | RATIO |
| QUEUE_SUMMARY | Approved fictional queue summary | COUNT |

Exact model-specific measurement boundaries must be established before Phase 03 implementation.

These metrics represent fictional computational model behaviour.

They must not be interpreted as actual facility performance.

---

# 26. Waiting-Time Summary Definitions

For a valid numerical sequence of fictional waiting observations:

    w = [w1, w2, ..., wn]

## Median

The middle value of the ordered observations.

For an even number of observations, use the mean of the two central values.

## P90

The 90th percentile of the observation sequence.

Use a documented percentile calculation convention consistently across the application.

Proposed numerical convention:

    NumPy percentile with linear interpolation.

The selected convention and dependency version must be preserved.

## Empty Observation Handling

When no eligible waiting observations exist:

- Median is unavailable.
- P90 is unavailable.
- Do not substitute numerical zero.

Zero is valid only when supported by actual numerical observations.

---

# 27. Percentile Verification Example

Controlled mathematical sequence:

    [0, 1, 2, 3, 4]

Expected median:

    2

Expected P90 using linear interpolation:

    3.6

The values are abstract numerical test observations.

The fixture must not be described as measured waiting times at a real retail outlet.

---

# 28. Performance Metric Integrity

Every calculated performance indicator must preserve:

- Metric code.
- Metric definition version.
- Numerical value or appropriate availability status.
- Measurement unit.
- Originating scenario.
- Originating execution run.
- Relevant calculation metadata.

The metrics engine must not invent performance values when required observations are unavailable.

The same metric code must retain the same meaning across all compared scenarios.

Metric definition changes require versioning and corresponding verification.

---

# 29. Statistical Summarization

For repeated fictional analytical outputs, the uncertainty engine may calculate:

- Number of valid results.
- Mean.
- Median.
- Sample standard deviation.
- Minimum.
- Maximum.
- Appropriate empirical quantiles.
- Approved confidence interval estimates.

Statistical summaries must identify the quantity being summarized.

The application must distinguish:

- Variation between individual observations.
- Variation between repeated computational evaluations.
- Uncertainty in an estimated summary.
- Uncertainty about the applicability of the underlying model.

These categories must not be used interchangeably.

---

# 30. Confidence Interval Policy

Confidence intervals may be displayed only when calculated through an approved statistical methodology.

For an appropriate sample of independent numerical observations, a confidence interval for the mean may use:

    sample_mean ± critical_value × standard_error

Where:

    standard_error = sample_standard_deviation / sqrt(n)

For small samples with unknown population variance, an appropriate Student's t critical value may be used.

Any additional statistical dependency must be reviewed before introduction.

## Interpretation Requirements

A confidence interval for a model-generated summary does not establish that actual real-world outcomes will fall within that interval.

Model assumptions, input validity and real-world applicability remain separate sources of uncertainty.

## Unavailable Confidence Intervals

When the approved statistical prerequisites are not satisfied, return an unavailable interval rather than a fabricated confidence range.

---

# 31. Uncertainty Result Contract

Each supported uncertainty summary should preserve:

| Field | Meaning |
|---|---|
| estimate | Calculated central estimate |
| lower_bound | Calculated lower interval bound |
| upper_bound | Calculated upper interval bound |
| confidence_level | Supported statistical level |
| sample_count | Number of eligible observations |
| uncertainty_method | Documented calculation methodology |
| availability_status | Availability classification |
| limitations | Interpretation boundaries |

The confidence level must correspond to the implemented statistical method.

Do not use arbitrary confidence percentages to make recommendations appear more authoritative.

---

# 32. Scenario Comparison Engine

The comparison engine consumes completed compatible analytical result records.

Its responsibilities include:

- Validating experiment completeness.
- Retrieving baseline results.
- Retrieving alternative results.
- Checking metric compatibility.
- Calculating comparative differences.
- Preserving uncertainty information.
- Preparing structured comparative evidence.

The comparison engine does not independently execute real-world changes.

It must not infer an actual facility intervention from a fictional configuration.

---

# 33. Comparative Difference Calculations

For a baseline value B and alternative value A:

## Absolute Difference

    absolute_difference = A - B

## Relative Difference

When B is not zero:

    relative_difference_percent = ((A - B) / B) × 100

When B equals zero, relative difference is undefined.

The absolute difference may remain valid.

## Interpretation

A positive difference is not universally favourable.

A negative difference is not universally unfavourable.

Interpretation depends on the documented metric meaning and configured analytical objective.

The application must not display all changes as improvements.

---

# 34. Comparative Calculation Verification

## Fixture 1 — Positive Difference

    Baseline = 100
    Alternative = 120

Expected:

    Absolute difference = 20
    Relative difference = 20%

## Fixture 2 — Negative Difference

    Baseline = 100
    Alternative = 80

Expected:

    Absolute difference = -20
    Relative difference = -20%

## Fixture 3 — Zero Baseline

    Baseline = 0
    Alternative = 10

Expected:

    Absolute difference = 10
    Relative difference = UNDEFINED

## Fixture 4 — Equal Values

    Baseline = 50
    Alternative = 50

Expected:

    Absolute difference = 0
    Relative difference = 0%

These controlled fixtures must pass before the comparative calculations are approved.

---

# 35. Decision Intelligence Engine

## Purpose

Generate transparent advisory outcomes from approved fictional comparative evidence.

## Responsibilities

- Validate comparative evidence.
- Validate the selected analytical objective.
- Evaluate applicable generic constraints.
- Identify eligible candidates.
- Assess relevant uncertainty.
- Return the appropriate decision outcome.
- Generate structured supporting evidence.

The engine must not assume that an alternative scenario is preferable.

The exact approved objective and constraint registry must remain independent of actual facility operating requirements.

---

# 36. Supported Decision Outcomes

## ALTERNATIVE_PREFERRED

The approved methodology supports a particular fictional alternative.

The result must identify the selected scenario and supporting evidence.

## BASELINE_PREFERRED

The evidence supports retaining the reference scenario.

The application must not fabricate an improvement attributable to an alternative.

## INCONCLUSIVE

Available evidence is insufficient to establish a defensible preference.

No preferred scenario is selected.

## NO_FEASIBLE_SCENARIO

No candidate satisfies the approved analytical eligibility requirements.

No ineligible scenario may be presented as preferred.

---

# 37. Decision Evaluation Principles

The decision engine must:

- Use actual computed comparative evidence.
- Preserve the selected objective.
- Preserve the approved evaluation constraints.
- Identify missing required metrics.
- Consider relevant uncertainty.
- Avoid predetermined winners.
- Preserve the reason for its conclusion.
- Remain advisory.

A recommendation must not be generated when mandatory evidence is missing or incompatible.

Where several alternatives cannot be meaningfully distinguished, the engine must support an inconclusive outcome.

The detailed generic decision rule configuration requires approval before Phase 05 implementation.

---

# 38. Explainability Engine

The explanation engine translates structured analytical evidence into understandable application content.

An external LLM is not required.

## Explanation Structure

Each recommendation explanation must contain:

1. Decision outcome.
2. Evaluated objective.
3. Relevant scenario references.
4. Applicable eligibility requirements.
5. Calculated comparative evidence.
6. Relevant uncertainty.
7. Important assumptions.
8. Analytical limitations.
9. Advisory interpretation.

Explanations must use actual calculated evidence.

Do not introduce unsupported causal statements or financial claims.

## Example Explanation Structure

Decision outcome: INCONCLUSIVE.

Reason: The available comparative evidence does not establish a sufficiently supported preference.

Evidence: Referenced calculated metric records.

Limitation: The evaluation represents a fictional computational model and does not establish actual HPCL performance.

The example illustrates an explanation structure, not a hardcoded recommendation.

---

# 39. Recommendation Evidence Contract

Each structured evidence item should contain:

- Evidence identifier.
- Recommendation identifier.
- Evidence category.
- Associated scenario reference.
- Associated metric reference where applicable.
- Calculated value where applicable.
- Measurement unit.
- Explanation text.
- Relevant limitation.
- Display order.

Evidence categories:

- OBJECTIVE
- METRIC_COMPARISON
- CONSTRAINT_EVALUATION
- UNCERTAINTY
- ELIGIBILITY
- ASSUMPTION
- LIMITATION

Every evidence item must remain traceable to actual application records or declared analytical assumptions.

---

# 40. RevenueGuard Analytical Engine

RevenueGuard is an illustrative business intelligence extension.

It converts an approved fictional analytical difference into a monetary estimate using an explicitly supplied economic assumption.

It must not claim to measure actual HPCL historical revenue losses.

## RevenueGuard Input Categories

- Completed experiment reference.
- Baseline result reference.
- Alternative result reference.
- Relevant calculated difference.
- Explicit economic assumption.
- Supported currency.
- Calculation methodology version.

Missing economic assumptions must prevent monetary calculation.

---

# 41. Illustrative Financial Calculation

For a fictional analytical quantity difference D and explicitly supplied value V per unit:

    illustrative_amount = D × V

The financial interpretation depends on the meaning of V.

If V represents assumed revenue per unit, the result represents an illustrative revenue difference.

If V represents assumed contribution per unit, the result represents an illustrative contribution difference.

Neither result automatically represents net profit.

## Numerical Rules

- Use Decimal arithmetic where appropriate.
- Preserve positive results.
- Preserve zero results.
- Preserve negative results.
- Apply the approved currency rounding policy.
- Persist monetary values using minor currency units.

Do not silently clamp negative financial results to zero.

---

# 42. RevenueGuard Verification Example

Controlled fictional financial fixture:

    Analytical quantity difference = 10
    Assumed value per unit = INR 50

Expected illustrative amount:

    INR 500

Expected persisted value:

    50000 minor currency units

This is a mathematical verification fixture.

It does not establish actual HPCL revenue, financial performance or a recommended economic assumption.

Additional verification must include:

- Zero analytical difference.
- Negative analytical difference.
- Missing economic assumption.
- Invalid economic assumption.
- Currency rounding.
- Historical assumption preservation.

---

# 43. Financial Result Classification

Every financial result must preserve an explicit classification.

Supported proposed categories:

- ILLUSTRATIVE_REVENUE_DIFFERENCE
- ILLUSTRATIVE_CONTRIBUTION_DIFFERENCE

Do not introduce:

- VERIFIED_REVENUE_LOSS
- RECOVERED_REVENUE
- GUARANTEED_SAVINGS
- VERIFIED_PROFIT

Without independently approved supporting evidence and corresponding product requirements.

The interface must not annualize an illustrative result without explicitly documented and justified assumptions.

---

# 44. NetworkFlow Analytical Engine

NetworkFlow remains an optional aggregate benchmarking extension.

It may compare compatible anonymous analytical summaries.

The engine must verify:

- Compatible metric definitions.
- Compatible measurement units.
- Comparable analytical coverage.
- Source classification.
- Methodology version.

The engine may calculate documented descriptive differences across anonymous summary records.

It must not analyze actual facility vulnerabilities, detailed physical network conditions, geographic routing or site-specific intervention opportunities.

Incompatible summary records must remain unavailable for direct comparison.

---

# 45. Analytical Availability Model

All significant calculated metrics must use the approved availability classification.

## AVAILABLE

A valid finite calculated value exists.

## UNAVAILABLE

Required analytical evidence is absent.

## UNDEFINED

The requested mathematical quantity cannot be calculated under the applicable definition.

## NOT_APPLICABLE

The measurement does not apply to the selected configuration.

Unavailable results must not be displayed as zero.

---

# 46. Analytical Error Categories

Proposed analytical error codes:

| Error Code | Meaning |
|---|---|
| INVALID_ANALYTICAL_INPUT | Input does not satisfy the analytical contract |
| INSUFFICIENT_HISTORY | Forecasting prerequisites are not satisfied |
| UNSUPPORTED_METHOD | Requested methodology is unavailable |
| INCOMPATIBLE_SEQUENCE | Input sequence is analytically incompatible |
| NON_FINITE_RESULT | Unsupported numerical result produced |
| INCOMPLETE_EXPERIMENT | Required computational evidence is missing |
| INCOMPATIBLE_METRIC | Metric definitions or units differ |
| INSUFFICIENT_EVIDENCE | Required decision evidence is unavailable |
| INVALID_FINANCIAL_ASSUMPTION | Economic assumption is unsupported |
| ANALYTICAL_EXECUTION_FAILED | Computation could not complete |

Map analytical errors to the approved application error contract.

A successfully evaluated inconclusive decision must not automatically be treated as a system failure.

---

# 47. Backend Analytical Module Organization

Proposed directory structure:

    backend/app/analytics/
    ├── descriptive/
    │   ├── statistics.py
    │   └── summaries.py
    ├── forecasting/
    │   ├── preparation.py
    │   ├── baseline.py
    │   ├── rolling_mean.py
    │   ├── evaluation.py
    │   └── selection.py
    ├── simulation/
    │   ├── contracts.py
    │   ├── model.py
    │   ├── execution.py
    │   └── reproducibility.py
    ├── metrics/
    │   ├── registry.py
    │   ├── calculations.py
    │   └── validation.py
    ├── uncertainty/
    │   ├── summaries.py
    │   └── intervals.py
    ├── comparisons/
    │   └── differences.py
    ├── decisions/
    │   ├── contracts.py
    │   ├── evaluation.py
    │   └── explanations.py
    └── financial/
        ├── calculations.py
        └── validation.py

This is a proposed responsibility-based structure.

Only create modules associated with the currently authorized implementation scope.

---

# 48. Analytical Service Design Rules

Analytical functions should:

- Accept explicit validated inputs.
- Return structured outputs.
- Avoid unnecessary global mutable state.
- Remain independently testable.
- Preserve meaningful numerical precision.
- Detect unsupported calculations.
- Avoid direct dependencies on frontend components.
- Avoid direct dependencies on HTTP request objects.
- Avoid unnecessary database coupling.

Application services coordinate persistence and analytical execution.

The analytical functions themselves should remain focused on computation.

---

# 49. Analytical Verification Catalogue

## AN-TST-001 — Historical Total

Verify the aggregate sum against an independently calculated fixture.

## AN-TST-002 — Historical Mean

Verify arithmetic mean calculation.

## AN-TST-003 — Historical Median

Verify odd-length and even-length observation sequences.

## AN-TST-004 — Sample Standard Deviation

Verify the documented sample-variance convention.

## AN-TST-005 — Empty Sequence Handling

Verify unavailable results for unsupported empty numerical sequences.

## AN-TST-006 — Valid Zero Handling

Verify that zero observations remain valid.

## AN-TST-007 — Naive Forecast

Verify baseline predictions against a controlled mathematical sequence.

## AN-TST-008 — Rolling Mean Forecast

Verify rolling mean predictions against independently calculated values.

## AN-TST-009 — Chronological Evaluation

Verify that future observations do not enter earlier prediction inputs.

## AN-TST-010 — MAE Calculation

Verify the approved absolute-error calculation.

## AN-TST-011 — RMSE Calculation

Verify the approved squared-error calculation.

## AN-TST-012 — Baseline Selection

Verify that the baseline may be selected when supported by evaluation evidence.

## AN-TST-013 — Candidate Selection

Verify that an eligible candidate may be selected when supported by evaluation evidence.

## AN-TST-014 — Equal Forecast Errors

Verify the approved simpler-method tie behaviour.

## AN-TST-015 — Insufficient History

Verify that unsupported forecasting inputs are rejected.

## AN-TST-016 — Missing Analytical Period

Verify that unsupported gaps prevent incompatible forecasting.

## AN-TST-017 — Forecast Metadata

Verify that calculated forecasts preserve their originating input and method.

## AN-TST-018 — Fictional Experiment Execution

Verify execution of an approved generic service-process model.

## AN-TST-019 — Invalid Experiment Configuration

Verify rejection of unsupported model inputs.

## AN-TST-020 — Experiment Reproducibility

Verify equivalent results under equivalent documented conditions.

## AN-TST-021 — Evaluation Count Integrity

Verify that requested and completed computational evaluations remain distinguishable.

## AN-TST-022 — Median Metric

Verify the documented median convention.

## AN-TST-023 — P90 Metric

Verify the documented percentile convention.

## AN-TST-024 — Unavailable Metric

Verify that missing required observations do not become zero.

## AN-TST-025 — Numerical Integrity

Verify that unsupported non-finite outputs cannot become valid metrics.

## AN-TST-026 — Uncertainty Summary

Verify supported statistical summaries against controlled numerical fixtures.

## AN-TST-027 — Unavailable Uncertainty

Verify that unsupported interval calculations remain unavailable.

## AN-TST-028 — Absolute Difference

Verify positive, negative and zero differences.

## AN-TST-029 — Relative Difference

Verify the documented percentage-difference calculation.

## AN-TST-030 — Zero Baseline

Verify undefined relative differences.

## AN-TST-031 — Metric Compatibility

Verify rejection of incompatible measurement definitions.

## AN-TST-032 — Alternative Preferred Outcome

Verify the applicable approved decision branch using fictional comparative evidence.

## AN-TST-033 — Baseline Preferred Outcome

Verify that retaining the baseline is a supported outcome.

## AN-TST-034 — Inconclusive Outcome

Verify the absence of a fabricated preferred scenario.

## AN-TST-035 — No Feasible Scenario Outcome

Verify correct handling of ineligible candidates.

## AN-TST-036 — Explanation Integrity

Verify that substantive explanations correspond to structured evidence.

## AN-TST-037 — Financial Calculation

Verify accurate illustrative monetary arithmetic.

## AN-TST-038 — Negative Financial Result

Verify preservation of an unfavourable monetary difference.

## AN-TST-039 — Zero Financial Result

Verify preservation of a valid zero result.

## AN-TST-040 — Missing Financial Assumption

Verify rejection of unsupported monetary calculations.

## AN-TST-041 — Financial Precision

Verify approved Decimal and currency rounding behaviour.

## AN-TST-042 — Historical Methodology Integrity

Verify that updated methodology does not silently reinterpret historical records.

## AN-TST-043 — Benchmark Compatibility

Verify appropriate handling of incompatible anonymous summary records.

## AN-TST-044 — Analytical Privacy Boundary

Verify that unsupported sensitive fields cannot enter approved analytical configurations.

## AN-TST-045 — End-to-End Analytical Evidence

Verify that displayed results and recommendations correspond to actual originating calculations.

Detailed executable verification cases belong in test_cases.md.

---

# 50. Analytical Performance Verification

The analytical engine must be benchmarked using controlled fictional software workloads.

Measure applicable:

- Descriptive calculation duration.
- Forecast generation duration.
- Forecast evaluation duration.
- Experiment execution duration.
- Metric calculation duration.
- Comparison calculation duration.
- Decision evaluation duration.
- Financial calculation duration.
- Memory behaviour.

Performance verification must identify:

- Input workload.
- Application version.
- Methodology version.
- Dependency versions.
- Test environment.
- Number of measurements.
- Actual observed results.
- Known limitations.

Do not report estimated runtime as measured performance.

---

# 51. Analytical Traceability

| Requirement Group | Analytical Responsibility |
|---|---|
| PR-DAT-008 | Historical summary calculation |
| PR-FCT-002 | Forecast generation |
| PR-FCT-003 | Baseline forecasting |
| PR-FCT-004 | Chronological evaluation |
| PR-FCT-005 | Forecast error calculation |
| PR-FCT-006 | Forecast method comparison |
| PR-SIM-001 | Generic computational model |
| PR-SIM-006 | Repeated analytical evaluation |
| PR-SIM-007 | Reproducibility |
| PR-SIM-008 | Metric generation |
| PR-CMP-003 | Comparative difference calculation |
| PR-CMP-005 | Uncertainty disclosure |
| PR-DEC-004 | Evidence-based decision evaluation |
| PR-DEC-009 | Structured explanation |
| PR-REV-003 | Illustrative financial calculation |
| PR-NET-004 | Optional aggregate benchmarking |
| NFR-ANA | Analytical correctness |
| NFR-REP | Reproducibility |

Detailed requirement mappings must be preserved in requirements_traceability.md.

---

# 52. Analytical Implementation Phase Mapping

## Phase 00 — Audit

Review:

- Analytical methodology.
- Supported dependency compatibility.
- Proposed numerical defaults.
- Statistical prerequisites.
- Fictional model boundary.
- Numerical precision policy.
- Evaluation requirements.
- Outstanding analytical decisions.

## Phase 02 — Data Studio

Implement historical descriptive calculations and accepted analytical input preparation.

## Phase 03 — Core Simulation

Implement the approved generic fictional computational model, metrics and reproducibility support.

## Phase 04 — Forecasting

Implement:

- Time-series preparation.
- Naive baseline.
- Rolling mean candidate.
- Chronological evaluation.
- Error metrics.
- Method comparison.

## Phase 05 — Experiment and Decision Intelligence

Implement:

- Comparative evidence preparation.
- Approved uncertainty evaluation.
- Decision outcomes.
- Structured explanations.

## Phase 06 — Frontend Integration

Verify that displayed analytical results correspond to actual backend computation.

## Phase 07 — Business Intelligence

Implement authorized illustrative financial calculations and optional anonymous aggregate benchmarking.

## Phase 08 — Final Verification

Execute complete analytical, numerical, performance, integration and regression verification.

---

# 53. Cross-Specification Reconciliation

Before analytical implementation begins, verify consistency with:

## data_specification.md

- Accepted demand target.
- Supported frequency.
- Missing-period policy.
- Dataset provenance.

## database_schema.md

- Forecast metadata.
- Analytical metric storage.
- Uncertainty metadata.
- Methodology versioning.
- Recommendation evidence.
- Financial precision.

## api_contracts.md

- Forecast method identifiers.
- Forecast configuration.
- Fictional experiment contracts.
- Metric availability statuses.
- Decision outcome enumerations.
- Financial result classifications.

## non_functional_requirements.md

- Numerical integrity.
- Reproducibility.
- Performance requirements.
- Analytical test coverage.
- Privacy boundaries.

Any consequential discrepancy must receive documented resolution before implementation.

---

# 54. Outstanding Analytical Decisions

The following decisions require review before their respective implementation phases:

- Final forecast-history requirements.
- Supported forecast horizons.
- Rolling mean configuration limits.
- Exact chronological evaluation configuration.
- Approved generic fictional model contract.
- Model-specific measurement definitions.
- Repeated evaluation workload limits.
- Statistical uncertainty methodology.
- Approved decision objective registry.
- Generic decision eligibility methodology.
- Currency rounding policy.
- Analytical version identifiers.
- Numerical tolerance exceptions.
- Required benchmark workloads.

Do not treat unresolved methodological details as already implemented or validated.

---

# 55. Analytical Completion Criteria

The analytical engine is accepted when:

1. Historical statistics are calculated correctly.
2. Forecasts originate from validated aggregate observations.
3. Baseline forecasting is available.
4. Candidate methods undergo compatible evaluation.
5. Chronological information boundaries are preserved.
6. Forecast error calculations are independently verified.
7. Approved fictional experiments execute successfully.
8. Computational results are reproducible.
9. Performance metrics follow documented definitions.
10. Missing and undefined results are handled correctly.
11. Comparative calculations are correct.
12. Uncertainty information is appropriately supported.
13. Recommendations follow the approved methodology.
14. All four decision outcomes are supported.
15. Explanations correspond to actual evidence.
16. Financial calculations are accurate where implemented.
17. Data provenance remains available.
18. Applicable analytical tests pass.
19. Relevant integration tests pass.
20. Documentation matches the implemented methodology.

Analytical completion requires actual execution evidence.

The presence of mathematical formulas or analytical source files alone does not establish correctness.

---

# 56. Analytical Validation Boundaries

The application must distinguish:

## Software Correctness

Whether the implemented analytical functions behave according to their specifications.

## Computational Model Validity

Whether the approved fictional model behaves consistently under its documented assumptions.

## Real-World Predictive Validity

Whether forecasts accurately represent future observed business conditions.

## Real-World Intervention Effectiveness

Whether a proposed decision produces actual operational improvements.

## Verified Financial Impact

Whether a validated business intervention generates measurable commercial outcomes.

The initial application can establish software correctness and controlled computational model behaviour.

The remaining validation categories require appropriate independent evidence.

Do not claim that successful synthetic-data evaluation establishes actual HPCL business performance.

---

# 57. Final Analytical Engineering Principle

The analytical engine is the central intelligence layer of HP ForecourtIQ.

Every statistic must be calculated.

Every forecast must be evaluated.

Every computational experiment must preserve its assumptions.

Every comparison must use compatible analytical evidence.

Every recommendation must have an understandable basis.

Every financial estimate must preserve its illustrative classification.

Every significant calculation must be independently verifiable.

The application must prioritize transparent analytical evidence over unsupported claims of artificial intelligence or guaranteed business improvement.

**HP ForecourtIQ — Predict. Simulate. Optimize.**
