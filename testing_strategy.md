# HP ForecourtIQ — Testing and Quality Assurance Strategy

## Document Information

| Attribute | Value |
|---|---|
| Product | HP ForecourtIQ |
| Document | Testing and Quality Assurance Strategy |
| Version | 2.0 |
| Testing Methodology | Continuous Phase-Based Verification |
| Backend Testing | Pytest |
| Frontend Testing | Vitest and React Testing Library |
| Browser Testing | Playwright |
| Coverage Measurement | pytest-cov and approved frontend coverage tools |
| Development Environment | Google Antigravity |
| Status | Proposed Engineering Specification |

---

# 1. Document Purpose

This document establishes the comprehensive testing, verification and quality assurance strategy for HP ForecourtIQ.

It defines how application functionality, analytical correctness, persistence, integration, reliability, performance, accessibility and engineering quality must be evaluated throughout development.

The development agent must use this specification when:

- Planning implementation.
- Creating automated tests.
- Preparing controlled test datasets.
- Verifying mathematical calculations.
- Testing backend services.
- Testing API contracts.
- Verifying database persistence.
- Testing frontend components.
- Executing browser-based workflows.
- Measuring application performance.
- Investigating defects.
- Performing regression testing.
- Collecting verification evidence.
- Preparing phase completion reports.
- Evaluating release readiness.

Testing is an integral part of implementation.

It must not be postponed entirely until final release verification.

---

# 2. Quality Assurance Philosophy

HP ForecourtIQ must be developed as a genuinely functional analytical software application.

The following principles are mandatory.

## QA-PR-001 — Verification Over Assumption

Never assume that implemented code works merely because it appears correct.

## QA-PR-002 — Actual Execution

Every reported passing test must originate from an actual executed verification procedure.

## QA-PR-003 — Independent Numerical Evidence

Analytical calculations must be verified against independently established expected results.

## QA-PR-004 — Continuous Testing

Relevant tests must be executed throughout implementation.

## QA-PR-005 — Regression Protection

New functionality must not compromise previously verified capabilities.

## QA-PR-006 — Failure Transparency

Failed and unexecuted checks must remain visible.

## QA-PR-007 — Requirements Traceability

Every mandatory requirement must have an appropriate verification method.

## QA-PR-008 — Test Isolation

Tests must not unintentionally modify normal application data.

## QA-PR-009 — Responsible Validation

Successful fictional computational experiments do not independently establish real-world operational effectiveness.

## QA-PR-010 — Human Approval

Passing tests establish technical readiness for review, not automatic authorization to advance.

---

# 3. Testing Objectives

The testing strategy must establish confidence in:

1. Functional application behaviour.
2. Numerical calculation correctness.
3. Data validation.
4. Forecast evaluation integrity.
5. Computational reproducibility.
6. Scenario comparison accuracy.
7. Recommendation evidence integrity.
8. Database persistence.
9. API compatibility.
10. Frontend interaction.
11. Error recovery.
12. Application responsiveness.
13. Accessibility.
14. Responsive layouts.
15. Privacy preservation.
16. Local application security.
17. Dependency compatibility.
18. Clean workspace initialization.
19. Documentation accuracy.
20. Overall release readiness.

These objectives apply to the authorized software scope.

They do not establish independently validated HPCL business performance.

---

# 4. Testing Architecture

The application shall use multiple complementary verification layers.

## Layer 01 — Static Verification

Evaluate code quality, syntax, formatting, types and dependency configuration without relying exclusively on runtime behaviour.

## Layer 02 — Unit Testing

Verify individual functions, classes and focused application components.

## Layer 03 — Analytical Verification

Verify mathematical calculations against controlled independently established expected values.

## Layer 04 — Persistence Testing

Verify database records, relationships, migrations and transaction behaviour.

## Layer 05 — Integration Testing

Verify interactions between application modules and services.

## Layer 06 — API Contract Testing

Verify documented HTTP interfaces and request-response behaviour.

## Layer 07 — Frontend Component Testing

Verify individual interface components and feature interactions.

## Layer 08 — End-to-End Testing

Verify complete user workflows through actual frontend and backend services.

## Layer 09 — Non-Functional Verification

Evaluate performance, accessibility, responsive behaviour, security, privacy and reliability.

## Layer 10 — Release Acceptance

Evaluate the complete authorized product against its approved requirements.

No single verification layer independently establishes complete product correctness.

---

# 5. Testing Pyramid

The testing architecture should prioritize fast, independently executable tests.

## Foundation — Unit and Analytical Tests

Maintain extensive coverage of:

- Data validation.
- Numerical calculations.
- Forecasting functions.
- Comparative calculations.
- Decision evaluation.
- Financial calculations.
- Application utility functions.

## Middle Layer — Integration and API Tests

Verify:

- Application service interactions.
- Database persistence.
- Transaction boundaries.
- API validation.
- Resource relationships.
- Error responses.

## Upper Layer — Browser and End-to-End Tests

Verify important complete user workflows.

Avoid relying exclusively on slow browser tests for logic that can be independently verified.

## Cross-Cutting Verification

Performance, privacy, security and accessibility checks apply wherever relevant.

Test distribution must reflect actual product risks rather than arbitrary test-count percentages.

---

# 6. Testing Technology Stack

## Backend Testing

| Technology | Responsibility |
|---|---|
| Pytest | Automated Python testing |
| pytest-cov | Backend coverage measurement |
| HTTPX | API integration testing |
| FastAPI testing utilities | Application endpoint verification |
| Ruff | Python static analysis and formatting |
| Mypy | Python type verification |

## Frontend Testing

| Technology | Responsibility |
|---|---|
| Vitest | Frontend unit testing |
| React Testing Library | Component and interaction testing |
| ESLint | Frontend static analysis |
| TypeScript Compiler | Static type verification |

## Browser Testing

| Technology | Responsibility |
|---|---|
| Playwright | Browser-based end-to-end verification |
| Chromium | Proposed primary reference browser |

## Accessibility Verification

An appropriate accessibility testing library, such as axe-core, may be introduced after compatibility and dependency review.

## Performance Verification

Use suitable Python timing utilities, browser performance tooling and controlled application benchmarks.

Exact package versions must be reviewed during Phase 00 and configured during Phase 01.

Do not install unnecessary testing dependencies without a clear verification requirement.

---

# 7. Proposed Test Directory Structure

    HP-ForecourtIQ/
    ├── backend/
    │   └── tests/
    │       ├── conftest.py
    │       ├── unit/
    │       ├── analytical/
    │       ├── integration/
    │       ├── api/
    │       ├── persistence/
    │       ├── performance/
    │       └── fixtures/
    │
    ├── frontend/
    │   ├── src/
    │   │   └── test/
    │   └── e2e/
    │
    ├── tests/
    │   └── fixtures/
    │
    └── quality/
        ├── reports/
        ├── evidence/
        └── defects/

Frontend feature-specific tests may be colocated with their corresponding components.

Create directories only when they serve an actual implementation or verification requirement.

