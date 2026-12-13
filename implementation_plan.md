# HP ForecourtIQ — Master Implementation Plan

## Document Information

| Attribute | Value |
|---|---|
| Product | HP ForecourtIQ |
| Full Name | Intelligent Retail Operations Digital Twin |
| Document | Master Implementation Plan |
| Version | 2.0 |
| Development Environment | Google Antigravity |
| Architecture | Modular Monolith |
| Development Methodology | Sequential Phase-Gated Development |
| Total Development Phases | 9 |
| Status | Awaiting Requirements Audit |
| Current Authorized Phase | None |

---

# 1. Document Purpose

This document establishes the authoritative development sequence for HP ForecourtIQ.

It translates the approved project specifications into ordered engineering phases, implementation tasks, dependencies, deliverables, verification requirements and approval conditions.

The development agent must follow this plan together with AGENTS.md and phase_gate_protocol.md.

This document defines:

- Development phases.
- Phase objectives.
- Implementation boundaries.
- Required prerequisites.
- Ordered engineering tasks.
- Expected deliverables.
- Requirement coverage.
- Verification responsibilities.
- Phase acceptance conditions.
- Failure recovery.
- Progress reporting.
- Release acceptance.

The application must be developed as a genuinely functional and maintainable analytical software product.

Completing source files or creating application interfaces does not independently establish successful implementation.

Every completed phase requires actual verification evidence.

---

# 2. Master Development Objectives

## IMP-OBJ-001 — Controlled Development

Implement one explicitly authorized phase at a time.

## IMP-OBJ-002 — Requirements Compliance

Maintain traceability between approved requirements, implementation tasks and verification evidence.

## IMP-OBJ-003 — Functional Completeness

Ensure completed application capabilities perform their intended responsibilities.

## IMP-OBJ-004 — Analytical Correctness

Verify significant computational results independently.

## IMP-OBJ-005 — Progressive Integration

Integrate application modules through documented interfaces and dependencies.

## IMP-OBJ-006 — Continuous Verification

Execute applicable unit, integration, contract, frontend and regression tests during development.

## IMP-OBJ-007 — Context Preservation

Maintain persistent project documentation and progress records across development sessions.

## IMP-OBJ-008 — Human Approval

Require explicit approval before advancing to the next implementation phase.

## IMP-OBJ-009 — Scope Discipline

Prevent unnecessary functionality, architecture complexity and unauthorized integrations.

## IMP-OBJ-010 — Release Reliability

Produce a verified local application with accurate setup instructions and documented limitations.

---

# 3. Authoritative Development Documents

Before beginning implementation, the agent must inspect the following project documents.

| Document | Responsibility |
|---|---|
| AGENTS.md | Agent behaviour and development rules |
| MASTER_CONTEXT.md | Complete project context |
| overview.md | Product structure |
| research_summary.md | Research justification |
| product_requirements.md | Product obligations |
| functional_requirements.md | Detailed application behaviour |
| non_functional_requirements.md | Engineering quality requirements |
| technical_implementation.md | Software architecture |
| database_schema.md | Persistence contracts |
| api_contracts.md | Application interfaces |
| data_specification.md | Dataset contracts |
| analytics_engine.md | Computational methodology |
| ui_ux.md | Visual and interaction design |
| implementation_plan.md | Ordered development execution |
| testing_strategy.md | Verification methodology |
| test_cases.md | Individual verification cases |
| requirements_traceability.md | Requirement coverage |
| phase_gate_protocol.md | Approval and progression rules |
| phase_report_template.md | Completion report structure |
| progress.json | Persistent development state |
| README.md | Setup and application documentation |

The original research reports should remain available under sources/.

Missing documents or contradictory consequential requirements must be identified during Phase 00.

---

# 4. Development Authority

The development agent must not independently authorize implementation.

The following actions require appropriate user authorization:

- Starting a development phase.
- Consequential architecture modifications.
- Changes to mandatory requirements.
- Changes to analytical methodology.
- Destructive filesystem operations.
- Destructive database migrations.
- Significant dependency changes.
- External service integration.
- Public deployment.
- Scope expansion.
- Advancement to the next development phase.

A request to review documentation does not automatically authorize application implementation.

Phase authorization applies only to the specified phase.

---

# 5. Development Phase Overview

| Phase | Name | Primary Outcome |
|---|---|---|
| 00 | Workspace and Requirements Audit | Verified implementation readiness |
| 01 | Project Foundation | Functional application architecture |
| 02 | Data Studio | Validated and persistent aggregate data |
| 03 | Core Simulation Engine | Verified fictional computational model |
| 04 | Demand Intelligence | Evaluated forecasting engine |
| 05 | Experiment and Decision Intelligence | Comparative evidence and recommendations |
| 06 | Frontend Integration | Complete core user-facing application |
| 07 | Business Intelligence | Authorized business extensions |
| 08 | Final Verification and Release | Verified local application release |

Phase numbering is permanent.

Do not introduce additional phases or reorder mandatory phases without approval.

---

# 6. Phase Dependency Model

The mandatory implementation sequence is:

Phase 00

→ Phase 01

→ Phase 02

→ Phase 03

→ Phase 04

→ Phase 05

→ Phase 06

→ Phase 07

→ Phase 08

Each phase depends on approval of its required predecessor.

Phase 07 may have a reduced or deferred scope when optional capabilities are not authorized.

Such a decision must be explicitly documented and approved.

Phase 08 cannot begin until the authorized release scope is established.

---

# 7. Phase Lifecycle

Each development phase must use one of the following statuses:

- NOT_STARTED
- AUTHORIZED
- IN_PROGRESS
- VERIFYING
- BLOCKED
- READY_FOR_REVIEW
- APPROVED

## NOT_STARTED

The phase has not received authorization.

## AUTHORIZED

The user has explicitly permitted execution of the phase.

## IN_PROGRESS

The agent is implementing authorized tasks.

## VERIFYING

Implementation is undergoing mandatory verification.

## BLOCKED

A prerequisite, implementation issue or mandatory verification failure prevents completion.

## READY_FOR_REVIEW

All applicable mandatory checks have passed and the phase report is available.

## APPROVED

The user has explicitly accepted the phase.

The agent must not transition a phase to APPROVED without user approval.

---

# 8. Standard Phase Execution Procedure

Every authorized phase must follow this procedure.

## Step 01 — Recover Context

Inspect:

- AGENTS.md.
- MASTER_CONTEXT.md.
- progress.json.
- Current implementation plan.
- Applicable specifications.
- Previous phase reports.
- Existing repository contents.

Determine the actual current implementation state.

## Step 02 — Confirm Authorization

Verify that the requested phase is explicitly authorized.

Verify approval of required predecessor phases.

## Step 03 — Review Requirements

Identify the applicable:

- Product requirements.
- Functional requirements.
- Non-functional requirements.
- Technical contracts.
- Test cases.

## Step 04 — Prepare Execution Tasks

Create an ordered list of implementation tasks for the authorized phase.

Do not expand the authorized scope.

## Step 05 — Implement

Create or modify the required application components.

Follow approved architecture and code conventions.

## Step 06 — Verify Incrementally

Run relevant focused tests as individual capabilities are implemented.

## Step 07 — Execute Phase Verification

Run all applicable mandatory phase checks.

## Step 08 — Resolve Failures

Investigate and correct implementation defects.

Rerun affected tests and required regression checks.

## Step 09 — Prepare Evidence

Record actual commands, exit statuses, test outcomes and relevant evidence.

