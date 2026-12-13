# HP ForecourtIQ — Detailed Test Case Catalogue

## Document Information

| Attribute | Value |
|---|---|
| Product | HP ForecourtIQ |
| Document | Detailed Test Case Catalogue |
| Version | 2.0 |
| Testing Framework | Pytest, Vitest, React Testing Library and Playwright |
| Verification Approach | Requirements-Driven Testing |
| Development Environment | Google Antigravity |
| Initial Execution Status | NOT_EXECUTED |
| Status | Proposed Verification Specification |

---

# 1. Document Purpose

This document establishes individual verification cases for HP ForecourtIQ.

Each test case must verify a specific application responsibility, analytical calculation, persistence requirement, interface contract or quality condition.

The development agent must use this document when implementing automated tests and conducting formal application verification.

The objectives are to establish:

- Correct application functionality.
- Accurate numerical calculations.
- Reliable data processing.
- Consistent database persistence.
- Compatible API interfaces.
- Correct frontend interactions.
- Reproducible analytical outputs.
- Transparent recommendation outcomes.
- Reliable failure recovery.
- Verified release readiness.

Every expected result must be established independently of the implementation being tested.

---

# 2. Test Execution Rules

1. Execute tests only within the authorized development phase.
2. Use isolated application environments.
3. Use controlled fictional aggregate datasets.
4. Preserve existing requirement and test identifiers.
5. Establish expected results before executing the implementation.
6. Record actual observed results.
7. Investigate every applicable mandatory failure.
8. Execute relevant regression checks after corrections.
9. Preserve verification evidence.
10. Obtain explicit approval before advancing to the next development phase.

The development agent must not fabricate test results or classify unexecuted verification as successful.

---

# 3. Standard Test Case Structure

Every executable test must preserve the following information.

| Field | Description |
|---|---|
| Test ID | Stable verification identifier |
| Requirement IDs | Associated approved requirements |
| Test title | Behaviour under verification |
| Phase | Applicable implementation phase |
| Category | Unit, API, integration, browser or other |
| Priority | T0, T1, T2 or T3 |
| Preconditions | Required application state |
| Test inputs | Controlled verification inputs |
| Procedure | Verification actions |
| Expected result | Independently established outcome |
| Actual result | Observed execution outcome |
| Status | Current verification status |
| Evidence | Associated output or evidence location |

Compact catalogue entries in this document must be expanded into executable tests during their authorized implementation phases.

---

# 4. Test Status Definitions

Supported test statuses:

- NOT_EXECUTED
- PASS
- FAIL
- BLOCKED
- NOT_APPLICABLE

Every test begins with NOT_EXECUTED status.

PASS requires actual successful execution.

FAIL indicates that observed behaviour differs from expected behaviour.

BLOCKED indicates that a missing prerequisite prevents verification.

NOT_APPLICABLE requires documented justification.

An unavailable mandatory test must not be reported as passing.

---

# 5. Test Priority Definitions

## T0 — Release-Critical

Includes core analytical correctness, persistent data integrity, privacy, mandatory workflow completion and recommendation integrity.

## T1 — Mandatory Functional Quality

Includes required application functions, API contracts, usability and engineering quality.

## T2 — Secondary Functionality

Includes authorized P1 and P2 extensions and secondary presentation capabilities.

## T3 — Exploratory Verification

Includes investigations outside mandatory release acceptance.

All applicable mandatory tests must pass regardless of their individual priority classification.

---

# 6. Shared Verification Fixtures

All fixtures described below contain fictional mathematical information.

They must not be represented as actual HPCL observations.

## FIX-DAT-001 — Valid Aggregate Dataset

Schema version:

    1.0.0

Frequency:

    DAILY

Source classification:

    SYNTHETIC

CSV content:

    period_index,period_start,demand_count,completed_count
    0,2026-01-01T00:00:00Z,10,9
    1,2026-01-02T00:00:00Z,20,18
    2,2026-01-03T00:00:00Z,30,
    3,2026-01-04T00:00:00Z,40,38
    4,2026-01-05T00:00:00Z,50,48

Expected characteristics:

| Measurement | Expected |
|---|---|
| Record count | 5 |
| Total demand | 150 |
| Mean demand | 30 |
| Median demand | 30 |
| Minimum demand | 10 |
| Maximum demand | 50 |
| Available completion observations | 4 |
| Missing completion observations | 1 |
| Validation status | PASSED_WITH_WARNINGS |

This fixture is structurally valid but insufficient for the proposed evaluated forecasting workflow.

---

## FIX-DAT-002 — Valid Zero Dataset

    period_index,period_start,demand_count,completed_count
    0,2026-01-01T00:00:00Z,0,0
    1,2026-01-02T00:00:00Z,0,
    2,2026-01-03T00:00:00Z,10,8

Expected:

- Three accepted observations.
- Total demand equals 10.
- Two zero-valued demand observations.
- First completion observation equals zero.
- Second completion observation remains null.

---

## FIX-STAT-001 — Descriptive Statistics

Input:

    [10, 20, 30, 40, 50]

Expected:

| Statistic | Expected Result |
|---|---|
| Count | 5 |
| Sum | 150 |
| Mean | 30 |
| Median | 30 |
| Minimum | 10 |
| Maximum | 50 |
| Sample variance | 250 |
| Sample standard deviation | 15.8113883008 |

---

## FIX-STAT-002 — Even-Length Median

Input:

    [2, 4, 6, 8]

Expected median:

    5

---

## FIX-STAT-003 — Constant Sequence

Input:

    [7, 7, 7, 7]

Expected:

- Mean = 7.
- Median = 7.
- Sample standard deviation = 0.
- Minimum = 7.
- Maximum = 7.

---

## FIX-STAT-004 — Single Observation

Input:

    [10]

Expected:

- Count = 1.
- Mean = 10.
- Median = 10.
- Sample standard deviation = undefined.

---

## FIX-FCT-001 — Forecast Arithmetic

Historical sequence:

    [10, 12, 14, 16]

Expected naive prediction:

    16

Expected rolling mean with window 3:

    14

This fixture verifies mathematical functions independently.

It does not satisfy the proposed minimum history for the complete evaluated forecasting workflow.

---

## FIX-FCT-002 — Evaluated Forecast Sequence

Historical sequence:

    [10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36]

Expected final naive prediction:

    36

Expected final rolling mean with window 3:

    34

For a one-step rolling-origin evaluation using the final five observations:

- Naive MAE = 2.
- Rolling mean MAE = 4.
- Expected selected method = NAIVE_LAST_VALUE.

The final-five evaluation convention is a proposed test-specific contract and requires reconciliation with analytics_engine.md.

---

## FIX-FCT-003 — Candidate Preferred Sequence

Historical sequence:

    [8, 12, 8, 12, 8, 12, 8, 12, 8, 12, 8, 12, 8, 12]

For a one-step evaluation using the final five observations:

- Naive MAE = 4.
- Rolling mean MAE = approximately 2.6666666667.
- Expected selected method = ROLLING_MEAN.

---

## FIX-FCT-004 — Forecast Error Arithmetic

Actual observations:

    [10, 20, 30]

Predictions:

    [12, 18, 33]

Expected:

- Absolute errors = [2, 2, 3].
- MAE = 2.3333333333.
- RMSE = 2.3804761428.

---

## FIX-FCT-005 — Equal Forecast Performance

Historical sequence:

    [20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20]

Expected:

- Naive prediction = 20.
- Rolling mean prediction = 20.
- Naive MAE = 0.
- Rolling mean MAE = 0.
- Baseline retained according to the approved tie policy.

---

## FIX-MET-001 — Percentile Arithmetic

Abstract numerical observations:

    [0, 1, 2, 3, 4]

Expected:

- Median = 2.
- P90 using linear interpolation = 3.6.

---

## FIX-CMP-001 — Positive Difference

    Baseline = 100
    Alternative = 120