---

# 8. Test Identification Strategy

Preserve the verification identifiers established in existing specifications.

Supported test identifier families include:

- DATA-TST — Data processing.
- DB-TST — Database verification.
- API-TST — API contracts.
- AN-TST — Analytical verification.
- UI-TST — Interface verification.
- FA — Functional acceptance.
- PV — Performance verification.

Additional identifiers may be defined for cross-cutting tests.

Examples:

- E2E-TST-001.
- SEC-TST-001.
- ACC-TST-001.
- REG-TST-001.

Individual executable test cases must be defined in test_cases.md.

Do not create conflicting identifiers for existing verification scenarios.

---

# 9. Test Case Requirements

Every significant test case must identify:

| Attribute | Description |
|---|---|
| Test ID | Stable verification identifier |
| Title | Behaviour being verified |
| Requirement IDs | Associated approved requirements |
| Test category | Unit, integration, API or other category |
| Priority | Verification importance |
| Prerequisites | Required environment and records |
| Input | Controlled test inputs |
| Procedure | Executed verification steps |
| Expected result | Independently established expected behaviour |
| Actual result | Observed execution result |
| Status | Verification outcome |
| Evidence | Relevant output or evidence location |

Expected results must be established before evaluating actual implementation output.

Do not derive an expected numerical answer solely by executing the same function being tested.

---

# 10. Test Status Model

Supported verification statuses:

## NOT_EXECUTED

The verification procedure has not been executed.

## PASS

Actual observed behaviour satisfies the expected result.

## FAIL

Actual observed behaviour does not satisfy the expected result.

## BLOCKED

A missing prerequisite prevents execution.

## NOT_APPLICABLE

The verification does not apply to the authorized implementation scope.

A NOT_APPLICABLE classification requires documented justification.

Skipped mandatory tests must not be treated as passing tests.

An expected-failure designation does not satisfy a mandatory product requirement.

---

# 11. Test Priority Classification

## T0 — Release-Critical

Tests covering:

- Core analytical correctness.
- Data integrity.
- Mandatory workflow execution.
- Recommendation integrity.
- Persistence.
- Privacy.
- Critical application failures.

A failing applicable T0 test blocks the relevant phase or release.

## T1 — Mandatory Functional Quality

Tests covering required functionality, API behaviour, interface interactions and engineering quality.

A failing applicable mandatory T1 test blocks approval.

## T2 — Secondary Quality

Tests covering approved secondary features and less critical presentation behaviour.

These tests become mandatory when associated functionality is included in the authorized release.

## T3 — Optional Investigation

Exploratory or experimental verification that is not currently part of mandatory acceptance.

Test priority does not permit the agent to disregard an approved mandatory requirement.

---

# 12. Test Environment Architecture

Maintain separate execution environments for:

- Application development.
- Automated testing.
- Normal local application use.
- Performance benchmarking.
- Final release verification.

## Environment Isolation

Automated tests must use appropriate isolated configuration.

Testing must not unintentionally access:

- Normal application database files.
- Private imported datasets.
- External enterprise services.
- Unrelated filesystem locations.
- Unauthorized network resources.

Use temporary directories and isolated databases where appropriate.

## Test Environment Metadata

Record:

- Operating system.
- Python version.
- Node.js version.
- Browser version.
- Dependency versions.
- Application version.
- Relevant methodology versions.
- Database schema revision.
- Available system resources where applicable.

Performance and reproducibility results must identify their execution environment.

---

# 13. Test Data Strategy

Use controlled fictional aggregate information for automated testing.

Test data should include:

- Valid observation sequences.
- Invalid observation sequences.
- Constant numerical sequences.
- Sequences containing valid zeros.
- Missing optional values.
- Insufficient historical information.
- Duplicate records.
- Unsupported schema fields.
- Controlled numerical boundary conditions.
- Compatible and incompatible analytical result records.

Test data must remain independent of actual fuel facilities and sensitive operational information.

Do not require actual HPCL customer information or confidential business records to execute the automated verification suite.

---

# 14. Test Fixture Management

Fixtures must provide predictable reusable test inputs.

Proposed fixture categories:

| Fixture Category | Responsibility |
|---|---|
| Dataset fixtures | Valid and invalid aggregate sequences |
| Database fixtures | Isolated persistence environment |
| Forecast fixtures | Controlled mathematical sequences |
| Metric fixtures | Independently calculated numerical summaries |
| Comparison fixtures | Known compatible analytical values |
| Decision fixtures | Structured fictional comparative evidence |
| Financial fixtures | Controlled illustrative monetary calculations |
| API fixtures | Supported request and response contracts |
| Frontend fixtures | Controlled interface states |

Fixtures must be clearly identifiable as testing resources.

Production application services must not load fixed test results as replacements for actual computation.

---

# 15. Deterministic Test Requirements

Automated tests should produce predictable results under equivalent supported conditions.

Requirements include:

- Controlled randomness where applicable.
- Explicit test inputs.
- Stable record ordering.
- Isolated persistent state.
- Appropriate numerical tolerances.
- Independent expected values.
- Avoidance of unnecessary time-dependent assumptions.

Tests must not depend on accidental execution order.

A test that passes only when another unrelated test runs first is defective.

---

# 16. Unit Testing Strategy

Unit tests verify focused application behaviour independently.

## Backend Unit Test Coverage

Required areas include:

- Configuration validation.
- CSV parsing.
- Record validation.
- Dataset consistency checks.
- Canonicalization.
- Content fingerprinting.
- Historical statistics.
- Forecast preparation.
- Forecast calculations.
- Forecast error calculations.
- Metric summaries.
- Comparative arithmetic.
- Decision outcome handling.
- Financial calculation arithmetic.
- Error normalization.

## Unit Testing Principles

- Keep tests focused on meaningful behaviour.
- Use descriptive test names.
- Separate setup, execution and assertions.
- Verify successful and unsuccessful conditions.
- Test valid boundaries.
- Avoid unnecessary dependency on external services.
- Preserve independently defined expectations.

Do not test only whether a function executes without throwing an exception.

Verify the actual returned result.

---

# 17. Analytical Correctness Testing

Analytical verification is a critical component of HP ForecourtIQ.

Every significant numerical calculation must have an independently verifiable test.

The following areas require particular attention:

- Historical statistics.
- Forecast generation.
- Forecast evaluation.
- Generic fictional model results.
- Percentile calculations.
- Statistical summarization.
- Comparative differences.
- Decision evidence.
- Illustrative financial arithmetic.

Analytical tests must establish whether the implementation follows the documented methodology.

Passing numerical tests do not independently establish real-world model validity.

---

# 18. Independent Mathematical Verification

Use manually calculated or independently verified numerical fixtures.

## Example A — Historical Statistics

Input:

    [10, 20, 30, 40, 50]

Expected:

    Count = 5
    Total = 150
    Mean = 30
    Median = 30
    Sample variance = 250
    Sample standard deviation ≈ 15.8113883

## Example B — Rolling Mean

