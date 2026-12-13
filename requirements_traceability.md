# HP ForecourtIQ — Requirements Traceability Matrix

## Document Information

| Attribute | Value |
|---|---|
| Product | HP ForecourtIQ |
| Full Product Name | Intelligent Retail Operations Digital Twin |
| Document | Requirements Traceability Matrix |
| Abbreviation | RTM |
| Version | 2.0 |
| Development Methodology | Requirements-Driven Phase-Gated Development |
| Development Environment | Google Antigravity |
| Initial Implementation Status | NOT_IMPLEMENTED |
| Initial Verification Status | NOT_EXECUTED |
| Status | Proposed Master Traceability Specification |

---

# 1. Document Purpose

This document establishes the requirements traceability framework for HP ForecourtIQ.

It connects the project's research justification, business objectives, product requirements, functional requirements, non-functional requirements, technical architecture, implementation tasks, verification cases and actual acceptance evidence.

The development agent must maintain this document throughout the complete development lifecycle.

The Requirements Traceability Matrix must provide reliable answers to the following questions:

- Why does a feature exist?
- Which product requirement defines it?
- Which functional requirements establish its behaviour?
- Which quality requirements apply?
- Which technical components implement it?
- Which development phase owns it?
- Which tests verify it?
- Have those tests actually executed?
- What evidence establishes correctness?
- Has the implementation received approval?

The existence of a requirement, source file or test case must not independently establish successful implementation.

---

# 2. Traceability Objectives

## RTM-OBJ-001 — Requirement Completeness

Ensure every applicable mandatory product requirement is represented in the implementation plan.

## RTM-OBJ-002 — Business Alignment

Ensure significant application capabilities have an identifiable product justification.

## RTM-OBJ-003 — Implementation Accountability

Associate requirements with their responsible application components and implementation tasks.

## RTM-OBJ-004 — Verification Accountability

Associate every mandatory requirement with appropriate verification cases.

## RTM-OBJ-005 — Evidence Integrity

Ensure verification status originates from actual execution evidence.

## RTM-OBJ-006 — Scope Protection

Prevent unauthorized scope expansion and silent removal of mandatory requirements.

## RTM-OBJ-007 — Change Management

Identify affected implementation components and tests when requirements change.

## RTM-OBJ-008 — Release Assurance

Establish measurable evidence of mandatory requirement completion.

## RTM-OBJ-009 — Context Preservation

Preserve project knowledge across development sessions.

## RTM-OBJ-010 — Human Approval

Maintain identifiable relationships between technical verification and phase approval.

---

# 3. Master Traceability Architecture

Every applicable product requirement must follow the relevant traceability chain.

    Research Finding or Business Objective
        ↓
    Product Requirement
        ↓
    Functional Requirement
        ↓
    Applicable Non-Functional Requirement
        ↓
    Technical Specification
        ↓
    Implementation Phase
        ↓
    Implementation Task
        ↓
    Application Component
        ↓
    Verification Case
        ↓
    Actual Verification Evidence
        ↓
    Requirement Acceptance
        ↓
    Phase Approval

Not every engineering requirement requires a direct research finding.

Foundational requirements may originate from technical necessity, security principles, maintainability or product reliability.

The origin of each requirement must nevertheless remain identifiable.

---

# 4. Authoritative Specification Register

| Document ID | Document | Traceability Responsibility |
|---|---|---|
| DOC-001 | AGENTS.md | Agent governance |
| DOC-002 | MASTER_CONTEXT.md | Project knowledge |
| DOC-003 | overview.md | Product identity and structure |
| DOC-004 | research_summary.md | Research and business justification |
| DOC-005 | product_requirements.md | Product obligations |
| DOC-006 | functional_requirements.md | Functional behaviour |
| DOC-007 | non_functional_requirements.md | Quality requirements |
| DOC-008 | technical_implementation.md | Technical architecture |
| DOC-009 | database_schema.md | Persistent information |
| DOC-010 | api_contracts.md | Communication contracts |
| DOC-011 | data_specification.md | Input data requirements |
| DOC-012 | analytics_engine.md | Computational methodology |
| DOC-013 | ui_ux.md | Interface requirements |
| DOC-014 | implementation_plan.md | Implementation sequence |
| DOC-015 | testing_strategy.md | Verification methodology |
| DOC-016 | test_cases.md | Verification cases |
| DOC-017 | requirements_traceability.md | Traceability register |
| DOC-018 | phase_gate_protocol.md | Approval conditions |
| DOC-019 | phase_report_template.md | Completion reporting |
| DOC-020 | progress.json | Development state |
| DOC-021 | README.md | Application operation and handover |

Document identifiers are introduced for traceability convenience.

They do not replace existing requirement identifiers.

---

# 5. Requirement Identifier Register

Preserve all identifiers established in existing authoritative specifications.

| Identifier Family | Responsibility |
|---|---|
| R-HPC | HPCL research context |
| R-IND | IndianOil research context |
| R-BPC | BPCL research context |
| R-COM | Commercial solution research |
| R-ACD | Academic research |
| R-DAT | Data availability research |
| R-VAL | Validation limitations |
| R-TEC | Technology research |
| PR | Product requirements |
| FR | Functional requirements |
| NFR | Non-functional requirements |
| TECH | Technical objectives |
| DB | Database requirements |
| API | API contracts |
| DATA | Data requirements |
| DV | Data validation rules |
| AN | Analytical requirements |
| UI | Interface requirements |
| PH | Implementation phases and tasks |
| QA | Quality assurance requirements |
| FA | Functional acceptance scenarios |
| TST | Verification cases |
| PV | Performance verification |
| DEF | Defect records |
| ADR | Architecture decisions |
| G | Phase verification gates |

Existing identifiers must remain stable.

Do not create replacement identifiers merely to simplify implementation.

Where identifiers differ between documents, identify the discrepancy during Phase 00.

---

# 6. Requirement Priority Model

## P0 — Mandatory Core Requirement

Required for completion of the core application.

All applicable P0 requirements must be implemented and verified before final release acceptance.

## P1 — Recommended Extension

Provides additional product functionality.

A P1 requirement becomes mandatory for release acceptance when explicitly included in the authorized release scope.

## P2 — Optional Extension

Provides optional or future functionality.

Implementation requires explicit authorization.

Deferred P2 requirements must not prevent operation of the mandatory core application.

## Priority Protection

The development agent must not independently downgrade a mandatory requirement.

Any priority change requires:

- Requirement identification.
- Change justification.
- Impact assessment.
- Verification impact.
- Explicit approval.
- Documentation updates.

---

# 7. Requirement Implementation Status

Maintain a separate implementation status for each requirement.

## NOT_IMPLEMENTED

No accepted implementation exists.

## IN_PROGRESS

Implementation has started within an authorized phase.

## IMPLEMENTED

The required source changes exist and the expected capability is available.

Formal verification may remain incomplete.

## PARTIALLY_IMPLEMENTED

Some required functionality exists, but the complete requirement has not been satisfied.

## BLOCKED

A prerequisite or unresolved issue prevents implementation.

## DEFERRED

The requirement has been explicitly excluded from the current authorized release scope.

A mandatory P0 requirement cannot be deferred without an approved scope revision.

---

# 8. Requirement Verification Status

Maintain verification status independently from implementation status.

Supported values:

- NOT_EXECUTED
- PASS
- FAIL
- BLOCKED
- NOT_APPLICABLE

An implemented requirement may still have NOT_EXECUTED verification status.

A partially implemented requirement cannot receive complete requirement acceptance.

A test failure must remain visible until the corrective implementation has been verified.

NOT_APPLICABLE requires documented justification.

---

# 9. Requirement Acceptance Status

Supported acceptance classifications:

- PENDING
- READY_FOR_REVIEW
- ACCEPTED
- REJECTED
- DEFERRED

Acceptance requires:

- Approved requirement scope.
- Complete applicable implementation.
- Successful mandatory verification.
- Valid supporting evidence.
- Applicable phase approval.

Technical verification and human approval must remain separately identifiable.

---

# 10. Master Traceability Record Structure

Every detailed requirement record should contain:

| Field | Description |
|---|---|
| requirement_id | Stable requirement identifier |
| title | Requirement description |
| source_document | Authoritative specification |
| origin_refs | Research or business justification |
| priority | P0, P1 or P2 |
| functional_refs | Related functional requirements |
| quality_refs | Applicable non-functional requirements |
| technical_refs | Applicable technical specifications |
| phase_id | Responsible development phase |
| task_refs | Implementation tasks |
| planned_components | Expected application components |
| actual_components | Verified implementation locations |
| test_refs | Applicable verification cases |
| implementation_status | Current implementation status |
| verification_status | Current verification result |
| acceptance_status | Current acceptance result |
| evidence_refs | Actual evidence references |
| defect_refs | Related unresolved or resolved defects |
| decision_refs | Applicable architecture decisions |
| limitations | Known limitations |
| last_updated | Actual update timestamp |

Planned component locations must not be represented as existing source files until those files have been created and inspected.

---

# 11. Research-to-Product Traceability

The research register establishes the product's rationale.

Research identifiers refer to findings recorded in research_summary.md.

| Research Reference | Product Interpretation | Related Product Area |
|---|---|---|
| R-HPC-01 | Existing centralized retail information capabilities | Data Studio and Overview |
| R-HPC-02 | Existing monitoring capability | Comparative analytical differentiation |
| R-HPC-03 | Existing video analytics capability | Scope exclusion and differentiation |
| R-IND-01 | Existing industry queue-analysis capability | Differentiated fictional experimentation |
| R-BPC-01 | Existing industry digital monitoring capability | Decision intelligence positioning |
| R-COM-01 | Existing simulation software category | Transparent computational experimentation |
| R-COM-02 | Existing commercial analytical products | Business opportunity interpretation |
| R-COM-03 | Existing commercial AI analytics capability | Product differentiation |
| R-COM-04 | Existing analytics and monitoring solutions | Product scope discipline |
| R-ACD-01 | Published research concerning service variability | Statistical and comparative analysis |
| R-ACD-02 | Evidence that service conditions vary across contexts | Uncertainty and cautious interpretation |
| R-DAT-01 | Limited authorized representative data | Synthetic data and provenance |
| R-VAL-01 | Outstanding primary validation | Explicit validation limitations |
| R-TEC-01 | Proposed computational technology suitability | Analytical architecture |
| R-TEC-02 | Forecast evaluation methodology | Demand Intelligence |

These mappings establish product rationale.

They do not establish independently verified HPCL adoption, comparative superiority or actual business improvement.

Research findings must not be expanded into unsupported operational claims.

---

# 12. Business Objective Traceability

The following business objectives organize the relationship between product purpose and application capability.

| Objective ID | Objective | Responsible Product Area |
|---|---|---|
| BO-001 | Understand historical aggregate demand | Data Studio |
| BO-002 | Evaluate predictive methods transparently | Demand Intelligence |
| BO-003 | Compare hypothetical service-process outcomes | Simulation Lab |
| BO-004 | Understand calculated analytical differences | Scenario Comparison |
| BO-005 | Produce evidence-based advisory outcomes | Decision Intelligence |
| BO-006 | Interpret illustrative commercial differences | RevenueGuard |
| BO-007 | Preserve analytical history and assumptions | Experiment History |
| BO-008 | Compare compatible anonymous aggregate information | NetworkFlow |
| BO-009 | Provide coherent application interaction | Platform and UI |
| BO-010 | Establish reliable software verification | Cross-cutting quality requirements |

Business objectives remain hypotheses or product intentions until their corresponding real-world effectiveness has been independently validated.

---

# 13. Application Module Registry

Use stable module identifiers to associate requirements with implementation responsibilities.

| Module ID | Module | Priority | Primary Phase |
|---|---|---|---|
| MOD-PLT | Application Platform | P0 | 01 |
| MOD-OVR | Overview | P0 | 06 |
| MOD-DAT | Data Studio | P0 | 02 |
| MOD-FCT | Demand Intelligence | P0 | 04 |
| MOD-SIM | Simulation Lab | P0 | 03 |
| MOD-CMP | Scenario Comparison | P0 | 05 |
| MOD-DEC | Decision Intelligence | P0 | 05 |
| MOD-REV | RevenueGuard | P1 | 07 |
| MOD-NET | NetworkFlow | P2 | 07 |
| MOD-HIS | Experiment History interface | P1 | 07 |
| MOD-SET | Settings | P2 | 07 |
| MOD-QLT | Cross-Cutting Quality | P0 | All applicable phases |

Core analytical persistence remains mandatory independently of whether the dedicated Experiment History interface is authorized.

---

# 14. Product Requirement Family Matrix

The following matrix establishes initial requirement-family relationships.

Individual requirement mappings must be reconciled against the authoritative product and functional specifications during Phase 00.

| Product Family | Functional Family | Module | Primary Phase |
|---|---|---|---|
| PR-PLT | FR-PLT | MOD-PLT | 01 |
| PR-OVR | FR-OVR | MOD-OVR | 06 |
| PR-DAT | FR-DAT | MOD-DAT | 02 |
| PR-FCT | FR-FCT | MOD-FCT | 04 |
| PR-SIM | FR-SIM | MOD-SIM | 03 |
| PR-CMP | FR-CMP | MOD-CMP | 05 |
| PR-DEC | FR-DEC | MOD-DEC | 05 |
| PR-REV | FR-REV | MOD-REV | 07 |
| PR-NET | FR-NET | MOD-NET | 07 |
| PR-HIS | FR-HIS | MOD-HIS | 07 |
| PR-SET | FR-SET | MOD-SET | 07 |
| PR-QLT | Applicable cross-cutting functional requirements | MOD-QLT | All applicable phases |

A requirement-family mapping is not sufficient for final release acceptance.

Every applicable individual mandatory requirement must receive its own detailed traceability record.

---

# 15. Application Platform Traceability

## Responsible Module

MOD-PLT.

## Business Objective

BO-009 and BO-010.

## Product Requirements

PR-PLT family.

## Functional Requirements

FR-PLT family and applicable system requirements.

## Technical Responsibilities

- Application initialization.
- Centralized configuration.
- Frontend routing.
- Backend API infrastructure.
- Database initialization.
- Application health.
- Shared application states.
- Testing infrastructure.

## Primary Implementation Tasks

PH01-T001 through PH01-T016.

## Planned Components

    backend/app/main.py
    backend/app/core/config.py
    backend/app/api/router.py
    backend/app/db/session.py
    frontend/src/app/App.tsx
    frontend/src/app/router.tsx
    frontend/src/api/client.ts
    frontend/src/layouts/AppLayout.tsx

## Applicable Quality Requirements

- NFR-REL.
- NFR-AVL.
- NFR-SEC.
- NFR-MNT.
- NFR-TST.
- NFR-OBS.
- NFR-DEP.

## Verification References

- PLT-TST-001 through PLT-TST-013.
- API-TST-001.
- API-TST-002.
- DB-TST-001.
- DB-TST-004.
- DB-TST-016.
- UI-TST-001 through UI-TST-004.
- PV-001.
- PV-002.

## Acceptance Evidence

Actual startup output, health endpoint verification, database tests, frontend connectivity evidence, static verification and build results.

---

# 16. Overview Module Traceability

## Responsible Module