## Step 10 — Prepare Phase Report

Create the required completion report using phase_report_template.md.

## Step 11 — Update Progress

Update progress.json accurately.

Set the phase to READY_FOR_REVIEW only when all applicable mandatory gates pass.

Otherwise set the phase to BLOCKED.

## Step 12 — Request Approval

Present the phase results to the user.

Do not begin implementation of the next phase.

---

# 9. Phase 00 — Workspace and Requirements Audit

## 9.1 Phase Information

| Attribute | Value |
|---|---|
| Phase ID | PH-00 |
| Name | Workspace and Requirements Audit |
| Priority | Mandatory |
| Prerequisites | Complete project documentation |
| Application Implementation | Not authorized |
| Dependency Installation | Not authorized |
| Primary Output | Approved engineering readiness report |

## 9.2 Objective

Establish a complete understanding of the project, actual development environment, existing workspace and outstanding technical decisions before application implementation begins.

## 9.3 Authorized Activities

- Read project documentation.
- Inspect existing workspace files.
- Inspect available development tools.
- Execute non-destructive environment inspection commands.
- Identify missing prerequisites.
- Identify contradictory specifications.
- Evaluate proposed architecture decisions.
- Prepare a structured audit report.

## 9.4 Prohibited Activities

- Generating application source code.
- Installing application dependencies.
- Initializing the application database.
- Creating production services.
- Modifying unrelated workspace files.
- Beginning Phase 01 implementation.
- Connecting to unauthorized external systems.

## 9.5 Ordered Tasks

### PH00-T001 — Workspace Inventory

Inspect the existing project root.

Identify:

- Available project documents.
- Source research documents.
- Existing source code.
- Existing configuration files.
- Existing dependency files.
- Existing version-control state.
- Unexpected or duplicate files.

Preserve existing user content.

### PH00-T002 — Documentation Audit

Verify that all required project specifications are available and readable.

Record missing, outdated or inconsistent documents.

### PH00-T003 — Research Boundary Review

Confirm:

- Original problem statement context.
- Existing research findings.
- Competitor overlap.
- Synthetic data requirements.
- Outstanding stakeholder validation.
- Restrictions on unsupported business claims.

### PH00-T004 — Environment Inspection

Identify actual:

- Operating system.
- Python version.
- Node.js version.
- npm or approved package manager version.
- Git availability.
- Browser availability.
- Available system memory.
- Available disk space.
- Existing workspace configuration.

Possible read-only inspection commands include:

    python --version
    node --version
    npm --version
    git --version
    git status

Commands must be adapted to the actual environment.

Do not claim a tool is available without checking.

### PH00-T005 — Technology Compatibility Review

Evaluate the proposed frontend, backend, analytical and testing technologies.

Determine compatible versions where sufficient evidence is available.

Record unresolved dependency questions.

### PH00-T006 — Architecture Review

Review:

- Modular monolith architecture.
- Frontend organization.
- Backend organization.
- Persistence abstraction.
- Database migrations.
- API contract synchronization.
- Local execution strategy.
- Analytical workload management.

### PH00-T007 — Data Contract Reconciliation

Resolve or document inconsistencies involving:

- Dataset frequency metadata.
- CSV schema.
- Dataset versioning.
- Duplicate-content handling.
- Canonical fingerprints.
- Numerical limits.
- Data provenance.

### PH00-T008 — API Contract Reconciliation

Review:

- Response envelopes.
- Error contracts.
- Record identifiers.
- Pagination.
- Request idempotency.
- Execution lifecycle.
- API schema synchronization.
- File import metadata.

### PH00-T009 — Analytical Specification Review

Review:

- Historical statistical definitions.
- Forecasting methodologies.
- Evaluation requirements.
- Numerical tolerance policy.
- Generic fictional experiment boundaries.
- Metric definitions.
- Statistical uncertainty.
- Advisory decision outcomes.
- Illustrative financial calculations.

Any unresolved model-specific methodology must be identified as an implementation blocker for its applicable phase.

### PH00-T010 — Quality Target Review

Assess the proposed NFR targets against the available local environment.

Document:

- Reference workloads.
- Performance acceptance conditions.
- Coverage requirements.
- Accessibility requirements.
- Browser verification scope.
- Required regression commands.

Do not silently weaken existing targets.

### PH00-T011 — Dependency and Licensing Review

Prepare the proposed dependency inventory.

Identify:

- Dependency purpose.
- Required version constraints.
- Compatibility considerations.
- Licensing considerations.
- Optional dependencies.
- Potentially unnecessary dependencies.

### PH00-T012 — Risk and Blocker Register

Identify unresolved:

- Environment prerequisites.
- Contract inconsistencies.
- Architecture decisions.
- Analytical methodology questions.
- Data availability limitations.
- Testing constraints.

Classify issues according to their impact on subsequent implementation phases.

### PH00-T013 — Audit Report

Prepare the complete Phase 00 report.

The report must distinguish verified environment facts from proposed decisions.

### PH00-T014 — Progress Initialization

Update progress.json with the actual audit result.

## 9.6 Required Deliverables

- Workspace inventory.
- Documentation completeness report.
- Environment inventory.
- Proposed dependency matrix.
- Architecture decision proposals.
- Cross-specification discrepancy register.
- Risk and blocker register.
- Phase 00 completion report.
- Updated progress.json.

Suggested report location:

    quality/reports/phase-00.md

## 9.7 Mandatory Verification

- Required documents inspected.
- Environment inspection results recorded.
- Existing files preserved.
- Consequential inconsistencies identified.
- Phase 01 prerequisites reviewed.
- No unauthorized application implementation performed.

## 9.8 Exit Criteria

Phase 00 may reach READY_FOR_REVIEW only when:

1. The actual workspace has been inspected.
2. Required documentation is available.
3. Environment prerequisites are identified.
4. Architecture decisions affecting Phase 01 are resolved or submitted for approval.
5. Blocking contradictions affecting Phase 01 are resolved.
6. Future-phase unresolved items are explicitly assigned to their required resolution checkpoints.
7. Proposed implementation scope remains within approved boundaries.
8. The audit report is complete.
9. progress.json reflects actual findings.

Stop after completing the audit and request user approval.

---

# 10. Phase 01 — Project Foundation

## 10.1 Phase Information

| Attribute | Value |
|---|---|
| Phase ID | PH-01 |
| Name | Project Foundation |
| Priority | P0 |
| Prerequisite | Phase 00 APPROVED |
| Primary Outcome | Functional frontend, backend and persistence foundation |

## 10.2 Objective

Establish the complete technical foundation on which all subsequent application modules will be implemented.

## 10.3 Requirement Coverage

Primary groups:

- PR-PLT.
- FR-PLT.
- Applicable FR-SYS.
- NFR-MNT.
- NFR-TST.
- NFR-DEP.
- NFR-SEC.
- NFR-OBS.

Some requirements receive final verification in later phases.

## 10.4 Ordered Tasks

### PH01-T001 — Repository Structure

Establish the approved source-code directory structure.

Preserve the existing project documentation.

### PH01-T002 — Python Environment

Configure the approved Python environment and backend dependency-management approach.

### PH01-T003 — Backend Dependencies

Install only approved foundational backend dependencies.

Record actual installed versions.

### PH01-T004 — Frontend Initialization

Initialize React, TypeScript and Vite using the approved configuration.

### PH01-T005 — Frontend Dependencies

Install approved foundational libraries.

Maintain the appropriate lockfile.

### PH01-T006 — Backend Application