Input:

    [10, 12, 14, 16]

Window:

    3

Expected:

    Rolling mean = 14

## Example C — Forecast Error

Actual:

    [10, 20, 30]

Predicted:

    [12, 18, 33]

Expected:

    MAE ≈ 2.3333333
    RMSE ≈ 2.3804761

## Example D — Relative Difference

Baseline:

    100

Alternative:

    120

Expected:

    Absolute difference = 20
    Relative difference = 20%

## Example E — Zero Reference

Baseline:

    0

Alternative:

    10

Expected:

    Absolute difference = 10
    Relative difference = Undefined

These fixtures are fictional mathematical inputs.

They do not represent verified HPCL operational observations.

---

# 19. Numerical Tolerance Policy

Use explicit floating-point comparison tolerances where appropriate.

Proposed defaults:

- Relative tolerance: 1e-6.
- Absolute tolerance: 1e-8.

Use exact equality for:

- Integer counts.
- Supported enumerations.
- Record identifiers.
- Deterministic content fingerprints.
- Monetary minor-unit values.
- Other exact contractual values.

Individual numerical methods may require separately justified tolerances.

Do not increase tolerances merely to conceal calculation defects.

Any consequential tolerance change must be documented and reviewed.

---

# 20. Forecasting Verification Strategy

The forecasting engine must undergo both numerical and methodological verification.

## Required Tests

- Chronological input ordering.
- Valid naive baseline calculation.
- Valid rolling mean calculation.
- Supported forecast horizon behaviour.
- Missing-period rejection.
- Insufficient-history rejection.
- Valid zero observation handling.
- Mean absolute error calculation.
- Root mean squared error calculation where implemented.
- Compatible method evaluation periods.
- Baseline selection.
- Candidate selection.
- Equal-error selection behaviour.
- Historical record preservation.
- Forecast persistence.
- Forecast metadata integrity.

## Future Information Leakage Test

Construct controlled numerical sequences.

Verify that predictions evaluated against earlier observations are not affected by changes to observations occurring after the corresponding prediction point.

Forecast evaluation must not use future information improperly.

## Forecast Interpretation Verification

Verify that:

- Predictions remain distinguishable from historical observations.
- Evaluation metrics are calculated.
- Method selection corresponds to actual evidence.
- One-step evaluation is not presented as proven multi-period accuracy.
- Unsupported confidence intervals are not fabricated.

---

# 21. Generic Computational Experiment Verification

The experimental engine must remain restricted to approved fictional service-process models.

Testing must establish:

- Supported input validation.
- Successful computational execution.
- Accurate execution status.
- Result completeness.
- Numerical integrity.
- Reproducibility.
- Appropriate handling of unsupported inputs.
- Correct persistence behaviour.
- Bounded software workload handling.
- Accurate interpretation of fictional analytical results.

Do not use actual fuel facility configurations, equipment arrangements or sensitive operational conditions as test environments.

The detailed model-specific verification cases must follow the approved generic analytical contract.

Any unresolved model definition must be recorded as a prerequisite blocker rather than silently invented during implementation.

---

# 22. Reproducibility Verification

Reproducibility tests must verify equivalent supported analytical results under equivalent documented conditions.

## Reproducibility Inputs

Preserve:

- Input dataset fingerprint.
- Configuration.
- Methodology version.
- Controlled randomness metadata where applicable.
- Dependency versions.
- Application version.

## Verification Procedure

1. Execute the approved controlled computation.
2. Preserve its relevant input and configuration metadata.
3. Execute the equivalent supported computation again.
4. Compare the resulting analytical outputs.
5. Apply approved numerical comparison rules.
6. Record observed differences.
7. Investigate unexplained inconsistencies.

Generated record identifiers and timestamps may differ without invalidating numerical equivalence.

Do not claim identical behaviour across untested environments.

---

# 23. Statistical Verification

Statistical summaries must be checked against controlled numerical sequences.

Required verification areas:

- Mean.
- Median.
- Sample standard deviation.
- Minimum.
- Maximum.
- Supported percentiles.
- Valid sample counts.
- Undefined statistical results.
- Approved uncertainty calculations.

## Percentile Fixture

Input:

    [0, 1, 2, 3, 4]

Expected median:

    2

Expected P90 using the documented linear interpolation convention:

    3.6

## Uncertainty Verification

Verify that:

- Interval calculations use the approved statistical method.
- Required sample information is available.
- Unsupported intervals remain unavailable.
- Confidence levels are not fabricated.
- Model limitations remain distinguishable from statistical uncertainty.

---

# 24. Scenario Comparison Testing

The comparison service must be tested independently of the user interface.

Required verification:

- Compatible record retrieval.
- Baseline association.
- Alternative association.
- Metric compatibility.
- Unit compatibility.
- Absolute differences.
- Relative differences.
- Positive differences.
- Negative differences.
- Equal values.
- Zero baseline handling.
- Missing evidence handling.
- Incomplete result rejection.

Comparison tests must not assume every alternative produces an improvement.

The expected interpretation must depend on the approved analytical definitions.

---

# 25. Decision Intelligence Testing

The decision engine must undergo explicit outcome-based verification.

All four supported advisory outcomes must be independently tested.

## Alternative Preferred

Verify that a fictional evidence fixture satisfying the approved decision rules returns the corresponding alternative-preferred outcome.

## Baseline Preferred

Verify that the reference scenario can remain preferred when the approved evidence rules support it.

## Inconclusive

Verify that insufficient or indistinguishable evidence does not produce an unsupported preferred scenario.

## No Feasible Scenario

Verify that a controlled evidence fixture in which no candidate satisfies the approved eligibility rules returns no-feasible-scenario.

## Additional Decision Tests

Verify:

- Objective validation.
- Constraint validation.
- Missing evidence.
- Incompatible metrics.
- Scenario eligibility.
- Historical reference integrity.
- Explanation consistency.
- Evidence persistence.
- Absence of predetermined winners.

Exact decision fixtures must follow the separately approved generic decision methodology.

The decision engine must remain advisory and disconnected from physical operational execution.

---

# 26. Recommendation Explanation Testing

Recommendation explanations must correspond to actual structured evidence.

Tests must verify:

- Correct decision outcome.
- Correct experiment reference.
- Correct selected scenario when applicable.
- Correct objective reference.
- Applicable eligibility information.
- Supporting metric references.
- Relevant assumptions.
- Relevant limitations.
- Uncertainty interpretation.

Do not verify explanations merely by checking that a non-empty text string exists.

Substantive analytical statements must correspond to their originating evidence.

An external LLM is not required for explanation verification.

---

# 27. RevenueGuard Testing

Applicable only when RevenueGuard is authorized.

Verify the approved illustrative monetary calculation using independently established numerical fixtures.

## Required Conditions

- Positive analytical difference.
- Negative analytical difference.
- Zero analytical difference.
- Missing financial assumption.
- Unsupported currency.
- Invalid financial assumption.
- Decimal precision.
- Currency rounding.
- Correct minor-unit storage.
- Historical assumption preservation.
- Correct financial classification.