Expected:

- Absolute difference = 20.
- Relative difference = 20%.

---

## FIX-CMP-002 — Negative Difference

    Baseline = 100
    Alternative = 80

Expected:

- Absolute difference = -20.
- Relative difference = -20%.

---

## FIX-CMP-003 — Equal Values

    Baseline = 50
    Alternative = 50

Expected:

- Absolute difference = 0.
- Relative difference = 0%.

---

## FIX-CMP-004 — Zero Reference

    Baseline = 0
    Alternative = 10

Expected:

- Absolute difference = 10.
- Relative difference = undefined.

---

## FIX-FIN-001 — Positive Financial Difference

Fictional quantity difference:

    10

Assumed monetary value per unit:

    INR 50

Expected:

- Illustrative monetary difference = INR 500.
- Persisted amount = 50000 minor currency units.

---

## FIX-FIN-002 — Negative Financial Difference

    Quantity difference = -10
    Assumed value per unit = INR 50

Expected:

- Illustrative monetary difference = INR -500.
- Persisted amount = -50000 minor currency units.

---

## FIX-FIN-003 — Zero Financial Difference

    Quantity difference = 0
    Assumed value per unit = INR 50

Expected:

- Illustrative monetary difference = INR 0.
- Persisted amount = 0 minor currency units.

---

# 7. Numerical Assertion Policy

Use exact equality for:

- Integer observation counts.
- Identifiers.
- Enumeration values.
- Record associations.
- Content fingerprints.
- Monetary minor-unit values.

For applicable floating-point calculations, use the proposed tolerances:

    Relative tolerance = 1e-6

    Absolute tolerance = 1e-8

Where the specification requires a different tolerance, document the reason.

Do not modify expected values or tolerances merely to accommodate incorrect implementation output.

---

# 8. Phase 00 — Workspace Audit Test Cases

## AUD-TST-001 — Documentation Inventory

**Priority:** T0

**Procedure:** Inspect every required project specification.

**Expected:** All mandatory documents exist and are readable. Missing documents are recorded as blockers where applicable.

## AUD-TST-002 — Environment Identification

**Priority:** T0

**Procedure:** Execute authorized read-only environment inspection commands.

**Expected:** Actual operating system, Python, Node.js, package manager and available development tools are recorded.

## AUD-TST-003 — Architecture Consistency

**Procedure:** Compare approved architecture, database and API specifications.

**Expected:** Consequential discrepancies are identified and assigned resolution checkpoints.

## AUD-TST-004 — Data Contract Consistency

**Procedure:** Compare dataset fields, frequency metadata and validation requirements across specifications.

**Expected:** Contradictions are documented rather than silently ignored.

## AUD-TST-005 — Analytical Prerequisite Review

**Procedure:** Inspect forecasting, fictional model, uncertainty and decision contracts.

**Expected:** Unresolved methodological decisions are identified before affected implementation begins.

## AUD-TST-006 — Quality Target Review

**Procedure:** Review proposed performance and coverage targets against the identified environment.

**Expected:** Targets are confirmed or submitted for documented revision.

## AUD-TST-007 — Authorization Boundary

**Procedure:** Inspect workspace changes made during the audit.

**Expected:** No unauthorized application code generation, dependency installation or database initialization has occurred.

## AUD-TST-008 — Audit Report

**Procedure:** Review the Phase 00 report.

**Expected:** Verified facts, proposed decisions, missing prerequisites and future-phase blockers remain distinguishable.

---

# 9. Phase 01 — Foundation Test Cases

## PLT-TST-001 — Backend Initialization

**Requirement:** FR-PLT-001.

Start the backend using documented configuration.

Expected:

- Backend initializes successfully.
- Required configuration is available.
- Application startup errors are absent.

## PLT-TST-002 — Frontend Initialization

Start the frontend using documented configuration.

Expected:

- Application renders.
- Enabled routes are accessible.
- No unresolved critical initialization errors occur.

## PLT-TST-003 — Database Initialization

Initialize a fresh isolated database.

Expected:

- Database opens successfully.
- Migration infrastructure is available.
- Existing valid records are not overwritten.

## PLT-TST-004 — Application Health

Retrieve the application health endpoint.

Expected:

- HTTP 200 when required services are available.
- Actual readiness information is returned.

## PLT-TST-005 — Dependency Unavailability

Simulate a required dependency failure in an isolated test environment.

Expected:

- Appropriate unavailable health response.
- HTTP 503 where specified.
- No permanently hardcoded healthy state.

## PLT-TST-006 — Configuration Validation

Supply invalid controlled application configuration.

Expected:

- Meaningful initialization error.
- Invalid configuration is not silently accepted.

## PLT-TST-007 — Frontend API Connectivity

Execute a supported request from the frontend.

Expected:

- Actual backend communication.
- Correct response parsing.
- Accurate application connectivity state.

## PLT-TST-008 — Unknown Route

Navigate to an unsupported application route.

Expected:

- Appropriate not-found interface.
- No application crash.

## PLT-TST-009 — Error Envelope

Trigger a controlled validation error.

Expected:

- Standard error structure.
- Stable error code.
- Sanitized user-facing message.

## PLT-TST-010 — Test Database Isolation

Execute a database-writing test.

Expected:

- Only the isolated test database changes.
- Normal application records remain unaffected.

## PLT-TST-011 — Dependency Reproducibility

Inspect installed dependency specifications and lockfiles.

Expected:

- Required versions are reproducibly recorded.
- No unexplained dependency configuration differences exist.

## PLT-TST-012 — Static Verification

Execute approved backend and frontend static checks.

Expected:

- Applicable linting passes.
- Applicable formatting verification passes.
- Type checking passes.

## PLT-TST-013 — Optimized Frontend Build

Execute the configured optimized frontend build.

Expected:

- Exit status zero.
- Required build output exists.
- No unresolved build errors.

---

# 10. Data Studio Test Catalogue

**Applicable phase:** Phase 02.

**Primary requirements:** PR-DAT, FR-DAT, NFR-DAT, NFR-PRV and NFR-REP.

Use FIX-DAT-001 as the valid reference file unless otherwise specified.

Each invalid-input test must verify that no partially accepted dataset is created.

| Test ID | Input or Procedure | Expected Result |
|---|---|---|
| DATA-TST-001 | Import FIX-DAT-001 | Five accepted records persist |
| DATA-TST-002 | Remove demand_count header | Required-header validation error |
| DATA-TST-003 | Add an unsupported column | Import rejected |
| DATA-TST-004 | Repeat period_index header | Duplicate-header error |
| DATA-TST-005 | Submit an empty file | Import rejected |
| DATA-TST-006 | Submit headers without records | Import rejected |
| DATA-TST-007 | Set demand_count to abc | Invalid integer error |
| DATA-TST-008 | Set demand_count to 10.5 | Fractional count rejected |
| DATA-TST-009 | Set demand_count to -1 | Negative count rejected |
| DATA-TST-010 | Import FIX-DAT-002 | Valid zeros preserved |
| DATA-TST-011 | Leave required demand_count empty | Blocking validation error |
| DATA-TST-012 | Leave completed_count empty | Null preserved |
| DATA-TST-013 | Supply an invalid timestamp | Timestamp validation error |
| DATA-TST-014 | Supply timestamp without timezone | Timestamp rejected |
| DATA-TST-015 | Repeat a period_index | Duplicate index rejected |
| DATA-TST-016 | Repeat a period_start | Duplicate timestamp rejected |
| DATA-TST-017 | Supply contradictory chronological ordering | Import rejected |
| DATA-TST-018 | Omit an expected analytical period | Warning and appropriate suitability restriction |
| DATA-TST-019 | Supply unsupported frequency identifier | Validation error |
| DATA-TST-020 | Supply unsupported schema version | Unsupported-schema error |
| DATA-TST-021 | Supply invalid UTF-8 content | Encoding error |
| DATA-TST-022 | Exceed approved file-size limit | HTTP 413 or approved equivalent |
| DATA-TST-023 | Exceed approved record limit | Import rejected |
| DATA-TST-024 | Generate supported fictional dataset | Valid synthetic dataset persists |
| DATA-TST-025 | Generate twice using identical supported configuration | Equivalent canonical contents |
| DATA-TST-026 | Canonicalize equivalent observation records | Identical fingerprint |
| DATA-TST-027 | Change one canonical observation | Different fingerprint |
| DATA-TST-028 | Retrieve accepted source metadata | Original classification preserved |
| DATA-TST-029 | Submit equivalent compatible dataset twice | Approved duplicate policy enforced |
| DATA-TST-030 | Create a new dataset version | Original version remains unchanged |
| DATA-TST-031 | Evaluate FIX-DAT-001 for forecasting | Structurally accepted but unsuitable for evaluated forecasting |
| DATA-TST-032 | Calculate FIX-STAT-001 summaries | Expected numerical statistics |
| DATA-TST-033 | Supply NaN or infinity representations | Invalid numeric input rejected |
| DATA-TST-034 | Add unsupported identifying fields | Import rejected |
| DATA-TST-035 | Inject controlled persistence failure | Accepted dataset transaction rolls back |
| DATA-TST-036 | Submit records with known validation issues | Accurate issue counts and rule IDs |
| DATA-TST-037 | Restart isolated application | Accepted dataset remains retrievable |
| DATA-TST-038 | Retrieve paginated records | Correct ordering and page boundaries |
| DATA-TST-039 | Exceed validation issue-detail limit | Accurate totals and truncation indicator |
| DATA-TST-040 | Export authorized aggregate records | Export matches accepted data |