Implement FastAPI application initialization.

Establish:

- Application configuration.
- Versioned API routing.
- Structured error handling.
- Local service configuration.
- Application startup and shutdown handling.

### PH01-T007 — Persistence Infrastructure

Implement:

- SQLite connection configuration.
- Database session management.
- Migration infrastructure.
- Foreign-key enforcement.
- Isolated test database configuration.

Do not implement future-phase domain tables unnecessarily.

### PH01-T008 — Application Health

Implement actual application health and application information endpoints.

Verify relevant dependencies rather than returning permanently hardcoded health values.

### PH01-T009 — Frontend API Client

Implement the centralized typed API client and error normalization.

### PH01-T010 — Application Shell

Implement:

- Shared application layout.
- Design tokens.
- Sidebar structure.
- Header.
- Supported routing.
- Not-found state.

Only functioning navigation destinations may be enabled.

### PH01-T011 — Shared Feedback Components

Implement reusable:

- Loading states.
- Empty states.
- Error states.
- Status indicators.

### PH01-T012 — Backend Testing Infrastructure

Configure:

- Pytest.
- Isolated fixtures.
- API integration testing.
- Coverage measurement.
- Applicable static analysis tools.

### PH01-T013 — Frontend Testing Infrastructure

Configure:

- Component testing.
- Type checking.
- Linting.
- Optimized build verification.
- Browser testing infrastructure.

### PH01-T014 — Configuration and Security

Establish:

- Example environment configuration.
- Local service exposure.
- Restricted cross-origin configuration.
- Appropriate ignore rules.
- Sanitized application errors.
- Privacy-preserving logging.

### PH01-T015 — Foundation Documentation

Update setup instructions according to actual implementation.

### PH01-T016 — Foundation Verification

Execute all applicable mandatory foundation checks.

## 10.5 Expected Deliverables

- Functional frontend application.
- Functional backend application.
- Database initialization infrastructure.
- Versioned API router.
- Actual health endpoint.
- Centralized API client.
- Shared application shell.
- Design tokens.
- Testing infrastructure.
- Dependency specifications.
- Setup documentation.
- Phase 01 report.

## 10.6 Mandatory Verification

Verify:

- Backend startup.
- Frontend startup.
- Health endpoint behaviour.
- Frontend-to-backend communication.
- Database connection.
- Foreign-key enforcement.
- Isolated test environment.
- Backend tests.
- Frontend tests.
- Backend static analysis.
- Frontend linting.
- Type checking.
- Optimized frontend build.

Actual verification commands must be recorded.

## 10.7 Exit Criteria

The foundation phase is complete only when:

1. Required application services start.
2. Frontend and backend communicate.
3. Database infrastructure operates.
4. Application status reflects actual availability.
5. Shared interface components function.
6. Required verification tools are configured.
7. Applicable tests pass.
8. No unresolved critical foundation defects remain.
9. Documentation matches the implementation.
10. The phase report is prepared.

Stop and request approval.

---

# 11. Phase 02 — Data Studio

## 11.1 Phase Information

| Attribute | Value |
|---|---|
| Phase ID | PH-02 |
| Name | Data Studio |
| Priority | P0 |
| Prerequisite | Phase 01 APPROVED |
| Primary Outcome | Reliable aggregate data-processing and persistence layer |

## 11.2 Objective

Implement the complete data foundation required by downstream analytical services.

## 11.3 Requirement Coverage

- PR-DAT-001 through PR-DAT-012.
- FR-DAT-001 through FR-DAT-016.
- Applicable NFR-DAT requirements.
- Applicable NFR-PRV requirements.
- Applicable NFR-REP requirements.
- DATA validation rules.
- DATA-TST verification scenarios.

## 11.4 Prerequisites

Before implementation:

- Reconcile the data schema.
- Confirm frequency metadata.
- Confirm import restrictions.
- Confirm duplicate-content policy.
- Confirm canonicalization rules.
- Confirm dataset versioning.
- Resolve API and database contract discrepancies.

## 11.5 Ordered Tasks

### PH02-T001 — Data Schema Implementation

Implement typed contracts for the approved aggregate observation structure.

### PH02-T002 — Database Models

Implement:

- datasets.
- dataset_versions.
- aggregate_records.
- validation_reports.

Create and verify associated migrations.

### PH02-T003 — CSV Parsing

Implement supported CSV parsing and file-level restrictions.

### PH02-T004 — Structural Validation

Verify required headers, supported fields and consistent record structure.

### PH02-T005 — Record Validation

Implement field-level validation and numerical integrity checks.

### PH02-T006 — Dataset Consistency Validation

Implement chronological ordering, duplicate detection, supported frequency and missing-period policies.

### PH02-T007 — Validation Reporting

Generate structured validation errors and warnings.

### PH02-T008 — Canonicalization

Convert accepted records into deterministic canonical representations.

### PH02-T009 — Dataset Fingerprinting

Implement the approved SHA-256 content-fingerprint procedure.

### PH02-T010 — Provenance

Preserve source classification, schema version, coverage and required metadata.

### PH02-T011 — Synthetic Dataset Generation

Implement reproducible fictional mathematical datasets.

Generated records must pass the same validation pipeline as imported records.

### PH02-T012 — Dataset Repositories

Implement persistent dataset retrieval and accepted-record storage.

### PH02-T013 — Transactional Import

Ensure accepted dataset records persist atomically.

### PH02-T014 — Historical Analytics

Implement approved descriptive statistical calculations.

### PH02-T015 — Data Quality Service

Implement structured quality and suitability information.

### PH02-T016 — Data API

Implement approved Data Studio endpoints.

### PH02-T017 — Data Studio Interface

Implement authorized user-facing data workflows:

- Dataset catalogue.
- Dataset selection.
- CSV import.
- Dataset generation.
- Validation feedback.
- Dataset metadata.
- Aggregate record preview.

Additional presentation refinement may occur in Phase 06.

### PH02-T018 — Data Verification

Execute data-processing, persistence, API and relevant frontend tests.

### PH02-T019 — Performance Measurement

Measure the approved reference aggregate dataset workload.

## 11.6 Expected Deliverables

- Approved aggregate data contracts.
- Dataset database models.
- Dataset migrations.
- CSV parser.
- Validation services.
- Validation report generator.
- Canonicalization service.
- Content-fingerprint service.
- Reproducible synthetic generator.
- Dataset repositories.
- Historical summary services.
- Data Studio API.
- Authorized functional interface.
- Data-related tests.
- Phase 02 report.

## 11.7 Mandatory Verification

Verify:

- Valid CSV acceptance.
- Invalid file rejection.
- Missing required fields.
- Unexpected field rejection.
- Invalid counts and timestamps.
- Missing optional values.
- Duplicate-record handling.
- Frequency consistency.
- Dataset fingerprint stability.
- Synthetic generation reproducibility.
- Data source classification.
- Transaction rollback.
- Historical summary accuracy.
- Dataset version stability.
- Database restart persistence.
- Pagination.
- Reference workload performance.

Execute applicable Phase 01 regression tests.

## 11.8 Exit Criteria

Phase 02 is accepted only when:

1. Accepted datasets conform to approved contracts.
2. Invalid input cannot enter downstream analytics.
3. Synthetic generation is reproducible.
4. Data provenance is preserved.
5. Dataset persistence works.
6. Historical statistics are correct.
7. Data quality information reflects actual validation.
8. Relevant API contracts pass verification.
9. Authorized interface interactions work.
10. Mandatory data and regression tests pass.
11. Performance results are recorded.
12. The phase report is complete.