## Numerical Fixture

Fictional quantity difference:

    10

Explicitly assumed value per unit:

    INR 50

Expected illustrative amount:

    INR 500

Expected stored minor currency units:

    50000

The example is a mathematical verification fixture, not an actual HPCL financial assumption.

The application must not label illustrative revenue differences as verified net profit.

---

# 28. Database Testing Strategy

Database verification must evaluate actual persistent behaviour.

## Mandatory Verification Areas

- Database initialization.
- Migration consistency.
- Primary-key uniqueness.
- Foreign-key enforcement.
- Required-field restrictions.
- Enumeration constraints.
- Dataset version stability.
- Analytical record relationships.
- Transaction rollback.
- Experiment result completeness.
- Recommendation evidence integrity.
- Historical record preservation.
- Application restart persistence.
- Test database isolation.

## Database Test Environments

Use temporary isolated SQLite databases.

Where file-based persistence behaviour is being tested, use temporary file-based databases rather than relying exclusively on in-memory databases.

In-memory database tests do not independently establish persistence across application restarts.

---

# 29. Transaction Failure Testing

Controlled persistence failures must be tested where applicable.

Representative conditions include:

- Failure during dataset import.
- Failure while persisting forecast results.
- Failure while persisting experiment results.
- Failure while storing recommendation evidence.

Expected behaviour:

- Related incomplete writes are rolled back.
- Previously valid records remain intact.
- Failed operations are accurately reported.
- Completion status is not assigned prematurely.
- Appropriate diagnostic information is available.

Failure injection must remain restricted to the isolated test environment.

Do not intentionally damage normal application records.

---

# 30. Database Migration Testing

Every authorized schema migration must undergo verification.

Required checks:

1. Initialize a fresh database.
2. Verify the expected migration revision.
3. Verify required tables.
4. Verify applicable constraints.
5. Verify applicable indexes.
6. Upgrade a controlled earlier-schema database.
7. Verify preservation of existing fictional records.
8. Verify application compatibility after migration.

Destructive migration testing must use isolated disposable data.

Do not execute destructive operations against the user's normal application database without authorization.

---

# 31. Integration Testing Strategy

Integration tests must verify interactions between real application components.

Important integration paths:

## Integration Path A — Data Processing

CSV parser → Validator → Canonicalization → Dataset repository.

## Integration Path B — Forecasting

Accepted dataset → Forecast service → Evaluation service → Persistence.

## Integration Path C — Experimentation

Approved fictional configuration → Computational service → Result persistence.

## Integration Path D — Decision Intelligence

Completed analytical results → Comparison service → Decision service → Recommendation persistence.

## Integration Path E — RevenueGuard

Completed fictional analytical result → Financial validation → Calculation → Persistence.

Integration tests must verify actual data transferred between modules.

Testing services independently does not establish successful integration.

---

# 32. API Contract Testing

All mandatory implemented endpoints must undergo contract verification.

## Successful Request Tests

Verify:

- Expected HTTP method.
- Expected success status.
- Required response fields.
- Correct field types.
- Correct enumerations.
- Actual calculated or persisted values.
- Response envelope consistency.

## Invalid Request Tests

Verify:

- Missing required fields.
- Unsupported values.
- Invalid identifiers.
- Unsupported formats.
- Invalid pagination.
- Incompatible records.
- Unsupported analytical configuration.

## Resource Retrieval Tests

Verify:

- Existing records.
- Nonexistent records.
- Historical record consistency.
- Correct pagination.
- Compatible filtering.

## Failure Tests

Verify:

- Structured error responses.
- Persistence failure handling.
- Backend dependency unavailability.
- Sanitized unexpected errors.

OpenAPI documentation must remain consistent with actual API behaviour.

---

# 33. API Idempotency Testing

Creation and computational execution interfaces must verify approved duplicate-submission safeguards.

Test cases must establish:

- Repeated equivalent requests do not create unintended duplicate records.
- Conflicting content using the same operation key produces the approved conflict response.
- Intentional new analytical requests remain possible.
- Concurrent duplicate requests receive consistent handling.
- Historical records remain correctly associated.
- Retry behaviour does not silently overwrite previous results.

The exact idempotency implementation must follow the approved API and persistence contracts.

---

# 34. Frontend Unit Testing

Frontend unit tests should verify focused interface behaviour.

Required areas include:

- Number formatting.
- Date formatting.
- Currency formatting.
- Nullable value handling.
- API error normalization.
- Supported state transformations.
- Form validation.
- Display-unit formatting where implemented.

Significant analytical calculations must remain authoritative on the backend.

Frontend tests must not introduce independent conflicting business calculation implementations.

---

# 35. React Component Testing

Use appropriate component testing tools to verify actual rendered behaviour.

Required component categories:

- Application navigation.
- Page headers.
- Metric cards.
- Dataset source labels.
- Status indicators.
- Data tables.
- Pagination.
- Validation summaries.
- Loading states.
- Empty states.
- Error states.
- Evidence panels.
- Assumption panels.
- Confirmation dialogs where applicable.

## Component Testing Principles

Prefer verification through accessible user-facing interactions.

Avoid tests that depend unnecessarily on internal component implementation details.

Verify meaningful visible outcomes rather than only component existence.

---

# 36. Frontend Form Testing

Every mandatory form must be tested for:

- Required-field behaviour.
- Supported input types.
- Valid submission.
- Invalid submission.
- Field-level errors.
- Backend validation errors.
- Loading behaviour.
- Duplicate submission prevention.
- Recoverable input preservation.
- Successful completion feedback.

Applicable forms include:

- Dataset import.
- Dataset generation.
- Forecast configuration.
- Approved fictional experiment configuration.
- Decision evaluation.
- RevenueGuard assumptions.

Only currently implemented and authorized fields may be tested as completed functionality.

---

# 37. Frontend Application State Testing

Verify that supported application states remain consistent.

Required conditions:

- No selected dataset.
- Valid selected dataset.
- Dataset change.
- No completed forecast.
- Completed forecast.
- No completed experiment.
- Configured experiment.
- Running execution.
- Completed execution.
- Failed execution.
- Missing recommendation.
- Available recommendation.
- Backend unavailable.

The frontend must not display stale analytical results as though they belong to a newly selected dataset.

Historical records must preserve their original context.

---

# 38. Chart and Table Verification

Analytical charts and tables must be verified against actual source records.

Test:

- Correct displayed values.
- Correct labels.
- Correct units.
- Correct chronological ordering.
- Correct scenario association.
- Appropriate missing-value handling.
- Accessible alternative representations.
- Correct tooltip content where applicable.
- Responsive behaviour.
- Accurate uncertainty presentation.

Visual correctness must not be assessed only by whether a chart renders.

The represented values must match their originating records.

---

# 39. End-to-End Testing Strategy

Use Playwright or the approved browser-testing framework to verify complete user workflows.

Core browser tests must communicate with actual implemented backend services.