MOD-OVR.

## Business Objective

BO-009.

## Requirement Families

PR-OVR and FR-OVR.

## Primary Responsibilities

- Workspace record summary.
- Active dataset context.
- Recent analytical activity.
- Workflow navigation.
- Empty-workspace guidance.

## Implementation Tasks

- PH06-T002.
- PH06-T003.
- PH06-T004.
- PH06-T011.
- PH06-T012.

## Planned Components

    frontend/src/pages/OverviewPage.tsx
    frontend/src/components/layout/
    frontend/src/components/analytics/

Relevant workspace summary backend services.

## API References

- API-PLT-002.
- API-PLT-003.

## UI Reference

UI-OVR-001.

## Verification References

- UI-TST-001.
- UI-TST-005.
- UI-TST-006.
- UI-TST-030.
- UI-TST-044.
- E2E-TST-001.
- E2E-TST-004.

## Acceptance Evidence

Workspace counts correspond to persisted records, navigation works and unsupported data remains unavailable.

---

# 17. Data Studio Requirement Matrix

## Responsible Module

MOD-DAT.

## Research References

- R-DAT-01.
- R-VAL-01.
- R-HPC-01.

## Business Objective

BO-001.

The following mappings are initial implementation relationships based on the prepared data specification.

Exact requirement descriptions must be reconciled against product_requirements.md.

| Product Requirement | Responsibility | Implementation Tasks | Verification References |
|---|---|---|---|
| PR-DAT-001 | Dataset selection | PH02-T012, PH02-T017 | UI-TST-006, E2E-TST-004 |
| PR-DAT-002 | Synthetic dataset generation | PH02-T011 | DATA-TST-024, DATA-TST-025 |
| PR-DAT-003 | CSV import | PH02-T003, PH02-T013 | DATA-TST-001, API-TST-005 |
| PR-DAT-004 | Data validation | PH02-T004–T007 | DATA-TST-002–T023 |
| PR-DAT-005 | Data quality and suitability | PH02-T015 | DATA-TST-031, DATA-TST-036 |
| PR-DAT-006 | Dataset metadata and provenance | PH02-T010 | DATA-TST-028, UI-TST-010 |
| PR-DAT-007 | Dataset inspection | PH02-T012, PH02-T017 | DATA-TST-038, UI-TST-009 |
| PR-DAT-008 | Historical summaries | PH02-T014 | DATA-TST-032, AN-TST-001–T006 |
| PR-DAT-009 | Dataset persistence | PH02-T012, PH02-T013 | DATA-TST-035, DATA-TST-037 |
| PR-DAT-010 | Dataset version consistency | PH02-T002, PH02-T008–T010 | DATA-TST-026, DATA-TST-027, DATA-TST-030 |
| PR-DAT-011 | Privacy validation | PH02-T004–T006 | DATA-TST-034, DB-TST-020 |
| PR-DAT-012 | Import failure recovery | PH02-T007, PH02-T013, PH02-T017 | DATA-TST-035, E2E-TST-002 |

## Functional Requirement Family

FR-DAT.

## Data Contract References

- DATA-FLD-001.
- DATA-FLD-002.
- DATA-FLD-003.
- DATA-FLD-004.
- DATA-IMP-001 through DATA-IMP-010.
- DV-001 through DV-030.

## Database References

- datasets.
- dataset_versions.
- aggregate_records.
- validation_reports.

## API References

API-DAT-001 through API-DAT-010.

## UI Reference

UI-DAT-001.

## Planned Components

    backend/app/data_processing/
    backend/app/services/dataset_service.py
    backend/app/repositories/dataset_repository.py
    backend/app/analytics/descriptive/
    frontend/src/features/datasets/
    frontend/src/pages/DataStudioPage.tsx

## Applicable Quality Requirements

- NFR-DAT.
- NFR-PRV.
- NFR-REP.
- NFR-PER-004.
- NFR-PER-005.
- NFR-REL-003.

## Phase Acceptance

Requires verified data processing, valid persistence, calculated summaries, accurate provenance and successful applicable regression testing.

---

# 18. Demand Intelligence Traceability

## Responsible Module

MOD-FCT.

## Research References

- R-TEC-02.
- R-DAT-01.
- R-VAL-01.

## Business Objective

BO-002.

## Product Requirement Family

PR-FCT.

## Functional Requirement Family

FR-FCT.

## Requirement Mapping

| Requirement | Responsibility | Implementation Tasks | Verification References |
|---|---|---|---|
| PR-FCT-002 | Forecast generation | PH04-T001–T004 | AN-TST-007, AN-TST-008, API-TST-011 |
| PR-FCT-003 | Baseline forecasting | PH04-T003 | AN-TST-007, AN-TST-012 |
| PR-FCT-004 | Chronological evaluation | PH04-T005 | AN-TST-009, FCT-EXT-004 |
| PR-FCT-005 | Forecast error measurements | PH04-T006 | AN-TST-010, AN-TST-011 |
| PR-FCT-006 | Method comparison | PH04-T007 | AN-TST-012–T014 |
| PR-FCT-007 | Forecast metadata | PH04-T008 | AN-TST-017 |
| PR-FCT-009 | Forecast persistence | PH04-T009 | DB-TST-009, FCT-EXT-005 |

All remaining PR-FCT requirements must be expanded into individual records during the authoritative requirement inventory.

## Analytical References

- AN-TS-001 through AN-TS-006.
- NAIVE_LAST_VALUE.
- ROLLING_MEAN.
- AN-EVL-001 through AN-EVL-005.
- AN-ERR-001 through AN-ERR-004.

## Database References

- forecasts.
- forecast_points.
- forecast_evaluations.

## API References

API-FCT-001 through API-FCT-006.

## UI Reference

UI-FCT-001.

## Planned Components

    backend/app/analytics/forecasting/
    backend/app/services/forecast_service.py
    frontend/src/features/forecasting/
    frontend/src/pages/DemandIntelligencePage.tsx

## Applicable Quality Requirements

- NFR-ANA-002.
- NFR-ANA-003.
- NFR-ANA-004.
- NFR-ANA-005.
- NFR-REP.
- NFR-PER-006.

## Required Acceptance Evidence

- Independent numerical fixtures.
- Chronological evaluation results.
- Baseline and candidate error measurements.
- Method selection verification.
- Forecast persistence evidence.
- Actual API and frontend integration evidence.

Forecast verification must not be presented as proven predictive accuracy for actual HPCL operations.

---

# 19. Simulation Lab Traceability

## Responsible Module

MOD-SIM.

## Research References

- R-COM-01.
- R-TEC-01.
- R-ACD-01.
- R-VAL-01.

## Business Objective

BO-003.

## Product Requirement Family

PR-SIM.

## Functional Requirement Family

FR-SIM.

## Requirement Mapping

| Requirement | Responsibility | Implementation Tasks | Verification References |
|---|---|---|---|
| PR-SIM-001 | Generic fictional computational model | PH03-T001–T003 | AN-TST-018, SIM-EXT-006 |
| PR-SIM-006 | Repeated computational evaluation | PH03-T007 | AN-TST-021 |
| PR-SIM-007 | Reproducibility | PH03-T004 | AN-TST-020, SIM-EXT-008 |
| PR-SIM-008 | Calculated performance metrics | PH03-T005–T006 | AN-TST-022–T025 |
| PR-SIM-011 | Persistent experiment results | PH03-T009–T012 | DB-TST-010, SIM-EXT-009 |

All remaining PR-SIM requirements must receive individual mappings after reviewing product_requirements.md and functional_requirements.md.

## Database References

- experiments.
- scenarios.
- experiment_runs.
- scenario_results.
- metric_results.

## API References

API-SIM-001 through API-SIM-008.