Stop and request approval.

---

# 12. Phase 03 — Core Simulation Engine

## 12.1 Phase Information

| Attribute | Value |
|---|---|
| Phase ID | PH-03 |
| Name | Core Simulation Engine |
| Priority | P0 |
| Prerequisite | Phase 02 APPROVED |
| Primary Outcome | Verified generic fictional computational engine |

## 12.2 Objective

Implement independently testable computational experimentation services capable of evaluating approved fictional service-process configurations.

The engine must remain separate from actual fuel facilities, physical equipment and sensitive operational information.

## 12.3 Requirement Coverage

- PR-SIM.
- Applicable FR-SIM.
- NFR-ANA.
- NFR-REP.
- NFR-PER.
- Relevant analytical verification cases.

Complete frontend workflow verification occurs in Phase 06.

## 12.4 Prerequisites

Before implementation, approve:

- Generic fictional model contract.
- Supported model assumptions.
- Metric definitions.
- Numerical calculation conventions.
- Reproducibility contract.
- Software workload boundaries.
- Experiment execution strategy.

Unresolved methodological requirements block affected implementation tasks.

## 12.5 Ordered Tasks

### PH03-T001 — Analytical Contract Review

Confirm the approved scope and versioned computational contracts.

### PH03-T002 — Experiment Input Schemas

Implement strict validation for approved fictional configurations.

Reject unsupported physical facility and equipment-related inputs.

### PH03-T003 — Independent Computational Model

Implement the approved generic mathematical service-process model.

Keep computational logic independent of API routes and frontend components.

### PH03-T004 — Reproducibility Services

Implement the approved controlled-randomness and reproducibility metadata procedures.

### PH03-T005 — Metric Registry

Implement the approved metric definitions and measurement units.

### PH03-T006 — Metric Calculations

Implement documented numerical summaries.

Verify them using controlled fictional numerical fixtures.

### PH03-T007 — Repeated Computational Evaluation

Implement bounded repeated evaluation of approved fictional configurations.

Record actual completed evaluation counts.

### PH03-T008 — Numerical Integrity

Detect unsupported numerical values and undefined calculations.

### PH03-T009 — Experiment Persistence Models

Implement authorized tables for:

- Experiments.
- Scenarios.
- Execution attempts.
- Scenario results.
- Metric results.

Introduce forecast-related associations during Phase 04 where necessary.

### PH03-T010 — Experiment Lifecycle

Implement validated experiment creation and execution state management.

### PH03-T011 — Result Persistence

Implement atomic persistence of completed analytical results.

### PH03-T012 — Execution Failure Handling

Preserve accurate failure states and prevent incomplete results from being treated as completed evidence.

### PH03-T013 — Experiment API

Implement authorized experiment creation, execution and result retrieval interfaces.

### PH03-T014 — Computational Benchmarks

Measure approved fictional software workloads.

Do not infer actual fuel retail performance from these measurements.

### PH03-T015 — Analytical Verification

Execute independent numerical, reproducibility and integration tests.

## 12.6 Expected Deliverables

- Approved generic analytical model.
- Experiment configuration contracts.
- Metric registry.
- Metric calculation services.
- Reproducibility services.
- Repeated evaluation support.
- Experiment persistence.
- Execution lifecycle management.
- Experiment API.
- Numerical verification fixtures.
- Performance evidence.
- Phase 03 report.

## 12.7 Mandatory Verification

Verify:

- Approved fictional model execution.
- Invalid configuration rejection.
- Independent metric accuracy.
- Valid zero handling.
- Undefined metric handling.
- Non-finite result rejection.
- Repeated execution count integrity.
- Reproducibility.
- Persistent record compatibility.
- Execution lifecycle correctness.
- Failed execution handling.
- Atomic result persistence.
- Bounded software workload behaviour.

Execute applicable regression checks from previous phases.

## 12.8 Exit Criteria

1. The approved generic model performs actual computation.
2. Analytical results are independently verifiable.
3. Supported results are reproducible.
4. Metric definitions are consistent.
5. Execution status is accurate.
6. Complete results persist successfully.
7. Incomplete results remain distinguishable.
8. Applicable analytical coverage requirements are satisfied.
9. Mandatory tests pass.
10. No unauthorized physical modelling capabilities exist.
11. Performance evidence is recorded.
12. The phase report is complete.

Stop and request approval.

---

# 13. Phase 04 — Demand Intelligence

## 13.1 Phase Information

| Attribute | Value |
|---|---|
| Phase ID | PH-04 |
| Name | Demand Intelligence |
| Priority | P0 |
| Prerequisite | Phase 03 APPROVED |
| Primary Outcome | Functional and evaluated forecasting engine |

## 13.2 Objective

Implement a transparent aggregate demand forecasting engine with chronological evaluation and documented method selection.

## 13.3 Requirement Coverage

- PR-FCT-001 through PR-FCT-009.
- Authorized P1 or P2 forecasting requirements.
- Applicable FR-FCT.
- NFR-ANA.
- NFR-REP.
- Forecast-related API and analytical tests.

## 13.4 Prerequisites

Confirm:

- Approved forecasting methods.
- Minimum historical-data requirements.
- Supported forecast horizons.
- Rolling mean configuration.
- Chronological evaluation strategy.
- Error definitions.
- Method-selection policy.

## 13.5 Ordered Tasks

### PH04-T001 — Time-Series Preparation

Implement validated chronological input preparation.

### PH04-T002 — Forecast Suitability

Implement method-specific analytical suitability checks.

### PH04-T003 — Naive Baseline

Implement the approved last-value forecasting method.

### PH04-T004 — Candidate Forecast

Implement the approved rolling mean method.

### PH04-T005 — Chronological Evaluation

Implement the approved rolling-origin evaluation strategy.

### PH04-T006 — Error Metrics

Implement MAE and approved supporting error metrics.

### PH04-T007 — Method Selection

Implement evidence-based baseline and candidate selection.

### PH04-T008 — Forecast Result Contracts

Prepare structured prediction, evaluation and methodology information.

### PH04-T009 — Forecast Persistence

Implement:

- forecasts.
- forecast_points.
- forecast_evaluations.

Verify required migrations.

### PH04-T010 — Forecast Associations

Introduce approved forecast references into compatible analytical records.

Preserve dataset-version compatibility.

### PH04-T011 — Forecast API

Implement forecast method, creation, retrieval and evaluation interfaces.

### PH04-T012 — Forecast Presentation

Implement authorized historical demand and forecasting presentation components.

Complete final interface integration during Phase 06.

### PH04-T013 — Forecast Verification

Execute independent mathematical, chronological, persistence and API tests.

### PH04-T014 — Forecast Performance

Measure forecasting and evaluation responsiveness using the approved reference workload.

## 13.6 Expected Deliverables

- Time-series preparation service.
- Dataset suitability checks.
- Naive forecasting implementation.
- Rolling mean forecasting implementation.
- Chronological evaluation.
- Forecast-error calculation services.
- Method-selection logic.
- Forecast persistence.
- Forecast API.
- Authorized visualization components.
- Forecast verification evidence.
- Phase 04 report.

## 13.7 Mandatory Verification

Verify:

- Historical ordering.
- Baseline predictions.
- Rolling mean predictions.
- MAE calculations.
- RMSE calculations where implemented.
- Future-data leakage prevention.
- Compatible evaluation periods.
- Baseline selection.
- Candidate selection.
- Equal-error handling.
- Insufficient-history rejection.
- Missing-period handling.
- Forecast persistence.
- Historical context preservation.
- Applicable performance targets.