Do not use mocked analytical responses as the sole evidence of complete product functionality.

Browser tests must verify meaningful application outcomes.

A page opening successfully does not independently establish functional workflow completion.

---

# 40. Mandatory End-to-End Workflow

## E2E-FLOW-001 — Core Analytical Journey

### Prerequisites

- Initialized isolated application environment.
- Functional backend.
- Functional frontend.
- Available synthetic aggregate dataset.
- Approved generic analytical configuration.

### Workflow

1. Open the application.
2. Verify the actual application availability state.
3. Navigate to Data Studio.
4. Select or generate a valid synthetic dataset.
5. Inspect dataset metadata.
6. Verify the displayed historical summaries.
7. Navigate to Demand Intelligence.
8. Generate a supported forecast.
9. Review calculated forecasting evaluation.
10. Navigate to Simulation Lab.
11. Create the approved fictional experiment.
12. Execute the experiment.
13. Verify actual completion status.
14. Open Scenario Comparison.
15. Verify calculated comparative results.
16. Open Decision Intelligence.
17. Execute the supported decision evaluation.
18. Review the returned advisory outcome.
19. Inspect supporting evidence.
20. Verify persistence of relevant analytical records.

### Expected Result

The complete authorized workflow operates through genuine frontend interactions, backend computation and database persistence.

All displayed analytical values remain associated with their originating records.

No unsupported real-world effectiveness claim appears.

---

# 41. Additional End-to-End Workflows

## E2E-FLOW-002 — Invalid Dataset Recovery

Verify that an invalid CSV is rejected and that the user can submit a corrected file.

## E2E-FLOW-003 — Insufficient Historical Information

Verify that a structurally valid but analytically unsuitable dataset does not produce unsupported forecasts.

## E2E-FLOW-004 — Historical Context Preservation

Verify that selecting another dataset does not change the interpretation of previous analytical records.

## E2E-FLOW-005 — Backend Unavailability

Verify accurate interface feedback when required local backend services become unavailable.

## E2E-FLOW-006 — Experiment Failure Recovery

Verify that a controlled unsuccessful computational operation remains accurately identified and supports appropriate recovery.

## E2E-FLOW-007 — Recommendation Outcomes

Verify correct interface presentation of all four supported advisory outcomes.

## E2E-FLOW-008 — Restart Persistence

Verify that accepted records remain accessible following an isolated application restart.

## E2E-FLOW-009 — RevenueGuard Workflow

When authorized, verify explicit assumption entry, actual calculation and accurate illustrative result presentation.

## E2E-FLOW-010 — Optional Module Isolation

Verify that disabling or deferring optional modules does not break mandatory core functionality.

---

# 42. Mocking and Test Double Policy

Mocks may be used for focused unit and component verification.

Appropriate uses include:

- Controlled API failure responses.
- Component loading states.
- Isolated dependency behaviour.
- Controlled persistence failures.
- Deterministic error conditions.

Mocks must not replace actual functionality verification for:

- Core analytical calculations.
- Mandatory database persistence.
- Complete frontend-backend workflows.
- Required forecasting evaluation.
- Actual recommendation generation.

A passing mocked component test must not be presented as successful end-to-end application integration.

Use real application services in mandatory integrated acceptance workflows.

---

# 43. Accessibility Testing

Verify applicable WCAG 2.2 Level AA requirements identified in non_functional_requirements.md.

## Automated Checks

Where appropriate, verify:

- Missing accessible names.
- Invalid semantic structures.
- Relevant contrast issues.
- Form accessibility.
- Important accessibility rule violations.

## Manual Checks

Verify:

- Keyboard navigation.
- Logical focus order.
- Visible keyboard focus.
- Dialog focus management.
- Meaningful form errors.
- Accessible analytical information.
- Non-colour-only communication.
- Understandable operation status.

Automated accessibility checks alone do not establish complete accessibility conformance.

Formal certification must not be claimed without an appropriate assessment.

---

# 44. Responsive Layout Testing

Verify core application pages at the approved reference viewport widths.

| Category | Reference Width |
|---|---|
| Mobile | 390 px |
| Tablet | 768 px |
| Laptop | 1280 px |
| Desktop | 1440 px |

Required checks:

- Navigation availability.
- Form usability.
- Readable typography.
- Correct layout adaptation.
- Accessible analytical summaries.
- Chart container sizing.
- Controlled table overflow.
- Absence of unintended horizontal page overflow.
- Availability of essential user actions.

Screenshots may support visual verification.

Screenshots do not independently establish interactive correctness.

---

# 45. Performance Testing Strategy

Performance testing must use controlled fictional software workloads.

Record actual measured values.

Do not estimate performance and report the estimate as an observed result.

## Reference Workload

The initial reference data-processing workload contains 10,000 fictional aggregate records.

Additional approved workloads may be established for:

- Historical summary calculation.
- Forecast generation.
- Forecast evaluation.
- Generic computational experimentation.
- Result retrieval.
- Scenario comparison.
- Decision evaluation.
- RevenueGuard calculation.

Workloads must remain within approved software resource limits.

---

# 46. Performance Acceptance Targets

The following targets are inherited from non_functional_requirements.md.

| Measurement | Proposed Target |
|---|---|
| Backend startup | Within 10 seconds |
| Initial usable interface | Within 3 seconds |
| Standard API response P95 | Below 500 ms |
| Reference CSV import | Within 5 seconds |
| Historical analytics | Within 2 seconds |
| Lightweight forecasting | Within 5 seconds |
| Generic computational workload | Target established through approved benchmarking |
| Repeated-operation memory behaviour | No unexplained sustained growth |

These are proposed local software acceptance targets.

They are not measured results or HPCL enterprise service-level guarantees.

Review their suitability during Phase 00.

---

# 47. Performance Measurement Protocol

Each benchmark must record:

- Benchmark identifier.
- Associated requirement.
- Application version.
- Methodology version where applicable.
- Hardware environment.
- Software environment.
- Input workload.
- Measurement procedure.
- Number of repetitions.
- Warm-up policy.
- Observed minimum.
- Observed median.
- Observed maximum.
- Relevant percentile measurements.
- Known limitations.

Use a consistent percentile convention.

For formal P95 latency measurements, use an approved sample size sufficient to provide a meaningful estimate.

Do not calculate a formal P95 from a single request.

Performance acceptance conditions must not be changed retrospectively without documented approval.

---

# 48. Performance Test Stability

Performance measurements may vary because of environmental conditions.

Record relevant factors including:

- Available memory.
- Other active local workloads.
- Dependency environment.
- Browser configuration.
- Cold-start or warm-start conditions.
- Database state.

Investigate unstable or inconsistent results.

Do not repeatedly execute benchmarks and report only the most favourable measurement.

Avoid running unbounded workloads that may exhaust the development environment.

---

# 49. Local Application Security Testing

Security verification must remain restricted to the authorized local application.

Required verification areas:

- Backend input validation.
- File import restrictions.
- Safe handling of uploaded filenames.
- Appropriate database query construction.
- Sanitized error responses.
- Local-only default service configuration.
- Restricted cross-origin configuration.
- Safe rendering of imported content.
- Dependency review.
- Protection of configuration secrets.

Do not conduct unauthorized testing against HPCL systems, external retail infrastructure or unrelated third-party services.

Do not claim penetration testing certification or complete enterprise security assurance from local application checks.

---

# 50. Privacy Testing

Verify that accepted data contracts do not require prohibited personal or sensitive information.

Required tests:

- Unexpected identifying fields are rejected.
- Unsupported confidential data structures are rejected.
- Sensitive facility information is not accepted by the approved schema.
- Raw imported contents are not unnecessarily logged.
- Error responses remain sanitized.
- Synthetic source classification is preserved.
- Application records are not automatically uploaded externally.
- Exports preserve appropriate provenance where implemented.

Schema verification does not independently guarantee complete anonymization.

Authorized data handling remains necessary.

---

# 51. Reliability and Recovery Testing

Verify representative failure conditions.

| Failure Condition | Expected Behaviour |
|---|---|
| Invalid input | Meaningful validation error |
| Missing dataset | Appropriate prerequisite guidance |
| Database unavailable | Accurate service failure |
| Failed import | No partially accepted dataset |
| Failed forecast | No fabricated predictions |
| Failed experiment | Accurate unsuccessful status |
| Incomplete results | Unsupported decisions prevented |
| Backend disconnected | Appropriate frontend connection error |
| Interrupted execution | Accurate recovery status |
| Application restart | Valid persisted records remain accessible |

Controlled failure testing must use isolated application environments.

---

# 52. Coverage Measurement Policy

Coverage is an engineering indicator, not independent proof of correctness.

Proposed coverage targets inherited from the NFR specification:

| Area | Target |
|---|---|
| Approved application backend | At least 80% line coverage |
| Core analytical modules | Target at least 90% line coverage |
| Core decision modules | Target at least 90% line coverage |
| Mandatory requirements | 100% verified coverage at final release |
| Applicable mandatory tests | 100% passing |

The 90% core-module targets must receive explicit acceptance conditions during Phase 00.

Frontend coverage thresholds may be established during the audit based on implemented responsibilities.

Do not introduce an arbitrary frontend coverage requirement without review.

---

# 53. Coverage Integrity Rules

Coverage reports must:

- Identify the measured source directories.
- Identify included and excluded modules.
- Identify actual executed tests.
- Report uncovered regions where supported.
- Preserve the measurement environment.

Do not exclude critical source code merely to increase reported coverage.

Do not write meaningless tests that execute code without verifying important behaviour.

Generated or third-party code exclusions must be justified.

Important branches must receive meaningful assertions even where line coverage already satisfies its numerical target.

---

# 54. Static Analysis Strategy

Static verification must evaluate applicable source code.

## Backend

Proposed checks:

- Python linting.
- Formatting verification.
- Type verification.
- Relevant dependency checks.

## Frontend

Proposed checks:

- ESLint.
- TypeScript type checking.
- Formatting consistency where configured.
- Optimized build verification.

Do not suppress legitimate errors solely to obtain a passing command.

Any justified suppression must be narrow, documented and reviewed where consequential.

---

# 55. Regression Testing Policy

Regression testing ensures that new development does not break previously verified functionality.

## Focused Regression

Execute tests directly related to modified components.

## Cross-Module Regression

Execute tests covering affected dependent modules and interfaces.

## Phase Regression

Execute all applicable mandatory checks inherited from approved predecessor phases.

## Release Regression

Execute the complete applicable mandatory verification suite.

Previously approved requirements remain in force unless formally revised.

A new feature is not accepted if its implementation breaks an existing mandatory workflow.

---

# 56. Regression Test Selection

When source code changes, identify:

1. Modified components.
2. Associated requirement IDs.
3. Directly affected tests.
4. Dependent services.
5. Affected persistence contracts.
6. Affected API contracts.
7. Affected frontend workflows.
8. Applicable cross-cutting requirements.

Select relevant focused verification during development.

Before phase completion, execute the required phase regression suite.

At final release, execute the complete applicable suite.

Record the actual test-selection scope.

---

# 57. Defect Severity Classification

Use the severity classifications established in non_functional_requirements.md.

## SEV-1 — Critical

Examples:

- Data corruption.
- Incorrect mandatory analytical results.
- Sensitive information exposure.
- Misleading decision outcomes.
- Mandatory core workflow failure.

Must be resolved before applicable phase approval.

## SEV-2 — High

Examples:

- Required integration failure.
- Significant input validation defect.
- Persistent record retrieval failure.
- Important accessibility barrier.

Must be resolved when affecting an authorized mandatory requirement.

## SEV-3 — Medium

Examples:

- Recoverable secondary workflow issue.
- Limited performance degradation.
- Non-critical interface inconsistency.

Document and prioritize according to impact.

## SEV-4 — Low

Examples:

- Minor formatting problem.
- Minor visual inconsistency.
- Non-critical documentation correction.

May be addressed during approved corrective work.

Severity must reflect actual impact.

---

# 58. Defect Record Structure

Each significant defect should receive a stable identifier.

Proposed convention:

    DEF-001
    DEF-002
    DEF-003

Required defect record fields:

- Defect identifier.
- Discovery date.
- Discovery phase.
- Associated requirement.
- Associated test.
- Affected component.
- Severity.
- Expected behaviour.
- Actual behaviour.
- Reproduction conditions.
- Relevant evidence.
- Root cause where established.
- Corrective change.
- Retest result.
- Regression result.
- Resolution status.

Suggested defect record location:

    quality/defects/

Do not create fabricated defect records.

---

# 59. Defect Resolution Workflow

When verification fails:

1. Preserve the failing result.
2. Identify the affected requirement.
3. Reproduce the issue where possible.
4. Investigate the underlying cause.
5. Determine the appropriate corrective change.
6. Implement the authorized correction.
7. Rerun the originally failing test.
8. Execute affected regression checks.
9. Record the actual result.
10. Update the defect status.

A defect is not resolved merely because the source code was changed.

Resolution requires applicable verification evidence.

If correction requires work outside the authorized phase, record the blocker and obtain appropriate approval.

---

# 60. Flaky Test Management

A flaky test produces inconsistent outcomes under apparently equivalent conditions.

When a flaky test is identified:

- Preserve the inconsistent execution evidence.
- Investigate environmental and application dependencies.
- Identify timing or isolation problems.
- Remove unsupported assumptions.
- Correct the underlying issue.
- Verify repeated stable behaviour.

Do not repeatedly rerun a failing test until a favourable result appears and then disregard earlier failures.

Unexplained instability in mandatory verification prevents reliable phase approval.

---

# 61. Test Execution Commands

The following commands are proposed verification interfaces.

Exact configuration must be established during Phase 01.

## Backend

    python -m pytest

    python -m pytest --cov=app --cov-report=term-missing

    python -m ruff check .

    python -m ruff format --check .

    python -m mypy app