DATA-TST-040 applies only if data export is authorized.

---

# 11. Detailed Data Validation Assertions

## 11.1 Required Fields

For each required field, independently verify:

- Missing column.
- Empty value.
- Invalid value.
- Supported boundary value.

The required observation fields are:

- period_index.
- period_start.
- demand_count.

## 11.2 Optional Fields

For completed_count, verify:

- Valid positive integer.
- Valid zero.
- Missing value.
- Negative integer rejection.
- Fractional value rejection.

## 11.3 Chronological Consistency

Verify that:

- Observation indexes begin at the approved initial value.
- Indexes remain unique.
- Timestamps remain unique.
- Contradictory ordering is rejected.
- Missing expected periods remain visible.
- Unsupported gaps prevent incompatible forecasting.

## 11.4 Provenance Integrity

Verify:

- Synthetic classification is retained.
- Source classification cannot be silently changed.
- Generator metadata remains available when applicable.
- Dataset fingerprints are backend-generated.
- Dataset version references remain stable.

---

# 12. Database Test Catalogue

**Applicable phases:** Phase 01 through Phase 08.

| Test ID | Verification Procedure | Expected Result |
|---|---|---|
| DB-TST-001 | Initialize fresh isolated database | Successful initialization |
| DB-TST-002 | Inspect migration revision and schema | Approved revision and structures exist |
| DB-TST-003 | Attempt duplicate primary key | Database rejects duplicate |
| DB-TST-004 | Insert invalid foreign-key reference | Database rejects reference |
| DB-TST-005 | Omit mandatory persistent field | Required-field constraint enforced |
| DB-TST-006 | Insert unsupported enumeration | Constraint rejects invalid value |
| DB-TST-007 | Create new dataset version | Historical association unchanged |
| DB-TST-008 | Inject dataset import failure | No partial accepted dataset |
| DB-TST-009 | Persist and retrieve calculated forecast | Exact relevant record associations |
| DB-TST-010 | Persist completed fictional experiment | Complete results retrievable |
| DB-TST-011 | Retrieve incomplete experiment evidence | Definitive recommendation prevented |
| DB-TST-012 | Reference unrelated scenario in recommendation | Invalid association rejected |
| DB-TST-013 | Persist recommendation and evidence | Both committed consistently |
| DB-TST-014 | Persist positive, negative and zero financial values | Exact minor-unit values retained |
| DB-TST-015 | Restart application with isolated file database | Persisted records retained |
| DB-TST-016 | Execute database tests | Normal application database unaffected |
| DB-TST-017 | Inject controlled transaction failure | Appropriate rollback |
| DB-TST-018 | Create new analytical record | Existing completed records unchanged |
| DB-TST-019 | Upgrade controlled earlier database schema | Valid existing records preserved |
| DB-TST-020 | Submit unsupported sensitive fields | Prohibited data not accepted |

Database tests must use actual persistence behaviour where required.

In-memory databases must not be the sole evidence of restart persistence.

---

# 13. Analytical Test Catalogue

The analytical tests verify mathematical implementation independently of frontend presentation.

| Test ID | Input or Procedure | Expected Result |
|---|---|---|
| AN-TST-001 | FIX-STAT-001 | Total = 150 |
| AN-TST-002 | FIX-STAT-001 | Mean = 30 |
| AN-TST-003 | FIX-STAT-001 and FIX-STAT-002 | Medians = 30 and 5 |
| AN-TST-004 | FIX-STAT-001 | Sample standard deviation approximately 15.8113883008 |
| AN-TST-005 | Empty numerical sequence | Undefined summaries handled explicitly |
| AN-TST-006 | FIX-DAT-002 | Zero observations remain valid |
| AN-TST-007 | FIX-FCT-001 | Naive prediction = 16 |
| AN-TST-008 | FIX-FCT-001, window 3 | Rolling mean = 14 |
| AN-TST-009 | Change observations after an evaluated prediction point | Earlier prediction remains unaffected |
| AN-TST-010 | FIX-FCT-004 | MAE approximately 2.3333333333 |
| AN-TST-011 | FIX-FCT-004 | RMSE approximately 2.3804761428 |
| AN-TST-012 | FIX-FCT-002 | Baseline selected |
| AN-TST-013 | FIX-FCT-003 | Candidate selected |
| AN-TST-014 | FIX-FCT-005 | Baseline retained |
| AN-TST-015 | Supply insufficient historical observations | Forecast unavailable with meaningful reason |
| AN-TST-016 | Supply unsupported historical gaps | Incompatible forecast prevented |
| AN-TST-017 | Generate supported forecast | Original dataset and method metadata preserved |
| AN-TST-018 | Execute approved fictional computational model | Actual calculated results |
| AN-TST-019 | Submit unsupported model configuration | Validation rejection |
| AN-TST-020 | Repeat equivalent approved computation | Equivalent numerical outputs |
| AN-TST-021 | Inspect requested and completed evaluation counts | Actual counts reported accurately |
| AN-TST-022 | FIX-MET-001 | Median = 2 |
| AN-TST-023 | FIX-MET-001 | P90 = 3.6 |
| AN-TST-024 | Omit required numerical evidence | Metric remains unavailable |
| AN-TST-025 | Introduce non-finite test result | Invalid numerical output rejected |
| AN-TST-026 | Calculate supported statistical summaries | Independently verified expected results |
| AN-TST-027 | Supply insufficient statistical evidence | Unsupported interval unavailable |
| AN-TST-028 | FIX-CMP-001 to FIX-CMP-004 | Correct absolute differences |
| AN-TST-029 | FIX-CMP-001 to FIX-CMP-003 | Correct relative differences |
| AN-TST-030 | FIX-CMP-004 | Relative difference undefined |
| AN-TST-031 | Supply incompatible metric definitions | Comparison rejected |
| AN-TST-032 | Approved fictional alternative-preferred fixture | ALTERNATIVE_PREFERRED |
| AN-TST-033 | Approved fictional baseline-preferred fixture | BASELINE_PREFERRED |
| AN-TST-034 | Approved insufficient-evidence fixture | INCONCLUSIVE |
| AN-TST-035 | Approved no-eligible-candidate fixture | NO_FEASIBLE_SCENARIO |
| AN-TST-036 | Retrieve generated explanation | Explanation matches structured evidence |
| AN-TST-037 | FIX-FIN-001 | INR 500 |
| AN-TST-038 | FIX-FIN-002 | INR -500 |
| AN-TST-039 | FIX-FIN-003 | INR 0 |
| AN-TST-040 | Omit economic assumption | No unsupported monetary result |
| AN-TST-041 | Approved decimal-rounding fixtures | Correct exact minor-unit amounts |
| AN-TST-042 | Introduce updated methodology version | Historical results retain original interpretation |
| AN-TST-043 | Compare incompatible anonymous summaries | Compatibility error |
| AN-TST-044 | Submit unsupported sensitive model fields | Configuration rejected |
| AN-TST-045 | Execute integrated analytical workflow | Displayed evidence matches actual calculations |