Execute relevant previous-phase regression checks.

## 13.8 Exit Criteria

1. Forecasts originate from accepted aggregate observations.
2. Baseline forecasting is available.
3. Candidate forecasting is evaluated.
4. Chronological information boundaries are preserved.
5. Error measurements are mathematically correct.
6. Method selection follows documented evidence.
7. Forecast metadata persists.
8. Unsupported inputs are rejected.
9. Forecast estimates remain accurately classified.
10. Mandatory tests pass.
11. Performance evidence is available.
12. The phase report is complete.

Stop and request approval.

---

# 14. Phase 05 — Experiment and Decision Intelligence

## 14.1 Phase Information

| Attribute | Value |
|---|---|
| Phase ID | PH-05 |
| Name | Experiment and Decision Intelligence |
| Priority | P0 |
| Prerequisite | Phase 04 APPROVED |
| Primary Outcome | Verified comparison, uncertainty and advisory decision services |

## 14.2 Objective

Integrate completed fictional analytical results into a transparent comparative evaluation and recommendation workflow.

## 14.3 Requirement Coverage

- PR-CMP-001 through PR-CMP-007.
- PR-DEC-001 through PR-DEC-011.
- Applicable FR-CMP.
- Applicable FR-DEC.
- NFR-ANA.
- NFR-REP.
- Relevant comparison and recommendation API requirements.

## 14.4 Prerequisites

Confirm:

- Approved generic analytical objectives.
- Decision eligibility rules.
- Supported metric interpretations.
- Statistical uncertainty methodology.
- Evidence requirements.
- Recommendation outcome rules.
- Explanation contracts.

The decision methodology must not represent unvalidated actual retail operating requirements.

## 14.5 Ordered Tasks

### PH05-T001 — Completed Result Retrieval

Implement reliable retrieval of compatible analytical results.

### PH05-T002 — Comparison Compatibility

Verify consistent metrics, units and originating experiment references.

### PH05-T003 — Comparative Calculations

Implement documented absolute and relative differences.

### PH05-T004 — Undefined Difference Handling

Handle zero references, missing metrics and incompatible numerical values.

### PH05-T005 — Uncertainty Summarization

Implement the approved statistical summarization methodology.

### PH05-T006 — Comparative Result Contracts

Prepare structured scenario comparison responses.

### PH05-T007 — Decision Configuration Validation

Validate approved objectives and generic analytical eligibility requirements.

### PH05-T008 — Evidence Evaluation

Implement the approved transparent evaluation methodology.

### PH05-T009 — Alternative Preferred Outcome

Implement and independently verify the corresponding supported decision branch.

### PH05-T010 — Baseline Preferred Outcome

Support retaining the baseline when justified.

### PH05-T011 — Inconclusive Outcome

Support insufficient-evidence outcomes without forcing a winner.

### PH05-T012 — No Feasible Scenario Outcome

Support the absence of eligible alternatives or reference configurations.

### PH05-T013 — Structured Explanation Engine

Generate understandable explanations from actual computed evidence.

### PH05-T014 — Recommendation Evidence

Associate each recommendation with its supporting analytical records.

### PH05-T015 — Recommendation Persistence

Implement:

- recommendations.
- recommendation_evidence.

Verify migrations and record compatibility.

### PH05-T016 — Comparison API

Implement completed comparison and assumption retrieval interfaces.

### PH05-T017 — Recommendation API

Implement decision options, recommendation creation, retrieval and evidence interfaces.

### PH05-T018 — Workflow Integration

Verify compatible associations between:

- Dataset.
- Forecast.
- Experiment.
- Completed results.
- Recommendation.

### PH05-T019 — Decision Verification

Execute all required decision branches and analytical verification scenarios.

## 14.6 Expected Deliverables

- Comparison service.
- Metric compatibility validation.
- Comparative calculation services.
- Approved uncertainty service.
- Decision configuration contracts.
- Evidence-based decision engine.
- Four supported advisory outcomes.
- Structured explanation engine.
- Recommendation persistence.
- Comparison API.
- Recommendation API.
- Integration verification.
- Phase 05 report.

## 14.7 Mandatory Verification

Verify:

- Complete result retrieval.
- Incomplete result rejection.
- Metric compatibility.
- Positive comparative differences.
- Negative comparative differences.
- Equal comparative values.
- Zero-reference handling.
- Statistical summary correctness.
- Unsupported uncertainty handling.
- All four decision outcomes.
- Scenario eligibility consistency.
- Explanation integrity.
- Recommendation persistence.
- Cross-record compatibility.
- Historical evidence preservation.

Execute applicable regression tests.

## 14.8 Exit Criteria

1. Scenario comparisons originate from completed calculations.
2. Comparative differences are correct.
3. Relevant uncertainty is supported by actual methodology.
4. Decision outcomes follow approved evaluation rules.
5. All four outcomes are independently testable.
6. Recommendations preserve supporting evidence.
7. No predetermined preferred scenario exists.
8. Recommendations remain advisory.
9. Persistent associations remain valid.
10. Mandatory tests pass.
11. Required regression checks pass.
12. The phase report is complete.

Stop and request approval.

---

# 15. Phase 06 — Frontend Integration

## 15.1 Phase Information

| Attribute | Value |
|---|---|
| Phase ID | PH-06 |
| Name | Frontend Integration |
| Priority | P0 |
| Prerequisite | Phase 05 APPROVED |
| Primary Outcome | Complete functional core user-facing application |

## 15.2 Objective

Integrate all implemented core backend capabilities into a coherent, professional and fully functional application experience.

This phase converts independently verified services into a complete user workflow.

## 15.3 Requirement Coverage

- PR-OVR.
- Applicable user-facing PR-PLT requirements.
- User-facing PR-DAT requirements.
- User-facing PR-FCT requirements.
- User-facing PR-SIM requirements.
- PR-CMP presentation requirements.
- PR-DEC presentation requirements.
- PR-QLT.
- Applicable UI requirements.
- NFR-USA.
- NFR-ACC.
- NFR-RES.

## 15.4 Ordered Tasks

### PH06-T001 — Frontend Architecture Review

Verify consistency of frontend organization, shared components and typed API contracts.

### PH06-T002 — Application Shell Refinement

Complete the approved:

- Sidebar.
- Header.
- Application navigation.
- Responsive layout.
- Shared page structure.

### PH06-T003 — Analytical Context Management

Implement reliable shared dataset, forecast, experiment and recommendation selection.

### PH06-T004 — Overview Integration

Connect workspace summaries and recent analytical activity to actual application records.

### PH06-T005 — Data Studio Completion

Complete dataset import, validation, inspection, selection and provenance presentation.

### PH06-T006 — Demand Intelligence Completion

Integrate:

- Historical observations.
- Forecast configuration.
- Forecast execution.
- Forecast charts.
- Baseline and candidate evaluation.
- Methodology explanations.

### PH06-T007 — Simulation Lab Integration

Connect the supported generic fictional experiment configuration and execution interfaces.

The interface must not represent real fuel equipment or physical facility controls.

### PH06-T008 — Execution Status Integration

Display actual configured, running, completed and failed states.

### PH06-T009 — Scenario Comparison Integration

Connect completed result retrieval, comparative tables, charts, assumptions and uncertainty information.

### PH06-T010 — Decision Intelligence Integration

Connect approved decision configuration, actual advisory outcomes and supporting explanations.