## UI Reference

UI-SIM-001.

## Planned Components

    backend/app/analytics/simulation/
    backend/app/analytics/metrics/
    backend/app/services/experiment_service.py
    frontend/src/features/experiments/
    frontend/src/pages/SimulationLabPage.tsx

## Applicable Quality Requirements

- NFR-ANA.
- NFR-REP.
- NFR-REL.
- NFR-SCL-003.
- NFR-PER-007.
- NFR-PRV.

## Verification Families

- AN-TST-018 through AN-TST-025.
- SIM-EXT-001 through SIM-EXT-012.
- API-TST-014 through API-TST-019.
- DB-TST-010.
- DB-TST-011.
- UI-TST-015 through UI-TST-017.

## Mandatory Specification Prerequisite

The exact fictional computational model and associated numerical acceptance fixtures must be approved before Phase 03 implementation.

Until that prerequisite is satisfied, affected requirements remain unimplemented or blocked when their phase becomes applicable.

## Scope Boundary

No requirement in this module authorizes actual fuel facility modelling, physical equipment control, sensitive infrastructure analysis or autonomous operational intervention.

---

# 20. Scenario Comparison Traceability

## Responsible Module

MOD-CMP.

## Business Objective

BO-004.

## Product Requirement Family

PR-CMP.

## Functional Requirement Family

FR-CMP.

## Requirement Mapping

| Requirement | Responsibility | Implementation Tasks | Verification References |
|---|---|---|---|
| PR-CMP-003 | Comparative differences | PH05-T003, PH05-T004 | AN-TST-028–T030 |
| PR-CMP-005 | Uncertainty disclosure | PH05-T005, PH05-T006 | UNC-TST-001–T006, UI-TST-020 |

Remaining comparison requirements must be mapped individually during Phase 00.

## Primary Implementation Tasks

PH05-T001 through PH05-T006 and PH05-T016.

Frontend integration:

PH06-T009.

## Analytical Responsibilities

- Completed result retrieval.
- Metric compatibility.
- Absolute difference calculation.
- Relative difference calculation.
- Undefined difference handling.
- Statistical summarization.
- Assumption preservation.

## API References

- API-CMP-001.
- API-CMP-002.
- API-CMP-003 when export is authorized.

## UI Reference

UI-CMP-001.

## Planned Components

    backend/app/analytics/comparisons/
    backend/app/analytics/uncertainty/
    backend/app/services/comparison_service.py
    frontend/src/features/comparisons/
    frontend/src/pages/ScenarioComparisonPage.tsx

## Verification References

- AN-TST-026 through AN-TST-031.
- UNC-TST-001 through UNC-TST-006.
- API-TST-019.
- API-TST-020.
- UI-TST-018.
- UI-TST-019.
- UI-TST-020.

## Acceptance Evidence

Actual comparative calculations must match compatible originating records.

Zero references, unavailable measurements and unsupported statistical intervals must remain accurately classified.

---

# 21. Decision Intelligence Traceability

## Responsible Module

MOD-DEC.

## Research References

- R-HPC-01.
- R-HPC-02.
- R-COM-01.
- R-ACD-02.
- R-VAL-01.

## Business Objective

BO-005.

## Product Requirement Family

PR-DEC.

## Functional Requirement Family

FR-DEC.

## Requirement Mapping

| Requirement | Responsibility | Implementation Tasks | Verification References |
|---|---|---|---|
| PR-DEC-004 | Evidence-based decision evaluation | PH05-T007–T012 | AN-TST-032–T035 |
| PR-DEC-009 | Structured explanation | PH05-T013, PH05-T014 | AN-TST-036, DEC-EXT-009 |
| PR-DEC-010 | Recommendation persistence | PH05-T015 | DB-TST-012, DB-TST-013 |

All remaining PR-DEC requirements must be expanded into detailed individual traceability records.

## Supported Outcome Verification

| Decision Outcome | Implementation Task | Verification |
|---|---|---|
| ALTERNATIVE_PREFERRED | PH05-T009 | AN-TST-032, DEC-EXT-001, UI-TST-021 |
| BASELINE_PREFERRED | PH05-T010 | AN-TST-033, DEC-EXT-002, UI-TST-022 |
| INCONCLUSIVE | PH05-T011 | AN-TST-034, DEC-EXT-003, UI-TST-023 |
| NO_FEASIBLE_SCENARIO | PH05-T012 | AN-TST-035, DEC-EXT-004, UI-TST-024 |

## Database References

- recommendations.
- recommendation_evidence.

## API References

API-DEC-001 through API-DEC-005.

## UI Reference

UI-DEC-001.

## Planned Components

    backend/app/analytics/decisions/
    backend/app/services/recommendation_service.py
    frontend/src/features/recommendations/
    frontend/src/pages/DecisionIntelligencePage.tsx

## Applicable Quality Requirements

- NFR-ANA-007.
- NFR-ANA-008.
- NFR-ANA-009.
- NFR-ANA-012.
- NFR-REP.
- NFR-REL-009.

## Verification References

- AN-TST-032 through AN-TST-036.
- DEC-EXT-001 through DEC-EXT-010.
- API-TST-021 through API-TST-023.
- DB-TST-012.
- DB-TST-013.
- UI-TST-021 through UI-TST-025.
- E2E-TST-007.

## Mandatory Prerequisite

Approve the fictional analytical decision methodology and corresponding test fixtures before implementing the decision engine.

No preferred scenario may be fabricated when evidence is insufficient.

All recommendations remain advisory.

---

# 22. RevenueGuard Traceability

## Responsible Module

MOD-REV.

## Priority

P1.

## Business Objective

BO-006.

## Product Requirement Family

PR-REV.

## Functional Requirement Family

FR-REV.

## Requirement Mapping

| Requirement | Responsibility | Implementation Tasks | Verification References |
|---|---|---|---|
| PR-REV-003 | Illustrative monetary calculation | PH07-REV-T003, PH07-REV-T004 | AN-TST-037–T041 |
| PR-REV-007 | Financial record persistence | PH07-REV-T005 | DB-TST-014, REV-TST-008 |

Remaining RevenueGuard requirements must be mapped individually if the module is authorized.

## Analytical Contract

Illustrative monetary difference derived from an eligible fictional analytical result and an explicitly supplied economic assumption.

## Database Reference

financial_calculations.

## API References

API-REV-001 through API-REV-004.

## UI Reference

UI-REV-001.

## Planned Components

    backend/app/analytics/financial/
    backend/app/services/revenue_service.py
    frontend/src/features/revenueguard/
    frontend/src/pages/RevenueGuardPage.tsx

## Verification References

- REV-TST-001 through REV-TST-009.
- AN-TST-037 through AN-TST-041.
- API-TST-024.
- API-TST-025.
- UI-TST-026 through UI-TST-028.
- E2E-TST-009.

## Acceptance Evidence

Calculated values, actual input assumptions, persistence and correct illustrative classifications.

No RevenueGuard requirement establishes verified revenue recovery, actual savings or realized profit.

---

# 23. NetworkFlow Traceability

## Responsible Module

MOD-NET.

## Priority

P2.

## Business Objective

BO-008.

## Product Requirement Family

PR-NET.

## Functional Requirement Family

FR-NET.

## Known Requirement Mapping

PR-NET-004 maps to approved anonymous aggregate comparative calculations.

## Implementation Phase

Phase 07, only after separate authorization.

## Database References

- benchmark_entities.
- benchmark_summaries.

## API References

API-NET-001 through API-NET-003.

## UI Reference

UI-NET-001.

## Planned Components

    frontend/src/features/networkflow/
    frontend/src/pages/NetworkFlowPage.tsx

Approved anonymous benchmarking backend services.

## Verification References