## Frontend

    npm run lint

    npm run typecheck

    npm run test

    npm run build

    npm run test:e2e

Automated test commands should terminate reliably and return meaningful exit statuses.

The agent must record the working directory and actual command used.

Do not report an unconfigured command as successfully executed.

---

# 62. Verification Evidence Policy

Every mandatory formal verification must preserve appropriate evidence.

Evidence may include:

- Test command output.
- Exit status.
- Test summary.
- Coverage report.
- API response verification.
- Browser test output.
- Numerical comparison results.
- Performance measurements.
- Screenshots.
- Accessibility findings.
- Database verification results.

Screenshots must correspond to actual executed application states.

Do not fabricate command outputs or screenshots.

Do not store unnecessary sensitive information in evidence files.

---

# 63. Evidence Directory Organization

Use the established quality directory.

    quality/
    ├── reports/
    ├── evidence/
    │   └── phase-NN/
    │       ├── backend-tests.txt
    │       ├── frontend-tests.txt
    │       ├── coverage-report/
    │       ├── api-verification/
    │       ├── browser-tests/
    │       ├── screenshots/
    │       └── performance/
    └── defects/

The exact files created must depend on actual executed verification.

Do not create empty evidence files solely to satisfy a directory structure.

Evidence filenames should be understandable and traceable to their phase and purpose.

---

# 64. Test Execution Record Template

Each formal verification record should include:

    Verification ID:

    Associated Requirement IDs:

    Phase:

    Verification Objective:

    Environment:

    Working Directory:

    Executed Command or Procedure:

    Expected Result:

    Actual Observed Result:

    Exit Status:

    Test Count:

    Passed Count:

    Failed Count:

    Skipped Count:

    Evidence Location:

    Related Defects:

    Known Limitations:

    Final Verification Status:

Actual values must be recorded following execution.

Unknown or unavailable information must remain explicitly identified.

---

# 65. Phase 00 Testing Responsibilities

Phase 00 is an audit phase.

No application implementation or dependency installation is authorized.

Verify:

- Required testing documents are available.
- Proposed verification tools are appropriate.
- Actual development environment is identified.
- Testing prerequisites are established.
- Coverage expectations are reviewed.
- Performance workloads are reviewed.
- Outstanding analytical test-contract decisions are identified.
- Mandatory acceptance conditions are understandable.

Code-level tests that cannot yet exist must remain NOT_EXECUTED or appropriately NOT_APPLICABLE to the audit.

Do not report application tests as passed before implementation begins.

---

# 66. Phase 01 Testing Responsibilities

Verify the application foundation.

Required categories:

- Backend initialization.
- Frontend initialization.
- API health behaviour.
- Database initialization.
- Foreign-key enforcement.
- Configuration validation.
- Application shell.
- API connectivity.
- Error handling.
- Test environment isolation.
- Static analysis.
- Type checking.
- Optimized frontend build.

Establish actual executable verification commands.

---

# 67. Phase 02 Testing Responsibilities

Verify Data Studio.

Required categories:

- CSV parsing.
- Schema validation.
- Record validation.
- Dataset consistency.
- Missing values.
- Duplicate records.
- Canonicalization.
- Content fingerprinting.
- Synthetic generation reproducibility.
- Data provenance.
- Transaction rollback.
- Historical statistics.
- Dataset persistence.
- Data API contracts.
- Authorized interface interactions.
- Reference workload performance.

Execute applicable Phase 01 regression verification.

---

# 68. Phase 03 Testing Responsibilities

Verify the approved generic fictional computational engine.

Required categories:

- Approved configuration validation.
- Actual computational execution.
- Metric calculation correctness.
- Reproducibility.
- Numerical integrity.
- Result completeness.
- Execution lifecycle.
- Persistence.
- Failure handling.
- Software workload limits.
- Applicable analytical coverage.

Do not use real facility configurations or equipment information as verification inputs.

Execute applicable previous-phase regression checks.

---

# 69. Phase 04 Testing Responsibilities

Verify Demand Intelligence.

Required categories:

- Time-series preparation.
- Naive forecasting.
- Rolling mean forecasting.
- Chronological evaluation.
- Forecast error calculations.
- Future information leakage prevention.
- Method selection.
- Insufficient-history handling.
- Missing-period handling.
- Forecast persistence.
- Forecast API integration.
- Reference forecasting performance.

Execute applicable previous-phase regression checks.

---

# 70. Phase 05 Testing Responsibilities

Verify comparative and decision intelligence.

Required categories:

- Compatible result retrieval.
- Comparative arithmetic.
- Zero-reference handling.
- Metric availability.
- Statistical summarization.
- Uncertainty interpretation.
- All four advisory outcomes.
- Evidence integrity.
- Explanation consistency.
- Recommendation persistence.
- API contracts.
- Cross-record compatibility.

Execute applicable previous-phase regression checks.

---

# 71. Phase 06 Testing Responsibilities

Verify complete frontend integration.

Required categories:

- Application navigation.
- Dataset import workflow.
- Dataset selection.
- Historical visualization.
- Forecast generation.
- Forecast evaluation.
- Fictional experiment execution.
- Result comparison.
- Recommendation review.
- Historical context.
- Loading states.
- Error states.
- Empty states.
- Keyboard navigation.
- Accessibility.
- Responsive layouts.
- Browser console review.
- Frontend component tests.
- End-to-end tests.
- Optimized build.

Mandatory core workflows must use actual backend analytical services.

---

# 72. Phase 07 Testing Responsibilities

Verify authorized business intelligence extensions.

When RevenueGuard is implemented:

- Financial assumption validation.
- Positive monetary calculations.
- Negative monetary calculations.
- Zero monetary calculations.
- Financial precision.
- Currency formatting.
- Illustrative classification.
- Historical assumption preservation.

When additional extensions are authorized, execute their associated tests.

Verify that optional modules do not break the core application.

Deferred functionality must not be reported as tested and complete.

---

# 73. Phase 08 Testing Responsibilities

Execute complete authorized release verification.

Required activities:

- Full applicable backend test suite.
- Full applicable analytical test suite.
- Full applicable database test suite.
- Full applicable API test suite.
- Full applicable frontend test suite.
- Full applicable browser test suite.
- Coverage measurement.
- Static analysis.
- Type checking.
- Optimized frontend build.
- Performance benchmarks.
- Accessibility checks.
- Responsive verification.
- Privacy checks.
- Applicable local security checks.
- Clean workspace initialization.
- Restart persistence.
- Documentation consistency.
- Requirements traceability audit.

Final release verification must not omit previous mandatory requirements merely because earlier phases were approved.

---

# 74. Phase Verification Gates

| Gate | Testing Responsibility |
|---|---|
| G01 | Verify authorized requirements and scope coverage |
| G02 | Verify applicable static analysis and code quality |
| G03 | Execute mandatory automated tests |
| G04 | Verify expected functional behaviour |
| G05 | Verify required module integration |
| G06 | Verify previous functionality through regression checks |
| G07 | Record actual verification evidence and documentation |
| G08 | Obtain explicit human approval |