### PH06-T011 — Record Detail Navigation

Support direct access to relevant persisted analytical records through implemented routes.

### PH06-T012 — Application State Handling

Complete loading, empty, unavailable, validation and execution-error states.

### PH06-T013 — Form Verification

Verify supported form validation, submission behaviour and recoverable errors.

### PH06-T014 — Accessibility Verification

Verify:

- Keyboard navigation.
- Visible focus.
- Accessible labels.
- Applicable contrast requirements.
- Meaningful status communication.
- Accessible analytical information.

### PH06-T015 — Responsive Verification

Verify supported screens at:

- 390 pixels.
- 768 pixels.
- 1280 pixels.
- 1440 pixels.

### PH06-T016 — Browser Integration Testing

Execute required browser workflows using actual backend services.

### PH06-T017 — Interface Consistency Review

Review typography, colours, spacing, chart behaviour and application terminology.

### PH06-T018 — Optimized Build Verification

Execute the configured frontend build.

### PH06-T019 — Core Workflow Acceptance

Verify the complete user journey from dataset selection to recommendation review and record persistence.

## 15.5 Expected Deliverables

Six fully integrated core application modules:

1. Overview.
2. Data Studio.
3. Demand Intelligence.
4. Simulation Lab.
5. Scenario Comparison.
6. Decision Intelligence.

Additional deliverables:

- Complete application shell.
- Shared analytical context.
- Reusable interface components.
- Actual API integrations.
- Functional charts and tables.
- Responsive layouts.
- Accessibility evidence.
- Browser test results.
- Optimized frontend build.
- Phase 06 report.

## 15.6 Mandatory Verification

Verify:

- All enabled navigation destinations.
- Actual data retrieval.
- Dataset import.
- Dataset selection.
- Historical charts.
- Forecast generation.
- Forecast evaluation.
- Fictional experiment configuration.
- Actual experiment execution.
- Execution status.
- Scenario comparison.
- All supported decision outcomes.
- Evidence presentation.
- Missing-value handling.
- Application failure states.
- Duplicate-submission safeguards.
- Historical context preservation.
- Required viewport behaviour.
- Applicable accessibility requirements.
- Browser console errors.
- Frontend linting.
- Type checking.
- Component tests.
- End-to-end tests.
- Optimized build.

Core end-to-end verification must not rely exclusively on mocked backend analytical responses.

## 15.7 Exit Criteria

1. All six core modules operate through actual application services.
2. The primary analytical workflow functions.
3. All visible controls perform implemented responsibilities.
4. Charts and tables reflect actual records.
5. Application state remains consistent.
6. Errors and missing prerequisites are communicated.
7. Historical records remain accessible.
8. Required responsive layouts work.
9. Applicable accessibility checks pass.
10. Mandatory browser tests pass.
11. The optimized frontend build succeeds.
12. No unresolved critical user-facing defects remain.
13. Applicable regression checks pass.
14. The phase report is complete.

Stop and request approval.

---

# 16. Phase 07 — Business Intelligence

## 16.1 Phase Information

| Attribute | Value |
|---|---|
| Phase ID | PH-07 |
| Name | Business Intelligence |
| Prerequisite | Phase 06 APPROVED |
| Primary Outcome | Authorized product extensions |

## 16.2 Objective

Extend the verified core application with approved secondary analytical capabilities without compromising existing product correctness.

## 16.3 Scope Authorization

Phase 07 contains separately identifiable extension groups.

| Extension | Priority | Authorization |
|---|---|---|
| RevenueGuard | P1 | Explicit approval required |
| Experiment History interface | P1 | Explicit approval required |
| Result Export | P1 | Explicit approval required |
| Sensitivity Evaluation | P1 | Explicit approval required |
| NetworkFlow Lite | P2 | Separate explicit approval required |
| Application Settings | P2 | Separate explicit approval required |

Only approved extensions may be implemented.

Do not implement all listed extensions automatically.

## 16.4 RevenueGuard Tasks

### PH07-REV-T001 — Financial Contract Review

Confirm supported calculation types, currency conventions and economic assumptions.

### PH07-REV-T002 — Financial Validation

Implement validation of explicitly supplied illustrative economic assumptions.

### PH07-REV-T003 — Financial Calculations

Implement the approved mathematical calculation using actual fictional comparative results.

### PH07-REV-T004 — Financial Precision

Implement approved Decimal arithmetic and currency rounding.

### PH07-REV-T005 — Financial Persistence

Implement financial_calculations and associated migrations.

### PH07-REV-T006 — RevenueGuard API

Implement approved financial options, creation and retrieval endpoints.

### PH07-REV-T007 — RevenueGuard Interface

Implement the economic assumption form, calculation presentation and limitations.

### PH07-REV-T008 — Financial Verification

Verify accurate positive, negative and zero results, missing inputs, financial terminology and historical assumption preservation.

## 16.5 Experiment History Tasks

When authorized:

- Implement the dedicated historical record listing.
- Implement historical experiment details.
- Display execution attempts.
- Retrieve associated recommendations.
- Preserve original configuration and provenance.
- Implement approved filters.
- Verify persistent record retrieval.

## 16.6 Export Tasks

When authorized:

- Implement supported analytical export formats.
- Preserve identifiers, source classifications and units.
- Include relevant assumptions and methodology references.
- Verify exported values against stored records.
- Handle untrusted text safely.

## 16.7 Sensitivity Evaluation Tasks

When authorized:

- Support approved fictional analytical assumption variations.
- Preserve the original experiment.
- Produce separately identifiable computational records.
- Communicate relevant interpretation limitations.
- Verify computational correctness.

## 16.8 NetworkFlow Lite Tasks

When separately authorized:

- Implement anonymous benchmark identities.
- Implement aggregate summary retrieval.
- Verify compatible analytical definitions.
- Calculate approved aggregate comparative summaries.
- Present provenance and limitations.
- Verify optional-module isolation.

Do not implement real facility mapping, geographic tracking, sensitive network analysis or automated operational coordination.

## 16.9 Settings Tasks

When separately authorized:

- Implement supported presentation preferences.
- Validate preference values.
- Persist approved preferences.
- Verify restart behaviour.
- Ensure presentation changes do not modify analytical results.

## 16.10 Expected Deliverables

Deliverables depend on the approved extension scope.

For every authorized extension, provide:

- Application contracts.
- Required persistence.
- Backend services.
- User-facing functionality.
- Automated tests.
- Integration verification.
- Relevant documentation.
- Actual verification evidence.

## 16.11 Mandatory Verification

For each authorized extension:

- Verify supported calculations.
- Verify input validation.
- Verify persistence.
- Verify actual frontend integration.
- Verify source classification.
- Verify failure handling.
- Verify optional-module isolation.
- Execute applicable regression tests.

## 16.12 Exit Criteria

1. Every authorized extension is implemented.
2. Unauthorized extensions remain deferred.
3. Financial outputs remain illustrative.
4. Optional modules do not compromise core workflows.
5. Applicable tests pass.
6. Required regression checks pass.
7. Deferred requirements are documented.
8. Release scope is explicitly identified.
9. The phase report is complete.

If no extensions are authorized, document the deferral decision and obtain explicit approval before Phase 08.

---

# 17. Phase 08 — Final Verification and Release

## 17.1 Phase Information

| Attribute | Value |
|---|---|
| Phase ID | PH-08 |
| Name | Final Verification and Release |
| Priority | Mandatory |
| Prerequisite | Phase 07 APPROVED |
| Primary Outcome | Verified local application release |