- NET-TST-001 through NET-TST-005.
- AN-TST-043.
- API-TST-036.
- UI-TST-042.
- E2E-TST-010.

## Scope Boundary

NetworkFlow remains limited to compatible anonymous aggregate summaries.

No real facility mapping, sensitive infrastructure analysis or network intervention functionality is authorized.

The core application must remain operational when this module is deferred.

---

# 24. Experiment History Traceability

## Responsible Module

MOD-HIS.

## Priority

P1 for the dedicated interface.

## Business Objective

BO-007.

## Requirement Families

PR-HIS and FR-HIS.

## Known Requirement Mapping

PR-HIS-003 maps to preservation of historical analytical provenance.

## Implementation Responsibilities

- Historical record listing.
- Original dataset associations.
- Execution attempt retrieval.
- Original analytical configurations.
- Completed result retrieval.
- Supporting recommendation records.

## API Responsibilities

Reuse approved experiment, execution, result and recommendation retrieval endpoints.

## UI Reference

UI-HIS-001.

## Verification References

- HIS-TST-001 through HIS-TST-003.
- DB-TST-015.
- DB-TST-018.
- API-TST-034.
- API-TST-035.
- UI-TST-029.
- UI-TST-030.
- E2E-TST-004.
- E2E-TST-008.

## Important Distinction

The dedicated Experiment History interface is an optional extension.

Preservation of historical records and mandatory analytical provenance remains part of the core persistence requirements.

---

# 25. Settings Traceability

## Responsible Module

MOD-SET.

## Priority

P2.

## Requirement Families

PR-SET and FR-SET.

## Implementation Phase

Phase 07 when explicitly authorized.

## Database Reference

application_preferences.

## UI Reference

UI-SET-001.

## Verification References

- SET-TST-001.
- SET-TST-002.
- SET-TST-003.
- SET-TST-004.

## Acceptance Conditions

- Supported preferences function.
- Unsupported preference keys are rejected.
- Persisted preferences survive normal restart.
- Presentation changes do not modify historical analytical calculations.

Unimplemented settings must not appear as functioning application controls.

---

# 26. Non-Functional Requirement Traceability Matrix

| Requirement Category | Applicable Components | Primary Verification |
|---|---|---|
| NFR-ENV | Complete application environment | AUD-TST, REL-TST |
| NFR-PER | Backend, frontend and analytical services | PV-001–PV-008 |
| NFR-REL | Application services and persistence | DB-TST, E2E-TST |
| NFR-AVL | Application health and dependency handling | PLT-TST-004, PLT-TST-005 |
| NFR-SCL | Bounded workloads and module architecture | SIM-EXT-010, optional-module checks |
| NFR-SEC | Application interfaces and configuration | SEC-TST |
| NFR-PRV | Data processing, persistence and APIs | PRV-TST |
| NFR-DAT | Dataset and analytical record integrity | DATA-TST, DB-TST |
| NFR-ANA | Computational services | AN-TST, UNC-TST, DEC-EXT |
| NFR-REP | Data and analytical reproducibility | DATA-TST-025, AN-TST-020 |
| NFR-USA | Application interaction | UI-TST, E2E-TST |
| NFR-ACC | Accessible presentation and interaction | ACC-TST |
| NFR-RES | Responsive application layout | RES-TST |
| NFR-MNT | Software organization and code quality | Static analysis and architecture review |
| NFR-TST | Testing infrastructure and coverage | PV-009, PV-010, regression reports |
| NFR-CMP | Environment and contract compatibility | AUD-TST, API-TST-033, REL-TST |
| NFR-OBS | Logging, status and diagnostics | PLT-TST, local diagnostic inspection |
| NFR-DEP | Setup, build and portability | REL-TST |
| NFR-DOC | Accurate project documentation | Phase reports and REL-TST-005 |
| NFR-GOV | Authorization and phase progression | G01–G08 |

This category matrix must be expanded into individual NFR mappings before final release acceptance.

---

# 27. Performance Requirement Traceability

| Requirement | Verification | Proposed Acceptance Target |
|---|---|---|
| NFR-PER-001 | PV-001 | Backend startup within 10 seconds |
| NFR-PER-002 | PV-002 | Initial usable interface within 3 seconds |
| NFR-PER-003 | PV-003 | Standard API P95 below 500 ms |
| NFR-PER-004 | PV-004 | Reference CSV import within 5 seconds |
| NFR-PER-005 | PV-005 | Historical analytics within 2 seconds |
| NFR-PER-006 | PV-006 | Lightweight forecasting within 5 seconds |
| NFR-PER-007 | PV-007 | Approved fictional computational workload target |
| NFR-PER-011 | PV-008 | No unexplained sustained memory growth |
| NFR-TST-009 | PV-009 | Backend line coverage at least 80% |
| NFR-TST-009 | PV-010 | Core analytical and decision coverage target at least 90% |

These targets remain proposed until appropriately reviewed.

Actual results must be recorded separately.

No performance requirement may receive PASS status without an executed measurement.

---

# 28. Data Validation Traceability

| Validation Rules | Verification References |
|---|---|
| DV-001–DV-004 | DATA-TST-005, DATA-TST-021, DATA-TST-022 and applicable import tests |
| DV-005–DV-009 | DATA-TST-002–DATA-TST-006 and structural validation cases |
| DV-010–DV-012 | DATA-TST-015 and index-specific parameterized tests |
| DV-013–DV-015 | DATA-TST-013, DATA-TST-014, DATA-TST-017 |
| DV-016–DV-020 | DATA-TST-007–DATA-TST-012, DATA-TST-033 |
| DV-021–DV-025 | DATA-TST-019, DATA-TST-020, DATA-TST-023, DATA-TST-028 |
| DV-026 | DATA-TST-012 |
| DV-027 | DATA-TST-018 |
| DV-028 | DATA-TST-031, AN-TST-015 |
| DV-029 | FIX-STAT-003 and applicable statistical tests |
| DV-030 | Synthetic provenance validation tests |

Every individual validation rule must have at least one meaningful executable assertion.

Where existing test cases do not fully cover a rule, create a documented supplementary test before verification.

Do not assume grouped mappings establish complete individual rule coverage.

---

# 29. Database Entity Traceability

| Persistent Entity | Responsible Module | Implementation Phase | Primary Verification |
|---|---|---|---|
| datasets | MOD-DAT | 02 | DATA-TST-001, DB-TST-008 |
| dataset_versions | MOD-DAT | 02 | DATA-TST-030, DB-TST-007 |
| aggregate_records | MOD-DAT | 02 | DATA-TST-001, DATA-TST-038 |
| validation_reports | MOD-DAT | 02 | DATA-TST-036 |
| experiments | MOD-SIM | 03 | SIM-EXT-001 |
| scenarios | MOD-SIM | 03 | SIM-EXT-002–T004 |
| experiment_runs | MOD-SIM | 03 | SIM-EXT-006, SIM-EXT-007 |
| scenario_results | MOD-SIM | 03 | DB-TST-010, SIM-EXT-009 |
| metric_results | MOD-SIM | 03 | AN-TST-022–T025 |
| forecasts | MOD-FCT | 04 | DB-TST-009 |
| forecast_points | MOD-FCT | 04 | FCT-EXT-001, API-TST-011 |
| forecast_evaluations | MOD-FCT | 04 | API-TST-013, FCT-EXT-004 |
| recommendations | MOD-DEC | 05 | DB-TST-012 |
| recommendation_evidence | MOD-DEC | 05 | DB-TST-013 |
| financial_calculations | MOD-REV | 07 | DB-TST-014 |
| benchmark_entities | MOD-NET | 07 if authorized | NET-TST-001 |
| benchmark_summaries | MOD-NET | 07 if authorized | NET-TST-002–T005 |
| application_preferences | MOD-SET | 07 if authorized | SET-TST-001–T004 |