Model-specific and decision-specific fixtures require an approved generic analytical contract before implementation.

Do not treat the presence of these catalogue entries as completed mathematical verification.

---

# 14. Forecasting Methodology Verification

## FCT-EXT-001 — Forecast Horizon

**Input:** FIX-FCT-001.

**Requested horizon:** Three mathematical prediction periods.

Expected naive result:

    [16, 16, 16]

Expected fixed rolling mean result:

    [14, 14, 14]

The expected rolling mean result applies to the proposed non-recursive methodology.

## FCT-EXT-002 — Candidate Window Validation

Supply an unsupported rolling mean window.

Expected:

- Validation failure.
- No unsupported forecast result.
- Meaningful recovery information.

## FCT-EXT-003 — Constant Forecast Sequence

Use FIX-FCT-005.

Expected:

- Forecast values remain 20.
- Evaluated errors remain zero.
- Baseline retained.

## FCT-EXT-004 — Evaluation Alignment

Compare baseline and candidate evaluation records.

Expected:

- Matching evaluated timestamps.
- Matching actual observation values.
- Matching evaluation counts.
- Compatible error definitions.

## FCT-EXT-005 — Forecast Provenance

Generate a forecast and subsequently select another dataset.

Expected:

- Original forecast remains associated with its original dataset version.
- Current selection does not alter stored prediction values.

## FCT-EXT-006 — Unsupported Forecast Interval

Retrieve forecast output when uncertainty modelling has not been implemented.

Expected:

- Lower bound remains null.
- Upper bound remains null.
- Interface communicates that the interval is unavailable.

---

# 15. Generic Computational Experiment Verification

**Applicable phase:** Phase 03.

These tests concern software behaviour in the approved fictional analytical environment.

They do not represent physical fuel retail operations.

## SIM-EXT-001 — Valid Experiment Configuration

Create an experiment using an approved fictional configuration.

Expected:

- Valid experiment identifier.
- CONFIGURED status.
- Required scenario associations.
- Preserved methodology version.

## SIM-EXT-002 — Missing Baseline

Submit a comparative configuration without a baseline.

Expected:

- Validation failure.
- No executable experiment created.

## SIM-EXT-003 — Duplicate Baseline

Submit a configuration containing multiple baseline scenarios.

Expected:

- Validation failure.
- Baseline integrity preserved.

## SIM-EXT-004 — Missing Alternatives

Submit a configuration that does not satisfy the approved comparative scenario-count requirement.

Expected:

- Validation failure.
- Unsupported execution prevented.

## SIM-EXT-005 — Invalid Model Fields

Include fields outside the approved fictional analytical schema.

Expected:

- Unsupported fields rejected.
- No arbitrary model behaviour enabled.

## SIM-EXT-006 — Controlled Execution

Execute an approved fictional computational experiment.

Expected:

- Actual computation occurs.
- Valid execution identifier exists.
- Final status reflects actual outcome.
- Complete results are persisted only after successful execution.

## SIM-EXT-007 — Execution Failure

Inject a controlled computational exception in the isolated testing environment.

Expected:

- Failed execution status.
- Sanitized error information.
- No fabricated completed results.

## SIM-EXT-008 — Reproducibility

Execute equivalent approved fictional configurations using equivalent reproducibility metadata.

Expected:

- Computational results match according to approved tolerances.
- Identifiers and timestamps may differ.

## SIM-EXT-009 — Result Completeness

Remove required result evidence from a controlled test fixture.

Expected:

- Result cannot be classified as complete.
- Definitive recommendation generation is prevented.

## SIM-EXT-010 — Unsupported Workload

Submit a request exceeding approved software computation limits.

Expected:

- Request rejected according to the documented workload policy.
- Application remains available.
- No uncontrolled computation occurs.

## SIM-EXT-011 — Historical Configuration Preservation

Create a revised experiment following a completed experiment.

Expected:

- New configuration receives a distinct record.
- Original analytical results remain unchanged.

## SIM-EXT-012 — Interrupted Execution Recovery

Interrupt a controlled test execution.

Restart the isolated application.

Expected:

- Interrupted status is reconciled according to the approved recovery policy.
- Unfinished results are not classified as completed.

The exact numerical model acceptance fixtures must be finalized before Phase 03 begins.

---

# 16. Statistical Uncertainty Verification

## UNC-TST-001 — Mean and Variation

Input:

    [2, 4, 6, 8, 10]

Expected:

- Mean = 6.
- Sample variance = 10.
- Sample standard deviation approximately 3.1622776602.

## UNC-TST-002 — Single Observation

Input:

    [5]

Expected:

- Mean = 5.
- Sample standard deviation undefined.
- Unsupported confidence interval unavailable.

## UNC-TST-003 — Empty Sample

Input:

    []

Expected:

- Relevant summaries unavailable.
- No fabricated numerical results.

## UNC-TST-004 — Constant Sample

Input:

    [5, 5, 5, 5]

Expected:

- Mean = 5.
- Sample standard deviation = 0.

The confidence interval behaviour must follow the approved statistical methodology.

## UNC-TST-005 — Interval Integrity

Retrieve a supported calculated interval.

Expected:

- Lower bound does not exceed upper bound.
- Confidence level matches implemented methodology.
- Eligible sample count is accurate.
- Interpretation limitations are available.

## UNC-TST-006 — Unavailable Interval

Provide a controlled input that does not satisfy statistical prerequisites.

Expected:

- Interval remains unavailable.
- No arbitrary confidence value is generated.

---

# 17. Decision Intelligence Verification

**Applicable phase:** Phase 05.

The exact generic decision rules require approval before these tests are implemented.

The following cases establish required outcome behaviour rather than real-world operating recommendations.

## DEC-EXT-001 — Alternative Preferred

Use an approved fictional comparative evidence fixture satisfying the alternative-preferred decision conditions.

Expected:

- ALTERNATIVE_PREFERRED.
- Valid alternative scenario reference.
- Supporting evidence available.

## DEC-EXT-002 — Baseline Preferred

Use an approved evidence fixture supporting retention of the reference scenario.

Expected:

- BASELINE_PREFERRED.
- Baseline scenario reference.
- No fabricated alternative improvement.

## DEC-EXT-003 — Inconclusive Evidence

Use an approved evidence fixture that does not establish a defensible preference.

Expected:

- INCONCLUSIVE.
- selected_scenario_id is null.
- Relevant limitation explained.

## DEC-EXT-004 — No Feasible Scenario

Use an approved evidence fixture containing no eligible candidate.

Expected:

- NO_FEASIBLE_SCENARIO.
- selected_scenario_id is null.
- Eligibility reasons preserved.

## DEC-EXT-005 — Invalid Objective

Submit an unsupported decision objective.

Expected:

- Validation error.
- No recommendation record created.

## DEC-EXT-006 — Invalid Constraint

Submit an unsupported generic decision configuration.

Expected:

- Validation error.
- No unsupported recommendation.

## DEC-EXT-007 — Incomplete Analytical Evidence

Request evaluation using incomplete computational records.

Expected:

- Appropriate unavailable or conflict response.
- No definitive preferred scenario.

## DEC-EXT-008 — Incompatible Record Reference

Reference analytical records belonging to incompatible experiments.

Expected:

- Compatibility error.
- No recommendation persisted.

## DEC-EXT-009 — Explanation Evidence Consistency

Retrieve the explanation associated with an actual recommendation.

Expected:

- Correct outcome.
- Correct scenario reference where applicable.
- Correct metric evidence.
- Relevant assumptions and limitations.

## DEC-EXT-010 — Advisory Boundary

Inspect supported recommendation interfaces and application actions.

Expected:

- Recommendations remain advisory.
- No autonomous physical execution or equipment-control functionality exists.

---

# 18. API Test Catalogue

Use the response envelopes and HTTP status conventions established in api_contracts.md.

| Test ID | Verification | Expected Result |
|---|---|---|
| API-TST-001 | GET health with available dependencies | HTTP 200 and actual health data |
| API-TST-002 | GET health with required dependency unavailable | HTTP 503 |
| API-TST-003 | GET datasets with persisted records | Correct catalogue |
| API-TST-004 | GET datasets with empty database | Successful empty collection |
| API-TST-005 | POST valid aggregate CSV | Accepted dataset persisted |
| API-TST-006 | POST invalid aggregate CSV | Structured validation error |
| API-TST-007 | POST unsupported file format | HTTP 415 where applicable |
| API-TST-008 | GET immutable dataset version | Correct historical record |
| API-TST-009 | GET resource using malformed identifier | HTTP 422 |
| API-TST-010 | GET nonexistent valid UUID | HTTP 404 |
| API-TST-011 | POST valid forecast request | Actual forecast resource created |
| API-TST-012 | POST forecast with insufficient history | Appropriate validation error |
| API-TST-013 | GET forecast evaluation | Stored calculated errors returned |
| API-TST-014 | POST valid fictional experiment | CONFIGURED resource created |
| API-TST-015 | POST invalid experiment | HTTP 422 |
| API-TST-016 | Retrieve execution status | Actual domain status returned |
| API-TST-017 | Repeat equivalent execution request | Duplicate safeguards enforced |
| API-TST-018 | GET completed experiment results | Correct calculated records |
| API-TST-019 | GET comparison for incomplete execution | HTTP 409 |
| API-TST-020 | Request incompatible comparison | Compatibility error |
| API-TST-021 | POST valid recommendation request | Actual advisory record created |
| API-TST-022 | Generate inconclusive recommendation | Successful response with INCONCLUSIVE |
| API-TST-023 | GET recommendation evidence | Correct originating evidence |
| API-TST-024 | POST missing financial assumption | Appropriate validation error |
| API-TST-025 | GET financial calculation | Original assumptions retained |
| API-TST-026 | GET paginated resource collection | Correct items and totals |
| API-TST-027 | GET using unsupported filter | Validation error |
| API-TST-028 | Repeat equivalent request with same idempotency key | Existing associated operation returned |
| API-TST-029 | Reuse key with different request content | HTTP 409 |
| API-TST-030 | Inject controlled persistence failure | Sanitized error response |
| API-TST-031 | Validate actual API response models | Approved contract satisfied |
| API-TST-032 | Review responses for prohibited information | No prohibited sensitive content |
| API-TST-033 | Verify frontend and backend types | Compatible contracts |
| API-TST-034 | Change active application context | Historical resource response unchanged |
| API-TST-035 | Restart isolated application | Persisted API resources retrievable |
| API-TST-036 | Disable optional modules | Core API remains functional |

---

# 19. Detailed API Response Assertions

## Successful Response

Verify:

- success equals true.
- data contains the documented response type.
- meta contains a valid request identifier.
- Timestamp follows approved format.
- API version is correct.

## Error Response

Verify:

- success equals false.
- error.code is supported.
- error.message is understandable.
- error.details has the documented structure.
- retryable is a valid Boolean.
- HTTP status matches the error classification.

## Privacy Assertion

Responses must not expose unnecessary:

- Stack traces.
- Private filesystem paths.
- Database credentials.
- Raw imported sensitive contents.
- Unsupported internal configuration.

## Domain Status Assertion

A successful HTTP request retrieving a FAILED analytical record must preserve FAILED as its domain execution status.

HTTP request success and analytical execution success are separate concepts.

---

# 20. Pagination Verification

Use an isolated collection containing 25 controlled records.

Set:

    page_size = 10

Expected:

| Request | Expected Items | Expected Total Pages |
|---|---|---|
| page 1 | 10 | 3 |
| page 2 | 10 | 3 |
| page 3 | 5 | 3 |
| page 4 | 0, if approved out-of-range policy permits | 3 |

Verify:

- total_items equals 25.
- Records remain deterministically ordered.
- No records are unintentionally duplicated across pages.
- Unsupported page sizes are rejected.
- Negative page numbers are rejected.

The out-of-range page policy must be confirmed during API contract reconciliation.

---

# 21. Idempotency Verification

## IDEM-TST-001 — Equivalent Repeated Request

Submit an approved creation request twice using the same operation key and equivalent content.

Expected:

- One intended resource or operation exists.
- Repeated response references the same associated operation.

## IDEM-TST-002 — Conflicting Request

Reuse the same key with materially different content.

Expected:

- HTTP 409.
- IDEMPOTENCY_CONFLICT.
- Original resource remains unchanged.

## IDEM-TST-003 — Intentional New Request

Submit an authorized repeated analytical operation using a new operation key.

Expected:

- A distinguishable operation may be created.
- Previous records remain intact.

## IDEM-TST-004 — Concurrent Duplicate Submission

Submit equivalent controlled requests concurrently in an isolated environment.

Expected:

- No unintended duplicate completed records.
- Consistent request handling.

Persistent idempotency design must be approved before these tests are implemented.

---

# 22. Frontend and UI Test Catalogue

**Primary integration phase:** Phase 06.

Earlier applicable frontend tests must execute during the phases in which those capabilities are introduced.

| Test ID | Verification | Expected Result |
|---|---|---|
| UI-TST-001 | Open enabled application pages | Consistent shared shell |
| UI-TST-002 | Navigate between pages | Active route identified |
| UI-TST-003 | Activate every enabled navigation item | Correct destination |
| UI-TST-004 | Open unsupported route | Not-found state |
| UI-TST-005 | Open empty workspace | Meaningful guidance without fictional values |
| UI-TST-006 | Select accepted dataset | Correct analytical context |
| UI-TST-007 | Submit valid import form | Actual accepted dataset |
| UI-TST-008 | Submit invalid import | Correct validation feedback |
| UI-TST-009 | Open dataset preview | Correct records and pagination |
| UI-TST-010 | Inspect data source label | Actual source classification |
| UI-TST-011 | Open historical chart | Values match accepted observations |
| UI-TST-012 | Inspect forecasting options | Only supported methods shown |
| UI-TST-013 | Generate forecast | Actual backend calculation |
| UI-TST-014 | Inspect forecast evaluation | Correct calculated errors |
| UI-TST-015 | Configure approved fictional experiment | Supported inputs only |
| UI-TST-016 | Observe execution lifecycle | Accurate status presentation |
| UI-TST-017 | Repeatedly activate pending submission | Duplicate operation prevented |
| UI-TST-018 | Open scenario comparison | Actual calculated values |
| UI-TST-019 | Display unavailable metric | Not represented as zero |
| UI-TST-020 | Inspect uncertainty panel | Actual supported statistical information |
| UI-TST-021 | Render alternative-preferred record | Correct scenario and evidence |
| UI-TST-022 | Render baseline-preferred record | Correct baseline presentation |
| UI-TST-023 | Render inconclusive record | No preferred scenario shown |
| UI-TST-024 | Render no-feasible-scenario record | Appropriate advisory explanation |
| UI-TST-025 | Inspect recommendation evidence | Matches originating records |
| UI-TST-026 | Submit financial assumption form | Supported input validation |
| UI-TST-027 | Display financial results | Correct positive, negative and zero amounts |
| UI-TST-028 | Omit financial assumption | Unsupported result prevented |
| UI-TST-029 | Open Experiment History | Actual stored records |
| UI-TST-030 | Review historical experiment after dataset change | Original context preserved |
| UI-TST-031 | Disconnect isolated backend | Actual connection error |
| UI-TST-032 | Observe pending operation | Real loading state |
| UI-TST-033 | Navigate using keyboard | Essential actions accessible |
| UI-TST-034 | Focus interactive controls | Visible focus indicator |
| UI-TST-035 | Measure applicable contrast | Approved contrast targets satisfied |
| UI-TST-036 | Inspect form semantics | Accessible labels and errors |
| UI-TST-037 | Verify 1440 px viewport | Desktop layout usable |
| UI-TST-038 | Verify 1280 px viewport | Laptop layout usable |
| UI-TST-039 | Verify 768 px viewport | Tablet layout usable |
| UI-TST-040 | Verify 390 px viewport | Mobile layout usable |
| UI-TST-041 | Inspect page overflow | No unintended horizontal page overflow |
| UI-TST-042 | Disable optional module | Core navigation remains functional |
| UI-TST-043 | Review browser errors | No unresolved critical application errors |
| UI-TST-044 | Complete core browser workflow | Actual integrated operation succeeds |
| UI-TST-045 | Review implemented design tokens | Consistent approved presentation |