Gates G01–G07 must satisfy their applicable acceptance conditions before READY_FOR_REVIEW.

G08 remains pending until explicit user approval.

If any applicable mandatory technical gate fails, the phase must remain BLOCKED.

---

# 75. Testing Failure Restrictions

The development agent must never:

- Fabricate passing test results.
- Hide failed test output.
- Report unexecuted tests as passing.
- Remove meaningful failing assertions without justification.
- Weaken numerical tolerances to hide errors.
- Replace actual application calculations with fixed outputs.
- Skip mandatory integration verification.
- Conceal persistence failures.
- Treat expected failures as completed requirements.
- Mark a blocked phase as approved.
- Claim verified real-world business impact from fictional data.

Verification integrity is a mandatory engineering requirement.

---

# 76. Manual Testing Strategy

Manual testing complements automated verification.

Appropriate manual verification areas include:

- Visual consistency.
- Keyboard navigation.
- Analytical readability.
- Form usability.
- Responsive layout.
- Error-message clarity.
- Assumption disclosure.
- Recommendation explanation readability.
- Documentation accuracy.

Each formal manual check must have:

- Defined procedure.
- Expected behaviour.
- Observed behaviour.
- Verification status.
- Supporting evidence where appropriate.

Do not record a subjective impression as proof of numerical correctness.

---

# 77. Exploratory Testing

Exploratory testing may identify issues not covered by predefined test cases.

Explore supported application behaviour such as:

- Changing dataset selections.
- Navigating during pending operations.
- Repeatedly opening historical records.
- Submitting invalid forms.
- Recovering from connectivity failures.
- Inspecting unavailable analytical values.
- Resizing the application viewport.
- Using keyboard navigation.

Exploration must remain inside the approved local software environment.

Meaningful defects discovered through exploration must enter the defect register.

---

# 78. Requirements Traceability Integration

Every mandatory requirement must map to one or more appropriate verification cases.

The relationship must be maintained as:

    Product Requirement
        → Functional Requirement
        → Applicable Non-Functional Requirement
        → Implementation Task
        → Test Case
        → Executed Verification
        → Evidence
        → Requirement Status

The complete mapping belongs in requirements_traceability.md.

Test existence does not establish test execution.

Test execution does not establish success unless the observed result satisfies the expected condition.

---

# 79. Test Metrics and Reporting

Phase reports should include applicable:

- Total planned tests.
- Total executed tests.
- Passed tests.
- Failed tests.
- Skipped tests.
- Blocked tests.
- Not-executed tests.
- Requirement verification coverage.
- Backend line coverage.
- Core analytical coverage.
- Core decision coverage.
- Identified defects.
- Resolved defects.
- Unresolved defects.
- Performance measurements.

Test pass rate may be calculated from executed passing and failing tests.

Skipped, blocked and not-executed tests must be reported separately.

A 100% pass rate among executed tests does not establish full acceptance when mandatory tests remain unexecuted.

---

# 80. Test Exit Criteria

An authorized implementation phase satisfies its testing requirements only when:

1. Applicable mandatory tests exist.
2. Required verification has actually executed.
3. Mandatory tests pass.
4. Required regression checks pass.
5. Approved coverage conditions are satisfied.
6. Relevant analytical outputs are independently verified.
7. Applicable integration tests pass.
8. Required defects are resolved.
9. Verification evidence is available.
10. Documentation accurately reflects the implementation.
11. Outstanding limitations are recorded.
12. The phase report is complete.

The phase may then transition to READY_FOR_REVIEW.

Explicit human approval remains mandatory.

---

# 81. Release Acceptance Testing

Final release acceptance requires verification of the complete authorized application.

Mandatory release conditions include:

- All applicable P0 requirements verified.
- Authorized extensions verified.
- Complete core workflow executed.
- Required analytical calculations verified.
- Reproducibility verified.
- Data persistence verified.
- API contracts verified.
- Frontend integration verified.
- Relevant performance targets verified.
- Accessibility requirements reviewed.
- Responsive layouts verified.
- Applicable security and privacy checks completed.
- Clean workspace setup verified.
- Required regression suite passed.
- No unresolved critical defects.
- Accurate documentation and evidence.

Do not claim release acceptance before explicit user approval.

---

# 82. Software Validation Versus Business Validation

The following validation categories must remain distinct.

## Software Verification

Establishes whether implemented software satisfies its specified behaviour.

## Analytical Verification

Establishes whether calculations follow documented mathematical methodologies.

## Computational Model Validation

Evaluates the approved fictional model under its declared assumptions.

## Real-World Business Validation

Requires appropriate representative data, authorized stakeholder participation and independently reviewed evidence.

## Financial Impact Validation

Requires actual commercial evidence and an appropriate evaluation methodology.

Passing the software testing strategy does not establish actual HPCL waiting-time reductions, financial improvements or nationwide scalability.

---

# 83. Outstanding Testing Decisions

Confirm the following during Phase 00 or before their applicable implementation phase:

- Exact testing dependency versions.
- Backend test runner configuration.
- Frontend test runner configuration.
- Browser testing configuration.
- Coverage measurement scope.
- Core-module coverage acceptance conditions.
- Reference computational workloads.
- Performance measurement repetition counts.
- Approved numerical tolerances.
- Test fixture formats.
- Generic fictional model verification cases.
- Approved decision methodology fixtures.
- Accessibility tooling.
- Supported browser scope.
- Clean workspace verification procedure.

Unresolved testing prerequisites must remain documented.

Do not silently classify unavailable verification as successful.

---

# 84. Relationship to Supporting Documents

This strategy must remain consistent with:

- AGENTS.md.
- product_requirements.md.
- functional_requirements.md.
- non_functional_requirements.md.
- technical_implementation.md.
- database_schema.md.
- api_contracts.md.
- data_specification.md.
- analytics_engine.md.
- ui_ux.md.
- implementation_plan.md.
- test_cases.md.
- requirements_traceability.md.
- phase_gate_protocol.md.
- phase_report_template.md.
- progress.json.

This document defines the testing approach.

Individual executable test inputs and expected results belong in test_cases.md.

The approval mechanism belongs in phase_gate_protocol.md.

Actual verification results belong in phase reports and evidence records.

---

# 85. Final Quality Assurance Principle

HP ForecourtIQ must be verified continuously throughout development.

Every significant function must be tested.

Every important numerical calculation must be independently checked.

Every persistent relationship must remain valid.

Every mandatory workflow must execute through genuine application services.

Every failed verification must remain visible.

Every reported result must originate from actual evidence.

Every phase must satisfy its applicable quality requirements.

Every release claim must remain consistent with actual verification.

The objective is not simply to produce a large quantity of passing tests.

The objective is to establish reliable evidence that the authorized software application works correctly.

**HP ForecourtIQ — Predict. Simulate. Optimize.**