All applicable persistent entities must additionally satisfy shared database integrity and migration requirements.

---

# 30. API Traceability Matrix

| API Contract Family | Responsible Module | Primary Phase | Verification Family |
|---|---|---|---|
| API-PLT | Platform | 01 and 06 | PLT-TST, API-TST |
| API-DAT | Data Studio | 02 | DATA-TST, API-TST |
| API-SIM | Simulation Lab | 03 | SIM-EXT, API-TST |
| API-FCT | Demand Intelligence | 04 | AN-TST, FCT-EXT, API-TST |
| API-CMP | Scenario Comparison | 05 | AN-TST, API-TST |
| API-DEC | Decision Intelligence | 05 | DEC-EXT, API-TST |
| API-REV | RevenueGuard | 07 | REV-TST, API-TST |
| API-NET | NetworkFlow | 07 if authorized | NET-TST |
| Optional preferences | Settings | 07 if authorized | SET-TST |

Each implemented endpoint must have an individual traceability record containing:

- Endpoint identifier.
- HTTP method.
- Route.
- Associated requirements.
- Request schema.
- Response schema.
- Responsible service.
- Verification cases.
- Actual execution evidence.

---

# 31. Screen-Level Traceability Matrix

| Screen ID | Application Route | Module | Primary Verification |
|---|---|---|---|
| UI-OVR-001 | / | MOD-OVR | UI-TST-005 |
| UI-DAT-001 | /data-studio | MOD-DAT | UI-TST-006–T010 |
| UI-FCT-001 | /demand-intelligence | MOD-FCT | UI-TST-011–T014 |
| UI-SIM-001 | /simulation-lab | MOD-SIM | UI-TST-015–T017 |
| UI-CMP-001 | /scenario-comparison | MOD-CMP | UI-TST-018–T020 |
| UI-DEC-001 | /decision-intelligence | MOD-DEC | UI-TST-021–T025 |
| UI-REV-001 | /revenueguard | MOD-REV | UI-TST-026–T028 |
| UI-NET-001 | /networkflow | MOD-NET | NET-TST, UI-TST-042 |
| UI-HIS-001 | /experiments | MOD-HIS | UI-TST-029, UI-TST-030 |
| UI-SET-001 | /settings | MOD-SET | SET-TST |

Every enabled screen must additionally satisfy applicable navigation, accessibility, responsive design and error-handling verification.

---

# 32. Analytical Metric Traceability

| Analytical Quantity | Methodology Reference | Verification |
|---|---|---|
| Observation count | AN-DES-001 | FIX-STAT-001 |
| Total demand | AN-DES-002 | AN-TST-001 |
| Mean demand | AN-DES-003 | AN-TST-002 |
| Median demand | AN-DES-004 | AN-TST-003 |
| Minimum demand | AN-DES-005 | FIX-STAT-001 |
| Maximum demand | AN-DES-006 | FIX-STAT-001 |
| Sample standard deviation | AN-DES-007 | AN-TST-004 |
| Zero observation count | AN-DES-008 | AN-TST-006 |
| Optional completion coverage | AN-DES-009 | DATA-TST-012, DATA-TST-032 |
| Missing completion count | AN-DES-010 | DATA-TST-012 |
| Naive prediction | NAIVE_LAST_VALUE | AN-TST-007 |
| Rolling mean prediction | ROLLING_MEAN | AN-TST-008 |
| Mean absolute error | AN-ERR-001 | AN-TST-010 |
| Root mean squared error | AN-ERR-002 | AN-TST-011 |
| Abstract median measurement | WAIT_MEDIAN | AN-TST-022 |
| Abstract percentile measurement | WAIT_P90 | AN-TST-023 |
| Comparative absolute difference | Comparison methodology | AN-TST-028 |
| Comparative relative difference | Comparison methodology | AN-TST-029, AN-TST-030 |
| Illustrative monetary difference | RevenueGuard methodology | AN-TST-037–T041 |

Model-dependent metric definitions require approved numerical acceptance fixtures before implementation.

---

# 33. Analytical Provenance Traceability

Significant analytical records must maintain the following logical associations.

    Dataset Version
        ↓
    Forecast Record
        ↓
    Fictional Experiment
        ↓
    Execution Attempt
        ↓
    Scenario Result
        ↓
    Metric Result
        ↓
    Recommendation
        ↓
    Optional Financial Calculation

An experiment may use an independently defined approved fictional input source where supported.

## Verification References

- DATA-TST-028.
- DATA-TST-030.
- AN-TST-017.
- DB-TST-007.
- DB-TST-009.
- DB-TST-010.
- DB-TST-012.
- DB-TST-013.
- AN-TST-042.
- E2E-TST-004.
- E2E-TST-008.

Historical analytical associations must not change when the active dataset changes.

---

# 34. End-to-End Requirement Traceability

| Workflow | Related Requirement Areas | Verification |
|---|---|---|
| Complete analytical journey | PLT, DAT, FCT, SIM, CMP, DEC | E2E-TST-001 |
| Invalid dataset recovery | DAT, REL, USA | E2E-TST-002 |
| Insufficient forecasting history | DAT, FCT, ANA | E2E-TST-003 |
| Context change | DAT, HIS, REP | E2E-TST-004 |
| Backend unavailable | PLT, AVL, REL | E2E-TST-005 |
| Experiment failure recovery | SIM, REL, ANA | E2E-TST-006 |
| Recommendation outcomes | DEC, ANA, USA | E2E-TST-007 |
| Application restart | DAT, HIS, REL | E2E-TST-008 |
| Financial calculation | REV, ANA, DAT | E2E-TST-009 |
| Optional module isolation | PLT, SCL, QLT | E2E-TST-010 |

A successful end-to-end test provides integrated evidence.

It does not replace focused numerical, validation or persistence tests.

---

# 35. Phase-to-Requirement Traceability

| Phase | Primary Requirement Families | Verification Families |
|---|---|---|
| PH-00 | Documentation, governance and environment | AUD-TST |
| PH-01 | PR-PLT, FR-PLT, foundational NFR | PLT-TST, DB-TST, API-TST |
| PH-02 | PR-DAT, FR-DAT, data integrity | DATA-TST, DB-TST, API-TST |
| PH-03 | PR-SIM, FR-SIM, analytical correctness | AN-TST, SIM-EXT, DB-TST |
| PH-04 | PR-FCT, FR-FCT, forecasting integrity | AN-TST, FCT-EXT, API-TST |
| PH-05 | PR-CMP, PR-DEC, evidence integrity | AN-TST, UNC-TST, DEC-EXT |
| PH-06 | Core interface and integration requirements | UI-TST, E2E-TST, ACC-TST, RES-TST |
| PH-07 | Explicitly authorized extension requirements | REV-TST, NET-TST, HIS-TST, EXP-TST, SET-TST |
| PH-08 | All applicable mandatory release requirements | Complete applicable verification suite |

Requirements may span multiple phases.

The primary phase identifies implementation ownership.

Final integrated verification may occur later when dependent modules become available.

Do not classify an integrated requirement as fully verified before its required integration tests have executed.

---

# 36. Detailed Traceability Record Example

The following record demonstrates the expected individual requirement mapping.