UI verification for optional functionality applies only when that functionality is authorized and implemented.

---

# 23. Frontend Formatting Verification

## FMT-TST-001 — Integer Formatting

Input:

    10000

Expected:

Readable grouped numerical representation according to the approved locale.

The underlying value remains unchanged.

## FMT-TST-002 — Missing Value

Input:

    null

Expected:

An accessible unavailable representation rather than zero.

## FMT-TST-003 — Valid Zero

Input:

    0

Expected:

Numerical zero remains visible.

## FMT-TST-004 — Negative Monetary Value

Input:

    -50000 minor currency units

Currency:

    INR

Expected:

An appropriately formatted negative INR 500 amount.

## FMT-TST-005 — Timestamp Formatting

Input:

A valid UTC timestamp.

Expected:

Correct presentation according to the supported local formatting policy.

The underlying stored timestamp must remain unchanged.

---

# 24. End-to-End Test Cases

## E2E-TST-001 — Complete Core Analytical Workflow

**Priority:** T0.

**Applicable phase:** Phase 06 and final regression.

### Preconditions

- Isolated database initialized.
- Actual frontend running.
- Actual backend running.
- Approved synthetic dataset generator available.
- Approved generic fictional computational configuration available.

### Procedure

1. Open the application.
2. Verify service availability.
3. Navigate to Data Studio.
4. Generate or import a suitable synthetic dataset.
5. Select the accepted dataset.
6. Verify source metadata.
7. Inspect historical statistics.
8. Generate an evaluated forecast.
9. Inspect forecast evaluation results.
10. Create an approved fictional experiment.
11. Execute the experiment.
12. Verify actual completion.
13. Open Scenario Comparison.
14. Inspect actual comparative results.
15. Open Decision Intelligence.
16. Evaluate the fictional comparative evidence.
17. Inspect the returned advisory outcome.
18. Review supporting evidence.
19. Refresh the browser.
20. Retrieve the completed analytical records.

### Expected Result

The complete workflow succeeds through actual application interfaces.

Dataset, forecast, experiment, result and recommendation associations remain valid.

Displayed numerical information corresponds to actual backend records.

---

## E2E-TST-002 — Invalid Import Recovery

Submit an invalid CSV.

Verify the validation error.

Submit a corrected valid file.

Expected:

- Invalid file is rejected.
- Corrected file is accepted.
- Previously valid records remain intact.

---

## E2E-TST-003 — Insufficient Forecast History

Select FIX-DAT-001.

Request evaluated forecasting.

Expected:

- Data remains structurally accepted.
- Forecasting limitation is communicated.
- No fabricated prediction appears.

---

## E2E-TST-004 — Analytical Context Change

Complete an analytical operation using Dataset A.

Select Dataset B.

Expected:

- Current context changes appropriately.
- Dataset A results retain original associations.
- No stale results are mislabelled as Dataset B results.

---

## E2E-TST-005 — Backend Unavailability

Open the frontend and make the isolated backend unavailable.

Expected:

- Connection error appears.
- Unsupported operations become unavailable.
- No fabricated successful responses appear.

Restore the backend and verify appropriate recovery.

---

## E2E-TST-006 — Experiment Failure Recovery

Use controlled failure injection in the isolated test environment.

Expected:

- Execution is accurately reported as failed.
- Incomplete results cannot be treated as completed evidence.
- Appropriate retry or revision guidance is available.

---

## E2E-TST-007 — Decision Outcome Presentation

Verify all four supported advisory outcomes through the integrated application.

Expected:

- Correct outcome labels.
- Correct selected scenario references where applicable.
- No selected scenario for inconclusive or no-feasible outcomes.
- Actual evidence remains accessible.

Controlled component fixtures may supplement this verification but cannot replace real decision-engine integration tests.

---

## E2E-TST-008 — Application Restart

Create accepted analytical records.

Restart the isolated application.

Expected:

- Persisted records remain accessible.
- Historical assumptions remain intact.
- Original identifiers remain stable.

---

## E2E-TST-009 — RevenueGuard

Applicable only when authorized.

Create a financial calculation using an eligible fictional analytical result and explicit economic assumptions.

Expected:

- Actual financial calculation occurs.
- Monetary result matches backend arithmetic.
- Financial classification remains illustrative.
- Originating assumptions remain accessible.

---

## E2E-TST-010 — Optional Module Isolation

Execute the complete core application without NetworkFlow and other deferred modules.

Expected:

- Core navigation works.
- Core analytical workflow remains operational.
- Deferred modules are not represented as completed features.

---

# 25. Functional Acceptance Cross-Reference

Preserve the acceptance scenarios established in functional_requirements.md.

| Acceptance ID | Primary Verification |
|---|---|
| FA-001 | PLT-TST-001 through PLT-TST-005 |
| FA-002 | UI-TST-005 |
| FA-003 | DATA-TST-001 and API-TST-005 |
| FA-004 | DATA-TST-002 through DATA-TST-023, applicable invalid cases |
| FA-005 | DATA-TST-032 and UI-TST-011 |
| FA-006 | API-TST-011 and UI-TST-013 |
| FA-007 | E2E-TST-003 |
| FA-008 | SIM-EXT-006 and API-TST-018 |
| FA-009 | SIM-EXT-002 through SIM-EXT-005 |
| FA-010 | AN-TST-020 |
| FA-011 | UI-TST-018 |
| FA-012 | DEC-EXT-001 and DEC-EXT-002 |
| FA-013 | DEC-EXT-003 |
| FA-014 | E2E-TST-009 |
| FA-015 | AN-TST-040 |
| FA-016 | E2E-TST-008 |
| FA-017 | E2E-TST-005 |
| FA-018 | E2E-TST-004 |

The full requirement-to-test mapping must be finalized in requirements_traceability.md.

---

# 26. Performance Verification Cases

All performance measurements must use the approved local reference environment.

## PV-001 — Backend Startup

Procedure:

- Perform at least five documented clean launches.
- Measure initialization duration.

Proposed acceptance:

    Within 10 seconds under defined normal conditions.

Record all observed measurements.

## PV-002 — Initial Interface Usability

Measure the time required for the initial supported application screen to become usable.

Proposed acceptance:

    Within 3 seconds.

## PV-003 — Standard API Latency

Measure an approved representative set of non-computational API requests.

Proposed acceptance:

    P95 below 500 milliseconds.

The sample count and warm-up policy must be approved before benchmarking.