## 17.2 Objective

Independently evaluate the complete authorized application against its product, functional, technical and quality requirements.

This phase focuses on verification, defect resolution, documentation accuracy and release acceptance.

It must not introduce unrelated new product functionality.

## 17.3 Ordered Tasks

### PH08-T001 — Release Scope Confirmation

Identify all authorized P0 requirements and approved extensions.

Record deferred requirements.

### PH08-T002 — Requirements Traceability Audit

Verify that every applicable mandatory requirement has:

- Implementation reference.
- Test reference.
- Actual verification evidence.
- Accurate completion status.

### PH08-T003 — Source-Code Review

Review application architecture, module responsibilities, maintainability and significant unresolved technical issues.

### PH08-T004 — Dependency Review

Verify installed dependency specifications, lockfiles and applicable security findings.

### PH08-T005 — Clean Workspace Setup

Verify application setup using an authorized isolated or fresh workspace.

### PH08-T006 — Database Verification

Verify:

- Fresh initialization.
- Migration consistency.
- Foreign-key enforcement.
- Transaction behaviour.
- Historical record integrity.
- Restart persistence.

### PH08-T007 — Data Verification

Execute the complete applicable data-processing verification suite.

### PH08-T008 — Analytical Verification

Execute the complete applicable numerical and analytical verification suite.

### PH08-T009 — Forecasting Verification

Verify chronological evaluation, baseline comparison and forecasting correctness.

### PH08-T010 — Experiment Verification

Verify the approved fictional model, metric calculations and reproducibility.

### PH08-T011 — Decision Verification

Verify comparative evidence, uncertainty and all supported recommendation outcomes.

### PH08-T012 — Business Intelligence Verification

Verify authorized financial and optional aggregate analytical capabilities.

### PH08-T013 — API Verification

Execute the applicable API contract and integration test suite.

### PH08-T014 — Frontend Verification

Execute:

- Linting.
- Type checking.
- Component tests.
- Optimized build.

### PH08-T015 — Browser Verification

Execute the complete authorized end-to-end workflow through actual application services.

### PH08-T016 — Failure Recovery Verification

Verify representative invalid-input, service-unavailability and persistence-failure behaviours.

### PH08-T017 — Performance Verification

Execute the approved software performance benchmarks.

Record actual measured values and applicable limitations.

### PH08-T018 — Accessibility Review

Execute applicable automated accessibility checks and manual keyboard verification.

### PH08-T019 — Responsive Review

Verify core pages at all approved reference viewport widths.

### PH08-T020 — Privacy and Security Review

Verify applicable local application security and privacy requirements.

Testing must remain restricted to the authorized local application.

### PH08-T021 — Defect Resolution

Resolve applicable release-blocking defects.

Rerun affected verification and regression tests.

### PH08-T022 — Documentation Synchronization

Update project documentation to reflect actual implementation.

### PH08-T023 — Release Evidence Preparation

Organize:

- Test reports.
- Coverage reports.
- Performance evidence.
- Browser verification evidence.
- Screenshots.
- Architecture decisions.
- Known limitations.

### PH08-T024 — Final README Review

Verify that setup, startup, configuration, testing and troubleshooting instructions are accurate.

### PH08-T025 — Final Phase Report

Prepare the final release verification report.

### PH08-T026 — Final Approval Request

Present the actual release readiness status to the user.

Do not claim production deployment or official HPCL integration.

## 17.4 Required Deliverables

- Verified application source code.
- Reproducible dependency specifications.
- Database migrations.
- Complete authorized application functionality.
- Automated test suites.
- Test execution evidence.
- Coverage evidence.
- API verification evidence.
- Browser verification evidence.
- Performance measurements.
- Accessibility review evidence.
- Architecture decision records.
- Updated requirement traceability.
- Accurate setup documentation.
- Known limitations register.
- Final phase report.
- Updated progress.json.

## 17.5 Final Verification Conditions

All applicable mandatory requirements must be verified.

Release acceptance requires:

1. All applicable mandatory tests pass.
2. Required coverage targets are satisfied.
3. The complete core workflow operates.
4. Analytical results are independently verified.
5. Reproducibility checks pass.
6. Data integrity checks pass.
7. Database persistence works.
8. API contracts remain compatible.
9. Frontend type checking passes.
10. Frontend linting passes.
11. Backend static analysis passes.
12. The optimized frontend build succeeds.
13. Required browser tests pass.
14. Approved performance requirements are verified.
15. Applicable accessibility requirements are verified.
16. Clean workspace setup succeeds.
17. No unresolved critical defects remain.
18. Applicable release-blocking high-severity defects are resolved.
19. Documentation matches implemented functionality.
20. Known limitations remain visible.
21. Unauthorized capabilities are absent.
22. All mandatory phase approvals are recorded.

## 17.6 Release Status

The final application may be described as a verified local software release only after final approval.

Do not describe the release as:

- Officially deployed by HPCL.
- Production-ready enterprise infrastructure.
- Independently verified nationwide software.
- Proven real-world operational improvement.
- Verified financial benefit.
- Certified enterprise security.

Such claims require separate supporting evidence and approval.

---

# 18. Phase Gate Model

Every phase must satisfy the applicable verification gates.

| Gate ID | Gate | Purpose |
|---|---|---|
| G01 | Requirements Compliance | Authorized scope implemented |
| G02 | Code Quality | Applicable engineering checks pass |
| G03 | Automated Testing | Required automated tests pass |
| G04 | Functional Verification | Expected behaviours operate |
| G05 | Integration Verification | Required module interactions work |
| G06 | Regression Verification | Existing approved functionality remains intact |
| G07 | Documentation and Evidence | Records accurately reflect actual work |
| G08 | Human Approval | User explicitly approves progression |

Detailed gate definitions belong in phase_gate_protocol.md.

Technical gates G01–G07 must pass where applicable before READY_FOR_REVIEW.

G08 is satisfied only through explicit user approval.

---

# 19. Verification Execution Policy

Verification must be performed using actual application code and approved test environments.

Proposed backend verification commands:

    python -m pytest

    python -m pytest --cov=app

    python -m ruff check .

    python -m ruff format --check .

    python -m mypy app

Proposed frontend verification commands:

    npm run lint

    npm run typecheck

    npm run test

    npm run build

    npm run test:e2e

These commands are provisional until configured and verified.

Record actual:

- Working directory.
- Command.
- Execution environment.
- Exit code.
- Test count.
- Passed count.
- Failed count.
- Skipped count.
- Relevant output.
- Evidence location.

Do not report commands that were not executed as successful.

---

# 20. Failure and Blocker Management

When mandatory verification fails:

1. Identify the failed requirement or check.
2. Record the actual failure.
3. Determine whether the problem is reproducible.
4. Investigate the underlying cause.
5. Implement an authorized corrective change.
6. Execute the affected test.
7. Execute relevant regression checks.
8. Update the evidence.
9. Reassess the phase status.

The agent must not:

- Remove failing tests without justification.
- Weaken assertions merely to obtain passing results.
- Replace actual analytical functions with predetermined output.
- Suppress legitimate type errors.
- Ignore database integrity failures.
- Hide unresolved defects.
- Mark unexecuted verification as passed.

If the issue cannot be resolved within the authorized scope, set the phase to BLOCKED and report the blocker.

---

# 21. Corrective Work Policy

Corrective work is permitted within the authorized phase when necessary to satisfy its approved requirements.

If corrective work affects a previously approved phase:

- Identify the affected component.
- Identify the affected requirements.
- Explain the reason for modification.
- Preserve unrelated functionality.
- Rerun relevant previous-phase tests.
- Record the change in the current phase report.

Consequential scope or architecture changes require appropriate approval.

---

# 22. Progress Tracking

The authoritative development progress file is:

    progress.json

The file must preserve:

- Project version.
- Current authorized phase.
- Phase statuses.
- Completed task identifiers.
- Pending task identifiers.
- Verification outcomes.
- Active blockers.
- Deferred requirements.
- Last completed report.
- Last approved phase.
- Next available phase.

Update progress records after meaningful development milestones.

Do not mark a task complete unless its expected implementation responsibility has been fulfilled.

Do not mark a requirement verified without applicable evidence.

---

# 23. Phase Report Management

Every phase must produce a structured report.

Required report locations:

    quality/reports/phase-00.md
    quality/reports/phase-01.md
    quality/reports/phase-02.md
    quality/reports/phase-03.md
    quality/reports/phase-04.md
    quality/reports/phase-05.md
    quality/reports/phase-06.md
    quality/reports/phase-07.md
    quality/reports/phase-08.md

Reports must follow phase_report_template.md.

A report should include:

- Phase identity.
- Authorized scope.
- Implemented tasks.
- Changed files.
- Requirement coverage.
- Architecture decisions.
- Verification results.
- Defects and resolutions.
- Outstanding limitations.
- Gate outcomes.
- Final phase status.
- Approval request.

Do not replace meaningful reports with generic completion messages.

---

# 24. Evidence Directory Structure

Proposed evidence organization:

    quality/
    ├── reports/
    ├── evidence/
    │   ├── phase-00/
    │   ├── phase-01/
    │   ├── phase-02/
    │   ├── phase-03/
    │   ├── phase-04/
    │   ├── phase-05/
    │   ├── phase-06/
    │   ├── phase-07/
    │   └── phase-08/
    └── defects/

Evidence may include:

- Command output.
- Test reports.
- Coverage reports.
- Benchmark results.
- Browser test output.
- Screenshots.
- Relevant diagnostic summaries.
- Verification tables.

Only create directories when corresponding evidence is needed.

Do not fabricate evidence files.

---

# 25. Requirement Traceability Policy

Every authorized mandatory product requirement must map to:

    Product Requirement
        → Functional Requirement
        → Applicable Quality Requirement
        → Implementation Task
        → Implemented Component
        → Verification Case
        → Actual Evidence
        → Approval Status

Maintain this mapping in requirements_traceability.md.

Implementation tasks must not replace requirement identifiers.

Requirement identifiers established in previous specifications must remain stable.

---

# 26. Architecture Decision Management

Maintain consequential technical decisions under:

    docs/decisions/

Each architecture decision must identify:

- Decision ID.
- Date.
- Status.
- Context.
- Considered alternatives.
- Selected approach.
- Rationale.
- Affected requirements.
- Implementation consequences.
- Verification expectations.
- Approval status.

Do not record an unreviewed proposal as a finalized approved decision.

---

# 27. Development Session Recovery

At the beginning of every new Antigravity session:

1. Read AGENTS.md.
2. Read MASTER_CONTEXT.md.
3. Read progress.json.
4. Identify the current phase.
5. Inspect the previous phase report.
6. Inspect actual repository contents.
7. Identify pending tasks.
8. Confirm current authorization.
9. Resume only authorized work.

Do not rely exclusively on conversational memory.

If progress records conflict with repository evidence, investigate and report the discrepancy.

Do not automatically begin the next phase.

---

# 28. Scope Change Management

If a new feature is requested:

1. Identify its business purpose.
2. Review existing requirements.
3. Determine whether it is already in scope.
4. Identify affected architecture.
5. Identify affected data and API contracts.
6. Identify affected verification requirements.
7. Propose appropriate implementation timing.
8. Record the scope change.
9. Obtain authorization.
10. Update relevant specifications.

Do not introduce unapproved features because they appear technically impressive.

The primary product workflow has priority over optional enhancements.

---

# 29. Definition of an Implemented Task

A task may be marked implemented when:

- Required source changes exist.
- The implementation follows approved contracts.
- Expected behaviour is available.
- Necessary dependencies are configured.
- Relevant documentation is updated.

An implemented task is not automatically verified.

Verification requires separate execution evidence.

---

# 30. Definition of a Verified Requirement

A requirement may be marked verified when:

- Its approved functionality is implemented.
- Applicable tests have executed.
- Expected behaviour has been observed.
- Mandatory checks have passed.
- Relevant evidence is recorded.
- Known limitations are accurately disclosed.

Do not mark requirements verified solely from source-code inspection.

---

# 31. Definition of Phase Completion

A phase reaches READY_FOR_REVIEW only when:

1. Authorized tasks are complete.
2. Applicable requirements are implemented.
3. Required verification has executed.
4. Mandatory tests pass.
5. Required regression checks pass.
6. Applicable technical gates pass.
7. Release-blocking defects are resolved.
8. Required documentation is accurate.
9. Actual evidence is available.
10. The phase report is complete.
11. progress.json reflects the actual state.

The phase becomes APPROVED only after explicit user approval.

---

# 32. Definition of Product Completion

HP ForecourtIQ satisfies its authorized development scope when:

- Every mandatory development phase is approved.
- Every applicable P0 requirement is verified.
- Approved extensions are verified.
- The core application is fully integrated.
- Significant analytical results originate from actual computation.
- Historical records preserve their provenance.
- Recommendations remain evidence-based and advisory.
- Required quality targets are verified.
- Complete setup and verification instructions exist.
- Known limitations are documented.

Software completion remains distinct from real-world business validation.

---

# 33. Final Product Handover Checklist

Before final handover, ensure the workspace contains:

## Application

- Frontend source code.
- Backend source code.
- Database migration infrastructure.
- Approved analytical services.
- Supported local application configuration.

## Dependencies

- Backend dependency specification.
- Frontend package configuration.
- Frontend lockfile.
- Relevant environment instructions.

## Quality

- Backend tests.
- Frontend tests.
- API tests.
- Analytical tests.
- End-to-end tests.
- Actual verification evidence.

## Documentation

- Complete product specifications.
- Updated technical specifications.
- Requirements traceability.
- Architecture decision records.
- Phase reports.
- Updated README.md.
- Known limitations.

## Development State

- Accurate progress.json.
- Approved phase history.
- Deferred capability register.
- Final release verification report.

---

# 34. Release Boundaries

The application is intended for authorized local analytical use and controlled software evaluation.

The initial release must not include:

- Unauthorized HPCL system connections.
- Automatic physical operational interventions.
- Real fuel equipment control.
- Physical facility simulation.
- Sensitive infrastructure analysis.
- Customer surveillance.
- Unauthorized confidential data processing.
- Unverified commercial-impact claims.

Additional real-world deployment or enterprise integration requires a separately reviewed and approved project scope.

---

# 35. Final Development Principle

The development agent must prioritize verified functionality over rapid code generation.

Every phase must have a clear scope.

Every implementation task must serve an approved requirement.

Every significant analytical output must originate from actual computation.

Every mandatory verification must be executed.

Every failure must remain visible until resolved.

Every phase must produce meaningful evidence.

Every progression decision must receive human approval.

HP ForecourtIQ must be developed as a coherent, reliable and maintainable analytical software product.

**HP ForecourtIQ — Predict. Simulate. Optimize.**