It is an initial specification record, not completed verification evidence.

    Requirement ID: PR-FCT-005

    Title:
    Calculate approved forecasting error measurements.

    Source:
    product_requirements.md

    Business Objective:
    BO-002

    Related Research:
    R-TEC-02

    Functional References:
    Applicable FR-FCT forecasting error requirements.
    Exact identifiers to be reconciled during Phase 00.

    Non-Functional References:
    NFR-ANA-002
    NFR-ANA-003
    NFR-ANA-004

    Analytical References:
    AN-ERR-001
    AN-ERR-002, where included in approved scope.

    Implementation Phase:
    PH-04

    Implementation Task:
    PH04-T006

    Planned Component:
    backend/app/analytics/forecasting/evaluation.py

    Actual Component:
    Not yet implemented.

    Verification:
    AN-TST-010
    AN-TST-011, where applicable.

    Implementation Status:
    NOT_IMPLEMENTED

    Verification Status:
    NOT_EXECUTED

    Acceptance Status:
    PENDING

    Evidence:
    None.

    Related Defects:
    None recorded.

    Limitations:
    Mathematical forecasting evaluation does not independently establish
    real-world predictive effectiveness.

Do not replace the initial status values until actual evidence supports a transition.

---

# 37. Traceability Coverage Calculation

The development agent must calculate requirement coverage from the actual authorized requirement inventory.

## Implementation Coverage

    Implementation Coverage =
    Fully implemented applicable requirements
    divided by total applicable authorized requirements
    multiplied by 100

Partially implemented requirements are not counted as fully implemented.

## Verification Coverage

    Verification Coverage =
    Applicable requirements with complete passing verification
    divided by total applicable authorized requirements
    multiplied by 100

A requirement with one passing test and another unresolved mandatory test is not fully verified.

## Acceptance Coverage

    Acceptance Coverage =
    Accepted applicable requirements
    divided by total applicable authorized requirements
    multiplied by 100

## Empty Inventory Behaviour

If the applicable requirement denominator is zero, report the measurement as unavailable or not applicable.

Do not automatically report 100% coverage.

---

# 38. Requirement Coverage Reporting

Report mandatory P0 coverage separately from approved extension coverage.

Recommended summary:

| Measurement | Initial Value |
|---|---|
| Total identified requirements | Pending authoritative inventory |
| Applicable P0 requirements | Pending authoritative inventory |
| Approved P1 requirements | Pending authorization |
| Approved P2 requirements | Pending authorization |
| Fully implemented requirements | 0 confirmed |
| Fully verified requirements | 0 confirmed |
| Accepted requirements | 0 confirmed |
| Implementation coverage | Not established |
| Verification coverage | Not established |
| Acceptance coverage | Not established |

Do not invent total requirement counts before inspecting the authoritative specifications.

Duplicate requirement references must not inflate the denominator.

---

# 39. Orphan Requirement Detection

An orphan requirement is a requirement missing one or more necessary traceability relationships.

Examples include:

- Product requirement without functional coverage.
- Functional requirement without implementation ownership.
- Mandatory requirement without a verification case.
- Implemented requirement without an actual component reference.
- Verified requirement without supporting evidence.
- Requirement with unresolved incompatible contracts.

## Required Behaviour

During each phase:

1. Inspect the applicable requirement inventory.
2. Identify missing mappings.
3. Determine the affected implementation responsibility.
4. Resolve the missing relationship or record the blocker.
5. Update the traceability register.

Unresolved orphan mandatory requirements block final release acceptance.

---

# 40. Orphan Implementation Detection

An orphan implementation is a feature or significant application component without an identifiable approved requirement or technical necessity.

Examples:

- Unapproved application modules.
- Unsupported API endpoints.
- Unnecessary database tables.
- Unapproved external integrations.
- Interface controls without defined behaviour.
- Unsupported analytical calculations.

The development agent must review orphan implementations.

Foundational utilities and infrastructure may map to non-functional or technical requirements rather than direct product features.

Do not remove existing user code automatically.

Propose a documented correction when scope alignment is unclear.

---

# 41. Orphan Test Detection

An orphan test is a verification procedure without an identifiable requirement, defect or approved quality objective.

Tests may originate from:

- Product requirements.
- Functional requirements.
- Non-functional requirements.
- Technical contracts.
- Regression requirements.
- Defect corrections.
- Approved exploratory findings.

Every significant test must have an understandable verification purpose.

Do not delete useful tests merely because their initial requirement mapping is incomplete.

Complete the missing mapping where appropriate.

---

# 42. Requirements Dependency Management

Some requirements cannot be implemented or verified independently.

Important dependency groups include:

## Data Dependency

Forecasting depends on accepted aggregate input and analytical suitability.

## Persistence Dependency

Historical analytical retrieval depends on stable persistent relationships.

## Computational Dependency

Comparative analysis depends on complete compatible fictional experiment results.

## Evidence Dependency

Decision intelligence depends on approved comparative evidence and decision methodology.

## Interface Dependency

Frontend analytical workflows depend on implemented backend contracts.

## Extension Dependency

RevenueGuard depends on eligible completed fictional comparative results and explicit assumptions.

Dependency failures must remain visible as prerequisites or blockers.

Do not bypass missing dependencies using predetermined analytical results.

---

# 43. Requirement Change Management

When a requirement changes:

1. Identify the existing requirement.
2. Record the proposed change.
3. Explain the business or technical justification.
4. Identify affected functional requirements.
5. Identify affected quality requirements.
6. Identify affected data and API contracts.
7. Identify affected analytical methodologies.
8. Identify affected implementation tasks.
9. Identify affected application components.
10. Identify affected verification cases.
11. Determine whether existing evidence remains valid.
12. Obtain appropriate approval.
13. Update affected documentation.
14. Update implementation.
15. Execute required regression checks.

Do not overwrite the original requirement history without retaining the relevant change record.

---

# 44. Requirement Change Record Template

    Change ID:

    Date:

    Requirement ID:

    Previous Requirement:

    Proposed Requirement:

    Reason for Change:

    Business Impact:

    Technical Impact:

    Data Contract Impact:

    API Contract Impact:

    Analytical Impact:

    Verification Impact:

    Affected Phases:

    Approval Status:

    Implementation Status:

    Regression Evidence:

Use a stable identifier such as:

    CR-001

Create change records only for actual proposed or approved changes.

---

# 45. Evidence Reference Policy

Every verified requirement must link to actual evidence.

Acceptable evidence includes:

- Automated test output.
- Structured test reports.
- Independently established numerical comparisons.
- API contract verification results.
- Database integrity tests.
- Browser test reports.
- Actual screenshots.
- Performance benchmark measurements.
- Accessibility review findings.
- Phase completion reports.

Evidence locations must correspond to existing files.

Example planned organization:

    quality/evidence/phase-NN/
    quality/reports/phase-NN.md

Do not create fictional evidence references.

A proposed evidence path is not verification evidence.

---

# 46. Evidence Validity Requirements

Evidence must identify:

- Relevant requirement.
- Verification procedure.
- Actual implementation version.
- Relevant methodology version.
- Test environment.
- Execution date.
- Actual observed result.
- Verification status.
- Relevant limitations.

Evidence becomes potentially stale when affected application logic, contracts or methodology changes.

The development agent must identify which requirements require reverification.

Old passing evidence must not automatically establish correctness of newly modified functionality.

---

# 47. Defect Traceability

Every significant defect must link to:

    Defect ID
        → Affected Requirement
        → Failed Verification
        → Affected Component
        → Corrective Implementation
        → Retest Evidence
        → Regression Evidence
        → Resolution Status

A defect cannot be considered resolved solely because source code has changed.

Relevant verification must establish that the expected behaviour is restored.

---

# 48. Architecture Decision Traceability

Consequential architecture decisions must remain associated with affected requirements.

Example proposed decision groups:

| Decision Area | Related Requirements |
|---|---|
| Modular monolith | NFR-MNT, NFR-SCL |
| SQLite persistence | NFR-DAT, NFR-REL |
| Frontend server-state management | NFR-USA, NFR-MNT |
| Database migrations | NFR-DAT-011 |
| API contract synchronization | NFR-CMP-006 |
| Analytical execution strategy | NFR-PER-007, NFR-REL |
| Canonical data fingerprinting | NFR-REP, NFR-DAT |
| Forecast evaluation methodology | NFR-ANA-003, NFR-ANA-004 |
| Financial precision | NFR-ANA-010 |

Actual ADR identifiers must be assigned when architecture decisions are documented.

Do not represent proposed decisions as already approved.

---

# 49. Phase Gate Traceability

| Gate | Required Traceability Evidence |
|---|---|
| G01 | Authorized requirements and implementation coverage |
| G02 | Actual code quality and static analysis evidence |
| G03 | Executed applicable automated tests |
| G04 | Verified required application behaviour |
| G05 | Verified module integration |
| G06 | Required regression evidence |
| G07 | Accurate documentation and evidence references |
| G08 | Explicit user approval |

G01 through G07 establish technical readiness for review.

G08 establishes approval.

A requirement mapping must not be used as a substitute for actual gate verification.

---

# 50. Phase 00 Traceability Audit

During Phase 00, the development agent must establish the authoritative individual requirement inventory.

## Required Activities

### RTM-AUD-001 — Extract Requirement Identifiers

Inspect:

- product_requirements.md.
- functional_requirements.md.
- non_functional_requirements.md.
- Applicable technical specifications.

Record every existing requirement identifier and its exact authoritative description.

### RTM-AUD-002 — Detect Duplicate Identifiers

Identify conflicting or repeated identifiers.

Do not silently rename them.

### RTM-AUD-003 — Verify Requirement Priority

Confirm the priority of each requirement.

Identify optional capabilities separately.

### RTM-AUD-004 — Reconcile Initial Mappings

Compare the proposed mappings in this document against authoritative requirement definitions.

Correct inconsistent proposed relationships through documented review.

### RTM-AUD-005 — Identify Missing Functional Relationships

Determine whether each applicable product requirement has adequate functional coverage.

### RTM-AUD-006 — Identify Missing Verification Relationships

Identify mandatory requirements without sufficient test cases.

### RTM-AUD-007 — Identify Unresolved Analytical Contracts

Record outstanding fictional model, statistical and decision-methodology prerequisites.

### RTM-AUD-008 — Establish Initial Coverage Denominators

Calculate actual requirement inventory totals without counting duplicate references.

### RTM-AUD-009 — Establish Phase Ownership

Assign applicable requirements to their responsible implementation and verification phases.

### RTM-AUD-010 — Prepare Initial Traceability Report

Record initial coverage, mapping discrepancies, unresolved decisions and prerequisite blockers.

Application implementation remains unauthorized during Phase 00.

---

# 51. Traceability Update During Implementation

During each authorized phase:

1. Identify the requirements owned by the phase.
2. Retrieve their authoritative descriptions.
3. Confirm applicable dependencies.
4. Update implementation status when work begins.
5. Associate actual created or modified source files.
6. Associate implemented tests.
7. Record actual execution results.
8. Associate evidence files.
9. Record unresolved defects.
10. Update requirement verification status.
11. Update acceptance status following approval.

Do not update a requirement to PASS before all applicable mandatory verification conditions have been satisfied.

---

# 52. Traceability Update After Phase Approval

When a phase receives explicit approval:

- Record the approved phase.
- Identify requirements accepted within its scope.
- Preserve requirements awaiting later integration verification.
- Preserve deferred extension decisions.
- Associate the phase approval record.
- Update progress.json.

Phase approval does not automatically accept every requirement mentioned in the phase if its required verification is scheduled for a subsequent phase.

---

# 53. Traceability and Progress Synchronization

requirements_traceability.md maintains requirement-level relationships and evidence.

progress.json maintains project-level execution state.

The following information must remain consistent:

- Current authorized phase.
- Phase statuses.
- Active blockers.
- Completed implementation tasks.
- Deferred requirements.
- Last completed phase report.
- Last approved phase.

If inconsistent information is discovered:

1. Inspect actual repository and evidence.
2. Identify the authoritative current state.
3. Record the discrepancy.
4. Correct the affected records.
5. Do not advance development until consequential inconsistencies are resolved.

---

# 54. Release Traceability Audit

Before final release acceptance, verify:

1. Every applicable P0 requirement is inventoried.
2. Every authorized P1 requirement is inventoried.
3. Every authorized P2 requirement is inventoried.
4. Applicable requirement priorities are accurate.
5. Every mandatory requirement has implementation ownership.
6. Every implemented requirement has actual component references.
7. Every mandatory requirement has sufficient verification cases.
8. Every mandatory verification has executed.
9. Every applicable mandatory verification has passed.
10. Required performance measurements are recorded.
11. Relevant coverage targets are satisfied.
12. Required regression verification has executed.
13. No unresolved critical requirement remains.
14. No unsupported completed-feature claim remains.
15. Deferred capabilities are documented.
16. Evidence references correspond to actual evidence.
17. Current evidence matches the implementation version.
18. Required phase approvals are recorded.

Any unmet mandatory condition blocks final release acceptance.

---

# 55. Initial Requirement Status Policy

At project initialization:

- Product requirements exist as specifications.
- Functional requirements exist as specifications.
- Technical architecture remains proposed.
- Implementation tasks remain unauthorized.
- Application components have not been confirmed.
- Application tests have not executed.
- Application performance has not been measured.
- Application coverage has not been measured.
- Actual business effectiveness remains unverified.

Initial requirement status:

    Implementation: NOT_IMPLEMENTED

    Verification: NOT_EXECUTED

    Acceptance: PENDING

Do not infer completed implementation from the completeness of project documentation.

---

# 56. Outstanding Traceability Decisions

The following matters require reconciliation before affected requirements are implemented:

- Complete individual product requirement inventory.
- Complete individual functional requirement inventory.
- Exact product-to-functional mappings.
- Exact individual NFR verification mappings.
- Duplicate or inconsistent requirement identifiers.
- Outstanding data contract discrepancies.
- Forecast evaluation convention.
- Approved fictional analytical model contract.
- Model-specific numerical acceptance fixtures.
- Statistical uncertainty methodology.
- Generic decision evaluation rules.
- Persistent idempotency design.
- Optional extension authorization.
- Evidence storage conventions.
- Coverage calculation denominators.

The initial matrices in this document are proposed relationships.

They must be validated against the authoritative project documents during Phase 00.

---

# 57. Traceability Completion Criteria

The traceability framework is complete when:

1. Every requirement has a stable identifier.
2. Authoritative requirement descriptions remain preserved.
3. Applicable requirement priorities are documented.
4. Research and business relationships are identifiable.
5. Functional relationships are established.
6. Quality requirements are mapped.
7. Implementation ownership is established.
8. Actual implementation components are recorded.
9. Verification relationships are complete.
10. Actual evidence is linked.
11. Requirement statuses remain accurate.
12. Outstanding defects remain visible.
13. Architecture decisions remain traceable.
14. Approved changes preserve their history.
15. Deferred requirements remain identifiable.
16. Final release coverage is independently reviewable.

The traceability register must remain maintained throughout development rather than being completed once and subsequently ignored.

---

# 58. Final Traceability Principle

Every important application capability must have a documented reason for existence.

Every requirement must have identifiable implementation ownership.

Every mandatory requirement must have sufficient verification.

Every passing verification must have actual evidence.

Every significant change must preserve traceability.

Every accepted phase must have recorded approval.

Every release claim must remain consistent with verified implementation.

The Requirements Traceability Matrix is the central accountability mechanism connecting the intended HP ForecourtIQ product to its actual engineering results.

**HP ForecourtIQ — Predict. Simulate. Optimize.**