## PV-004 — Dataset Import

Import the approved reference workload containing 10,000 fictional aggregate observations.

Proposed acceptance:

    Within 5 seconds.

Verify that all accepted records persist correctly.

## PV-005 — Historical Analytics

Calculate the supported historical summaries for the reference dataset.

Proposed acceptance:

    Within 2 seconds.

## PV-006 — Forecasting

Execute the approved lightweight forecasting and evaluation workflow.

Proposed acceptance:

    Within 5 seconds for the reference workload.

## PV-007 — Computational Experiment Benchmark

Execute an approved bounded fictional computational workload.

Acceptance:

The performance threshold must be established through the Phase 00 review and applicable controlled benchmarking.

## PV-008 — Memory Behaviour

Execute a documented series of repeated supported application operations.

Expected:

No unexplained sustained memory growth beyond the approved measurement tolerance.

## PV-009 — Backend Line Coverage

Execute the approved backend coverage command.

Proposed acceptance:

    At least 80%.

## PV-010 — Core Analytical Coverage

Measure approved core analytical and decision module coverage.

Proposed target:

    At least 90%.

All targets remain subject to documented approval and actual measurement.

---

# 27. Accessibility Verification Cases

| Test ID | Procedure | Expected Result |
|---|---|---|
| ACC-TST-001 | Navigate using keyboard only | Essential actions reachable |
| ACC-TST-002 | Inspect keyboard focus | Visible focus indicator |
| ACC-TST-003 | Measure normal text contrast | Applicable ratio at least 4.5:1 |
| ACC-TST-004 | Measure applicable large-text contrast | At least 3:1 |
| ACC-TST-005 | Inspect form labels | Meaningful accessible names |
| ACC-TST-006 | Submit invalid form | Accessible validation feedback |
| ACC-TST-007 | Open and close dialog using keyboard | Appropriate focus management |
| ACC-TST-008 | Inspect analytical charts | Essential information available through accessible representation |
| ACC-TST-009 | Inspect status indicators | Meaning not dependent solely on colour |
| ACC-TST-010 | Execute approved automated accessibility checker | No unresolved applicable release-blocking findings |

Formal accessibility certification remains outside the initial verification claims.

---

# 28. Responsive Verification Cases

## RES-TST-001 — Desktop

Viewport width:

    1440 px

Verify:

- Sidebar.
- Analytical workspace.
- Charts.
- Tables.
- Forms.

Expected:

Complete supported desktop functionality.

## RES-TST-002 — Laptop

Viewport width:

    1280 px

Expected:

Core analytical workflows remain usable.

## RES-TST-003 — Tablet

Viewport width:

    768 px

Expected:

Navigation adapts and essential analytical information remains accessible.

## RES-TST-004 — Mobile

Viewport width:

    390 px

Expected:

- Accessible navigation.
- Usable forms.
- Readable analytical information.
- Controlled table scrolling.

## RES-TST-005 — Horizontal Overflow

Inspect core screens at all approved viewport widths.

Expected:

No unintended horizontal page overflow.

Controlled scrolling inside designated analytical tables is permitted.

---

# 29. Local Security Verification Cases

All security verification must remain inside the authorized isolated software application.

| Test ID | Verification | Expected Result |
|---|---|---|
| SEC-TST-001 | Submit invalid request fields | Backend independently rejects invalid input |
| SEC-TST-002 | Submit unsupported file type | Import rejected |
| SEC-TST-003 | Inspect application-managed storage behaviour | Unrestricted user-supplied paths not used |
| SEC-TST-004 | Review persistence query construction | Approved parameterized mechanisms used |
| SEC-TST-005 | Trigger controlled unexpected error | Sanitized user-facing response |
| SEC-TST-006 | Inspect default server configuration | Local-only exposure |
| SEC-TST-007 | Review cross-origin configuration | Approved explicit origins |
| SEC-TST-008 | Inspect private configuration handling | Secrets not embedded in source |
| SEC-TST-009 | Verify imported text rendering | Text treated as data |
| SEC-TST-010 | Review relevant dependency findings | Applicable unresolved findings recorded |
| SEC-TST-011 | Inspect application integrations | No unauthorized external connections |
| SEC-TST-012 | Inspect available analytical actions | No physical equipment-control interfaces |

Do not perform security testing against actual HPCL infrastructure or unrelated third-party services.

---

# 30. Privacy Verification Cases

| Test ID | Verification | Expected Result |
|---|---|---|
| PRV-TST-001 | Submit unsupported identifying columns | Rejected |
| PRV-TST-002 | Submit unsupported personal contact fields | Rejected |
| PRV-TST-003 | Submit unsupported payment-information fields | Rejected |
| PRV-TST-004 | Submit prohibited sensitive facility fields | Rejected |
| PRV-TST-005 | Inspect import failure logs | No unnecessary raw sensitive contents |
| PRV-TST-006 | Inspect successful response payloads | Only approved information |
| PRV-TST-007 | Retrieve synthetic dataset metadata | Classification preserved |
| PRV-TST-008 | Inspect application data handling | No automatic external uploads |
| PRV-TST-009 | Inspect authorized export | Provenance and data boundaries preserved |
| PRV-TST-010 | Inspect isolated test fixtures | No actual confidential enterprise data |

Schema-level privacy tests do not independently establish that an externally supplied dataset has been properly anonymized.

---

# 31. RevenueGuard Extended Verification

Applicable only when RevenueGuard is authorized.

## REV-TST-001 — Positive Result

Use FIX-FIN-001.

Expected:

    INR 500

## REV-TST-002 — Negative Result

Use FIX-FIN-002.

Expected:

    INR -500

## REV-TST-003 — Zero Result

Use FIX-FIN-003.

Expected:

    INR 0

## REV-TST-004 — Missing Assumption

Omit the required monetary value.

Expected:

- Validation error.
- No financial result created.

## REV-TST-005 — Invalid Currency

Supply an unsupported currency identifier.

Expected:

- Validation rejection.

## REV-TST-006 — Financial Classification

Calculate a supported illustrative revenue difference.

Expected:

- Revenue difference classification.
- No verified-profit or realized-savings claim.

## REV-TST-007 — Decimal Arithmetic

Controlled mathematical input:

    Quantity difference = 3
    Assumed unit value = INR 0.10

Expected:

    INR 0.30

Expected minor-unit value:

    30

## REV-TST-008 — Historical Assumption Preservation

Create a calculation, then create another calculation using revised assumptions.

Expected:

- Separate identifiable records.
- Original assumptions and monetary value remain unchanged.

## REV-TST-009 — Currency Rounding

Use approved Decimal rounding fixtures.

Expected:

Exact agreement with the approved currency rounding convention.

The rounding mode must be established before implementation.

---

# 32. Optional Module Verification

## NET-TST-001 — Anonymous Benchmark Records

Verify that benchmark records use approved anonymous identifiers.

## NET-TST-002 — Compatible Aggregate Comparison

Compare approved compatible anonymous summaries.

Expected:

Correct documented descriptive calculations.

## NET-TST-003 — Incompatible Measurement Units

Compare summaries containing incompatible units.

Expected:

Compatibility failure.

## NET-TST-004 — Incompatible Methodology

Compare summaries with unsupported methodology differences.

Expected:

Comparison rejected or appropriately unavailable.

## NET-TST-005 — Benchmark Provenance

Inspect originating summary references.

Expected:

Source classifications and methodology metadata preserved.

## HIS-TST-001 — Historical Listing

Expected:

Actual stored experiments appear.

## HIS-TST-002 — Historical Detail

Expected:

Original assumptions and calculated results remain available.

## HIS-TST-003 — Status Filtering

Expected:

Only records matching the implemented filter are returned.

## EXP-TST-001 — Export Integrity

Expected:

Exported analytical values correspond to their originating stored records.

## EXP-TST-002 — Export Provenance

Expected:

Required units, identifiers, assumptions and source classifications are preserved.

## SET-TST-001 — Supported Preference

Expected:

Approved preference can be changed and retrieved.

## SET-TST-002 — Unsupported Preference

Expected:

Unknown or invalid preference rejected.

## SET-TST-003 — Preference Restart Persistence

Expected:

Supported persisted preference remains available after restart.

## SET-TST-004 — Analytical Integrity

Expected:

Changing presentation preferences does not modify historical calculated results.

Optional tests remain NOT_APPLICABLE when their associated functionality is explicitly deferred.

---

# 33. Regression Verification Catalogue

## REG-TST-001 — Foundation Stability

After implementing any new phase, verify required application initialization and foundational interfaces.

## REG-TST-002 — Data Integrity Stability

Verify accepted datasets, validation and historical summaries after changes to downstream analytical modules.

## REG-TST-003 — Computational Stability

Verify approved generic computational functionality after integrating forecasting and decision services.

## REG-TST-004 — Forecasting Stability

Verify forecasting mathematics and chronological evaluation after decision and interface integration.

## REG-TST-005 — Recommendation Stability

Verify all supported advisory outcomes after adding authorized extensions.

## REG-TST-006 — Persistence Stability

Verify historical record relationships following schema changes.

## REG-TST-007 — API Compatibility

Verify existing supported request-response contracts following backend changes.

## REG-TST-008 — Frontend Stability

Verify previously implemented application interactions following interface modifications.

## REG-TST-009 — Optional Module Isolation

Verify that authorized extensions do not break mandatory core workflows.

## REG-TST-010 — Full Release Regression

Execute every applicable mandatory test before final release acceptance.

---

# 34. Clean Workspace Verification

## REL-TST-001 — Independent Setup

Initialize the application in an authorized isolated workspace using documented prerequisites and setup instructions.

Expected:

Required dependencies and application configuration can be established.

## REL-TST-002 — Fresh Database

Initialize a fresh isolated database.

Expected:

Required migrations succeed.

## REL-TST-003 — Application Startup

Start the complete application using documented instructions.

Expected:

Required services become available.

## REL-TST-004 — Core Workflow

Execute E2E-TST-001 in the clean environment.

Expected:

Complete core analytical workflow succeeds.

## REL-TST-005 — Documentation Accuracy

Compare README instructions against actual setup and execution.

Expected:

No missing mandatory steps or unsupported claims.

## REL-TST-006 — Release Build

Execute the approved optimized frontend build.

Expected:

Successful build output.

## REL-TST-007 — Requirement Coverage

Inspect the final requirements traceability register.

Expected:

Every applicable mandatory requirement has valid verification evidence.

## REL-TST-008 — Known Limitations

Review application limitations and deferred capabilities.

Expected:

Actual unresolved limitations remain accurately documented.

---

# 35. Phase-Based Test Execution Matrix

| Test Family | Primary Phase | Final Regression |
|---|---|---|
| AUD-TST | 00 | Review retained audit evidence |
| PLT-TST | 01 | 08 |
| DATA-TST | 02 | 08 |
| DB-TST | All applicable phases | 08 |
| SIM-EXT | 03 | 08 |
| FCT-EXT | 04 | 08 |
| AN-TST | 02–07 according to capability | 08 |
| UNC-TST | 05 | 08 |
| DEC-EXT | 05 | 08 |
| API-TST | 01–07 according to endpoint | 08 |
| IDEM-TST | Applicable creation phases | 08 |
| UI-TST | 01–07 according to screen | 08 |
| FMT-TST | 06–07 | 08 |
| E2E-TST | 06–07 | 08 |
| PV | Applicable phases | 08 |
| ACC-TST | 06 | 08 |
| RES-TST | 06 | 08 |
| SEC-TST | All applicable phases | 08 |
| PRV-TST | All applicable phases | 08 |
| REV-TST | 07 if authorized | 08 |
| NET-TST | 07 if authorized | 08 |
| HIS-TST | 07 if authorized | 08 |
| EXP-TST | 07 if authorized | 08 |
| SET-TST | 07 if authorized | 08 |
| REG-TST | After applicable changes | 08 |
| REL-TST | 08 | Final acceptance |

---

# 36. Automated Test Naming Conventions

Use descriptive implementation-level test names.

Examples:

    test_csv_import_rejects_missing_required_header

    test_optional_completion_value_remains_null

    test_dataset_fingerprint_is_deterministic

    test_forecast_evaluation_preserves_chronological_boundary

    test_relative_difference_is_undefined_when_baseline_is_zero

    test_inconclusive_decision_has_no_selected_scenario

    test_financial_calculation_preserves_negative_result

Every implemented test should retain its associated catalogue identifier through an approved mapping, marker, comment or metadata mechanism.

Test names should describe observable behaviour rather than internal implementation details.

---

# 37. Test Evidence Requirements

Every formal test execution must preserve:

- Executed command.
- Working directory.
- Application version.
- Relevant environment.
- Exit status.
- Test identifiers or report references.
- Passed count.
- Failed count.
- Skipped count.
- Actual output.
- Applicable limitations.

Suggested evidence location:

    quality/evidence/phase-NN/

Do not fabricate output files.

Evidence must correspond to the actual implementation version being reviewed.

---

# 38. Defect Association

When a test fails, create or update the relevant defect record.

Required relationship:

    Failed Test
        → Defect ID
        → Associated Requirement
        → Corrective Change
        → Retest Evidence
        → Regression Evidence

Do not classify a defect as resolved without successful applicable retesting.

---

# 39. Initial Test Register

At project initialization:

- Every application-level test remains NOT_EXECUTED.
- No coverage percentage is available.
- No benchmark measurement is available.
- No completed application verification is available.
- No passing test count may be claimed.
- No failed test count may be inferred from unexecuted tests.

Application-level verification begins only during authorized implementation phases.

---

# 40. Outstanding Test Contract Decisions

The following details require confirmation before affected tests become executable acceptance cases:

1. Exact dependency versions.
2. Approved synthetic generator configuration.
3. Final forecast evaluation partition policy.
4. Forecast horizon restrictions.
5. Exact fictional computational model contract.
6. Model-specific measurement definitions.
7. Statistical uncertainty methodology.
8. Approved generic decision evaluation rules.
9. Currency rounding convention.
10. Duplicate dataset handling.
11. Persistent idempotency strategy.
12. Interrupted execution recovery.
13. Pagination out-of-range behaviour.
14. Reference computational benchmark workloads.
15. Coverage measurement configuration.
16. Optional extension authorization.

Unresolved required expected outcomes must be classified as specification prerequisites.

The development agent must not invent acceptance conditions after observing implementation results.

---

# 41. Test Catalogue Completion Criteria

The test catalogue is successfully implemented when:

1. Existing test identifiers are preserved.
2. Applicable mandatory catalogue cases have executable verification procedures.
3. Controlled numerical fixtures are independently established.
4. Automated tests use isolated environments.
5. Significant mathematical calculations have meaningful assertions.
6. Persistence tests verify actual database behaviour.
7. API tests verify actual contracts.
8. Frontend tests verify meaningful user interactions.
9. Browser acceptance tests use actual backend services.
10. Applicable performance measurements are recorded.
11. Required regression checks execute.
12. Actual evidence is preserved.
13. Requirement mappings remain current.
14. Deferred functionality is accurately classified.
15. No mandatory failure remains unresolved at approval.

---

# 42. Final Verification Principle

HP ForecourtIQ must establish correctness through evidence rather than assumptions.

Every numerical test must have an independently established expected result.

Every mandatory application workflow must be verified.

Every important persistent relationship must be checked.

Every error condition must remain transparent.

Every recommendation must correspond to actual calculated evidence.

Every passing result must originate from actual execution.

Successful software verification does not independently establish real-world business effectiveness.

**HP ForecourtIQ — Predict. Simulate. Optimize.**
