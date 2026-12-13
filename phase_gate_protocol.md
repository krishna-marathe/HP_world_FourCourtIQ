# HP ForecourtIQ — Phase Gate and Development Governance Protocol

## Document Information

| Attribute | Value |
|---|---|
| Product | HP ForecourtIQ |
| Full Product Name | Intelligent Retail Operations Digital Twin |
| Document | Phase Gate and Development Governance Protocol |
| Version | 2.0 |
| Development Environment | Google Antigravity |
| Governance Model | Sequential Phase-Gated Development |
| Total Development Phases | 9 |
| Verification Gates | 8 |
| Approval Authority | Project Owner |
| Automatic Phase Advancement | Prohibited |
| Initial Authorized Phase | None |
| Status | Proposed Governance Specification |

---

# 1. Document Purpose

This document establishes the authoritative development governance, verification, authorization and phase progression protocol for HP ForecourtIQ.

The development agent must follow this protocol throughout the entire project lifecycle.

This document defines:

- Development authority.
- Phase authorization.
- Authorized implementation boundaries.
- Phase lifecycle states.
- Mandatory verification gates.
- Gate acceptance conditions.
- Evidence requirements.
- Failure management.
- Corrective work.
- Change management.
- Human approval.
- Session recovery.
- Progress synchronization.
- Release authorization.
- Mandatory stopping conditions.

No development phase may bypass the applicable requirements established in this protocol.

---

# 2. Governance Objectives

## GOV-OBJ-001 — Controlled Development

Ensure that implementation occurs only within an explicitly authorized development phase.

## GOV-OBJ-002 — Requirements Protection

Prevent unauthorized modification, removal or weakening of approved requirements.

## GOV-OBJ-003 — Verification Integrity

Require actual execution evidence for every mandatory verification result.

## GOV-OBJ-004 — Scope Discipline

Prevent unnecessary implementation and unauthorized product expansion.

## GOV-OBJ-005 — Human Oversight

Preserve project owner authority over development progression and consequential decisions.

## GOV-OBJ-006 — Failure Transparency

Ensure that unresolved defects, failed checks and missing prerequisites remain visible.

## GOV-OBJ-007 — Regression Protection

Protect previously verified application functionality.

## GOV-OBJ-008 — Historical Accountability

Preserve phase reports, architecture decisions and development evidence.

## GOV-OBJ-009 — Context Continuity

Enable controlled development across multiple Antigravity sessions.

## GOV-OBJ-010 — Release Assurance

Prevent unsupported claims of product completion, deployment or real-world effectiveness.

---

# 3. Development Governance Principles

The development agent must follow these principles.

1. Authorization precedes implementation.
2. Approved requirements establish implementation scope.
3. Implementation precedes formal verification.
4. Verification must use actual execution evidence.
5. Failed mandatory verification prevents technical acceptance.
6. Successful technical verification does not replace human approval.
7. Human approval of one phase does not automatically authorize the next.
8. Previously approved functionality must remain protected.
9. Unresolved technical decisions must remain visible.
10. Release claims must correspond to verified application capabilities.

The development agent must prioritize correctness and transparency over rapid progression.

---

# 4. Governance Document Hierarchy

The following documents govern development.

| Document | Authority |
|---|---|
| AGENTS.md | Agent behaviour and restrictions |
| MASTER_CONTEXT.md | Project context and product identity |
| product_requirements.md | Product obligations |
| functional_requirements.md | Required application behaviour |
| non_functional_requirements.md | Required engineering quality |
| technical_implementation.md | Approved software architecture |
| implementation_plan.md | Development phase sequence |
| testing_strategy.md | Verification methodology |
| test_cases.md | Verification conditions |
| requirements_traceability.md | Requirement accountability |
| phase_gate_protocol.md | Authorization and progression |
| phase_report_template.md | Reporting structure |
| progress.json | Current recorded development state |

Other technical specifications remain authoritative within their respective responsibilities.

If consequential contradictions exist between documents, the agent must identify the discrepancy and request an appropriate resolution.

Do not silently select whichever requirement is easiest to implement.

---

# 5. Development Roles and Responsibilities

## 5.1 Project Owner

The project owner is responsible for:

- Approving development scope.
- Authorizing individual phases.
- Reviewing consequential technical proposals.
- Reviewing phase reports.
- Approving or rejecting phase completion.
- Authorizing optional capabilities.
- Approving significant requirement changes.
- Accepting the final local application release.

## 5.2 Development Agent

Google Antigravity acts as the development agent.

Its responsibilities include:

- Recovering project context.
- Inspecting the actual workspace.
- Identifying applicable requirements.
- Planning authorized tasks.
- Implementing approved functionality.
- Executing verification.
- Investigating defects.
- Maintaining documentation.
- Recording actual evidence.
- Preparing phase reports.
- Requesting required approval.

## 5.3 Authority Restrictions

The development agent cannot:

- Approve its own phase.
- Independently expand approved scope.
- Waive mandatory acceptance conditions.
- Invent user authorization.
- Mark unverified functionality as accepted.
- Automatically authorize the next phase.
- Publish or deploy the application without separate approval.

---

# 6. Development Phase Register

| Phase ID | Phase Name | Prerequisite |
|---|---|---|
| PH-00 | Workspace and Requirements Audit | Explicit authorization |
| PH-01 | Project Foundation | PH-00 approved |
| PH-02 | Data Studio | PH-01 approved |
| PH-03 | Core Simulation Engine | PH-02 approved |
| PH-04 | Demand Intelligence | PH-03 approved |
| PH-05 | Experiment and Decision Intelligence | PH-04 approved |
| PH-06 | Frontend Integration | PH-05 approved |
| PH-07 | Business Intelligence | PH-06 approved |
| PH-08 | Final Verification and Release | PH-07 approved |

Every phase requires explicit authorization.

Only one phase may be actively authorized for implementation at a time.

---

# 7. Phase Authorization Protocol

Before starting an implementation phase, verify:

- The requested phase identifier.
- The requested phase name.
- Approval of the required predecessor.
- Applicable implementation prerequisites.
- Outstanding blockers.
- Authorized feature scope.
- Applicable technical decisions.

Authorization must originate from an explicit project owner instruction.

## Example Valid Authorization

    I authorize Phase 02 — Data Studio.

This authorizes Phase 02 only.

It does not authorize Phase 03.

## Combined Approval and Authorization

The project owner may explicitly approve one phase and authorize its successor in a single instruction.

Example:

    Phase 02 is approved.
    I authorize Phase 03 — Core Simulation Engine.

Both decisions must be clearly distinguishable.

## Ambiguous Authorization

An ambiguous instruction must not override the development governance protocol.

The development agent must resolve uncertainty before beginning consequential implementation.

Do not infer broad implementation permission from a documentation review request.

---

# 8. Authorization Record

Every authorized phase must preserve:

| Field | Description |
|---|---|
| phase_id | Authorized phase |
| authorization_status | Current authorization state |
| authorized_scope | Explicitly permitted responsibilities |
| excluded_scope | Responsibilities not authorized |
| prerequisite_status | Required predecessor approval |
| authorization_reference | Reference to actual project owner instruction |
| authorized_at | Actual authorization timestamp where available |
| conditions | Additional approval conditions |

Do not fabricate authorization timestamps or references.

If an exact authorization timestamp is unavailable, preserve the available authorization evidence without inventing precision.

---

# 9. Phase Lifecycle Statuses

Use the following canonical phase statuses.

## NOT_STARTED

The phase has not received authorization.

## AUTHORIZED

The project owner has explicitly permitted execution of the phase.

## IN_PROGRESS

The development agent is implementing authorized phase tasks.

## VERIFYING

The implementation is undergoing required formal verification.

## BLOCKED

A prerequisite, defect or mandatory verification failure prevents progression.

## READY_FOR_REVIEW

All applicable mandatory technical gates have passed, the phase report exists and human approval remains pending.

## APPROVED

The project owner has explicitly accepted the phase.

Do not introduce incompatible phase lifecycle values.

Application execution statuses, test statuses and requirement statuses must remain separate from phase statuses.

---

# 10. Valid Phase State Transitions

The standard successful progression is:

    NOT_STARTED
        → AUTHORIZED
        → IN_PROGRESS
        → VERIFYING
        → READY_FOR_REVIEW
        → APPROVED

Supported corrective transitions include:

    IN_PROGRESS → BLOCKED

    VERIFYING → BLOCKED

    VERIFYING → IN_PROGRESS

    BLOCKED → IN_PROGRESS

    BLOCKED → VERIFYING

    READY_FOR_REVIEW → IN_PROGRESS

    READY_FOR_REVIEW → BLOCKED

Corrective transitions must preserve the original authorization boundary.

A phase may return from READY_FOR_REVIEW when review identifies required corrections.

A phase must not transition directly from NOT_STARTED to APPROVED.

A phase must not transition from BLOCKED to APPROVED without satisfying the applicable mandatory technical gates.

---

# 11. Previously Approved Phase Protection

An approved phase establishes acceptance of its reviewed implementation and evidence.

Subsequent implementation changes may affect previously accepted functionality.

When that occurs:

- Preserve the original approval record.
- Identify affected requirements.
- Identify potentially stale evidence.
- Execute applicable regression verification.
- Record corrective changes.
- Obtain appropriate approval for consequential changes.

Do not silently rewrite historical phase approval records.

Do not treat previous approval as proof that modified functionality remains correct.

If a significant issue invalidates earlier acceptance, formally record the affected acceptance status and request a resolution.

---

# 12. Mandatory Development Gates

Every phase must satisfy its applicable verification gates.

| Gate ID | Gate Name |
|---|---|
| G01 | Requirements Compliance |
| G02 | Code Quality |
| G03 | Automated Testing |
| G04 | Functional Verification |
| G05 | Integration Verification |
| G06 | Regression Verification |
| G07 | Documentation and Evidence |
| G08 | Human Approval |

G01 through G07 are technical readiness gates.

G08 is the final human approval gate.

The development agent may evaluate technical gates using actual evidence.

Only the project owner may satisfy G08.

---

# 13. Gate Status Model

Supported gate statuses:

- NOT_EVALUATED
- PASS
- FAIL
- BLOCKED
- NOT_APPLICABLE
- PENDING_APPROVAL

## NOT_EVALUATED

The gate has not yet undergone assessment.

## PASS

All applicable acceptance conditions have been satisfied using actual evidence.

## FAIL

One or more required acceptance conditions have not been satisfied.

## BLOCKED

A missing prerequisite prevents gate evaluation or acceptance.

## NOT_APPLICABLE

The gate or a particular gate condition does not apply to the authorized phase.

Documented justification is required.

## PENDING_APPROVAL

Applicable to G08 when the phase is awaiting project owner approval.

Mandatory verification must not be classified as NOT_APPLICABLE simply because it is difficult to execute.

---

# 14. Standard Gate Evaluation Record

Every evaluated gate must preserve:

    Gate ID:

    Gate Name:

    Phase:

    Applicable Requirements:

    Acceptance Conditions:

    Verification Procedures:

    Actual Results:

    Evidence References:

    Related Defects:

    Unresolved Blockers:

    Applicability Justification:

    Gate Status:

    Evaluation Timestamp:

A passing gate requires sufficient actual evidence.

An unsupported completion statement is not acceptable evidence.

---

# 15. G01 — Requirements Compliance Gate

## Purpose

Verify that the implementation satisfies the authorized phase requirements.

## Mandatory Checks

### G01-C001 — Authorization

Confirm the phase was explicitly authorized.

### G01-C002 — Scope Alignment

Confirm completed work remains within authorized scope.

### G01-C003 — Requirement Identification

Confirm all applicable phase requirements have been identified.

### G01-C004 — Functional Coverage

Confirm required behaviours are implemented for the phase's authorized scope.

### G01-C005 — Technical Compliance

Confirm implementation follows approved technical contracts.

### G01-C006 — Requirement Traceability

Confirm applicable requirements map to implementation tasks and verification cases.

### G01-C007 — Deferred Work

Confirm later-phase functionality remains correctly identified.

### G01-C008 — Scope Exclusions

Confirm prohibited or unauthorized capabilities have not been introduced.

## Required Evidence

- Requirements traceability records.
- Authorized task inventory.
- Changed-file inventory.
- Actual implementation references.
- Documented scope decisions.

## Failure Conditions

G01 fails when:

- Mandatory requirements are omitted.
- Unauthorized functionality is introduced.
- Approved requirements are silently weakened.
- Significant contract contradictions remain unresolved.
- Requirement completion is unsupported by actual implementation.

## Pass Condition

All applicable phase requirements are implemented to their authorized phase-level acceptance conditions.

---

# 16. G02 — Code Quality Gate

## Purpose

Verify that implemented source code satisfies applicable engineering quality requirements.

## Mandatory Checks

### G02-C001 — Architecture Compliance

Verify module responsibilities and approved architectural boundaries.

### G02-C002 — Backend Static Analysis

Execute configured Python static verification.

### G02-C003 — Backend Formatting

Execute applicable formatting verification.

### G02-C004 — Backend Type Verification

Execute the approved type-checking procedure.

### G02-C005 — Frontend Linting

Execute the configured frontend linting procedure.

### G02-C006 — Frontend Type Checking

Execute the approved TypeScript verification command.

### G02-C007 — Dependency Integrity

Review applicable dependency specifications and lockfiles.

### G02-C008 — Build Verification

Execute applicable build checks.

### G02-C009 — Maintainability

Review meaningful module organization, duplication and avoidable complexity.

### G02-C010 — Sensitive Configuration Protection

Verify that credentials and prohibited sensitive information are not embedded in application source code.

## Proposed Verification Commands

Backend:

    python -m ruff check .

    python -m ruff format --check .

    python -m mypy app

Frontend:

    npm run lint

    npm run typecheck

    npm run build

Exact commands must correspond to actual configured project tooling.

## Required Evidence

- Actual command output.
- Exit statuses.
- Relevant architecture review findings.
- Dependency review results.
- Build verification results.

## Failure Conditions

G02 fails when applicable mandatory checks fail or unresolved code-quality issues violate approved requirements.

## Pass Condition

All applicable required code-quality checks succeed.

---

# 17. G03 — Automated Testing Gate

## Purpose

Verify that applicable mandatory automated tests execute successfully.

## Mandatory Checks

### G03-C001 — Test Availability

Confirm applicable mandatory test cases have executable implementations.

### G03-C002 — Backend Unit Tests

Execute relevant backend unit tests.

### G03-C003 — Analytical Tests

Execute applicable independent numerical verification.

### G03-C004 — Persistence Tests

Execute applicable database integrity and transaction tests.

### G03-C005 — API Tests

Execute applicable API contract tests.

### G03-C006 — Frontend Component Tests

Execute applicable frontend verification.

### G03-C007 — Browser Tests

Execute required browser tests when applicable.

### G03-C008 — Coverage

Measure and verify applicable approved coverage targets.

### G03-C009 — Test Integrity

Confirm that meaningful assertions have not been removed or weakened to conceal defects.

### G03-C010 — Skipped Test Review

Identify skipped, blocked, expected-failure and unexecuted tests.

## Required Evidence

- Test execution commands.
- Actual exit statuses.
- Passed and failed counts.
- Skipped and blocked counts.
- Coverage results where applicable.
- Test report references.
- Related defect records.

## Failure Conditions

G03 fails when:

- An applicable mandatory test fails.
- Required tests remain unexecuted.
- Mandatory coverage targets are not satisfied.
- Tests depend on fabricated normal application outputs.
- Mandatory test failures are hidden.

## Pass Condition

Every applicable mandatory automated verification has executed and passed.

Optional deferred tests must remain separately classified.

---

# 18. G04 — Functional Verification Gate

## Purpose

Verify that implemented application capabilities perform their required responsibilities.

## Mandatory Checks

### G04-C001 — Expected Behaviour

Verify applicable functional acceptance scenarios.

### G04-C002 — Valid Input Behaviour

Confirm supported inputs produce expected application outcomes.

### G04-C003 — Invalid Input Behaviour

Confirm unsupported inputs are handled correctly.

### G04-C004 — Numerical Correctness

Verify significant applicable analytical calculations independently.

### G04-C005 — State Accuracy

Confirm application states reflect actual behaviour.

### G04-C006 — Persistence Behaviour

Confirm required records are correctly preserved and retrieved.

### G04-C007 — User Interaction

Verify implemented user-facing actions where applicable.

### G04-C008 — Failure Recovery

Verify representative error and recovery conditions.

### G04-C009 — Unsupported Result Prevention

Confirm unavailable analytical information does not become fabricated numerical output.

### G04-C010 — Interpretation Boundaries

Confirm analytical and financial results preserve their required classifications.

## Required Evidence

- Functional acceptance test results.
- Actual observed application behaviour.
- Numerical verification results.
- Persistent record verification.
- Relevant interface verification.
- Supporting evidence files.

## Pass Condition

All applicable functional acceptance conditions are satisfied.

---

# 19. G05 — Integration Verification Gate

## Purpose

Verify interactions between implemented application components.

## Mandatory Checks

### G05-C001 — Service Integration

Verify applicable application service interactions.

### G05-C002 — Persistence Integration

Verify application services communicate correctly with the persistence layer.

### G05-C003 — API Integration

Verify implemented API contracts operate with actual backend services.

### G05-C004 — Frontend Integration

Verify implemented frontend interfaces use actual supported backend functionality.

### G05-C005 — Analytical Record Compatibility

Verify related analytical records remain compatible.

### G05-C006 — Error Propagation

Verify errors propagate accurately across relevant components.

### G05-C007 — Context Preservation

Verify dataset and analytical associations remain consistent.

### G05-C008 — Integrated Workflow

Execute the required integrated workflow appropriate to the phase.

### G05-C009 — Optional Module Isolation

Verify applicable optional extensions do not compromise mandatory functionality.

## Required Evidence

- Integration test results.
- API verification output.
- Database interaction verification.
- Browser workflow evidence where applicable.
- Actual analytical record associations.

## Failure Conditions

G05 fails when mandatory interactions do not operate correctly or integration evidence is insufficient.

## Pass Condition

All currently applicable mandatory integration paths execute correctly.

Future-phase integration requirements must remain explicitly pending until their scheduled implementation.

---

# 20. G06 — Regression Verification Gate

## Purpose

Ensure new development does not compromise previously verified functionality.

## Mandatory Checks

### G06-C001 — Change Impact Assessment

Identify components affected by current changes.

### G06-C002 — Focused Regression

Execute tests associated with modified components.

### G06-C003 — Dependency Regression

Execute applicable tests for dependent application services.

### G06-C004 — Persistence Regression

Verify historical record integrity when persistence structures change.

### G06-C005 — API Regression

Verify previously supported interfaces remain compatible.

### G06-C006 — Analytical Regression

Verify previously implemented calculation definitions remain correct.

### G06-C007 — Interface Regression

Verify previously implemented user interactions where applicable.

### G06-C008 — Phase Regression

Execute applicable mandatory verification inherited from approved predecessor phases.

## Required Evidence

- Regression test selection.
- Executed commands.
- Actual test results.
- Related defect records.
- Evidence of corrected regressions where applicable.

## Failure Conditions

G06 fails when new changes break previously mandatory functionality.

## Pass Condition

Required regression verification succeeds.

If no previously implemented application functionality exists, document the gate's limited applicability.

---

# 21. G07 — Documentation and Evidence Gate

## Purpose

Ensure that project documentation, verification evidence and development records accurately represent actual work.

## Mandatory Checks

### G07-C001 — Phase Report

Create the required structured phase report.

### G07-C002 — Task Inventory

Record completed, pending and blocked tasks accurately.

### G07-C003 — Changed Files

Identify actual created and modified files.

### G07-C004 — Verification Evidence

Preserve actual verification outputs.

### G07-C005 — Requirement Traceability

Update applicable requirement relationships and statuses.

### G07-C006 — Architecture Decisions

Record consequential technical decisions.

### G07-C007 — Defect Register

Record applicable failures, corrections and unresolved defects.

### G07-C008 — Progress Synchronization

Update progress.json consistently.

### G07-C009 — Known Limitations

Record applicable technical, analytical and validation limitations.

### G07-C010 — Documentation Accuracy

Ensure application instructions and technical contracts match actual implementation.

## Required Evidence

- Phase report.
- Updated progress.json.
- Updated requirement mappings.
- Actual verification outputs.
- Architecture decision records where applicable.
- Defect records where applicable.
- Updated technical documentation.

## Failure Conditions

G07 fails when:

- Mandatory phase documentation is missing.
- Evidence references are fabricated.
- Progress records conflict with actual implementation.
- Failed checks are omitted.
- Completion claims exceed actual verification.

## Pass Condition

All applicable documentation and evidence requirements are satisfied.

---

# 22. G08 — Human Approval Gate

## Purpose

Preserve project owner authority over phase acceptance.

## Prerequisites

- All applicable technical gates G01 through G07 satisfy their acceptance conditions.
- The phase report is available.
- Outstanding non-blocking limitations are disclosed.
- The actual phase status is READY_FOR_REVIEW.

## Approval Procedure

The development agent must present:

1. Phase identity.
2. Authorized scope.
3. Implemented functionality.
4. Actual verification results.
5. Technical gate outcomes.
6. Outstanding limitations.
7. Relevant report location.
8. Approval request.

The agent must then stop implementation work.

## Valid Approval Example

    I approve Phase 04 — Demand Intelligence.

## Valid Rejection Example

    Phase 04 is not approved.
    Correct the identified forecasting evaluation issue.

## Partial Review Feedback

Review comments do not automatically establish approval.

## Pass Condition

G08 passes only after explicit project owner acceptance of the identified phase.

The development agent must record the actual approval reference.

## Important Restriction

Approval of the current phase does not automatically authorize implementation of the next phase.

---

# 23. Gate Acceptance Decision Logic

Technical readiness may be established only when:

- G01 is PASS or validly NOT_APPLICABLE.
- G02 is PASS or validly NOT_APPLICABLE.
- G03 is PASS or validly NOT_APPLICABLE.
- G04 is PASS or validly NOT_APPLICABLE.
- G05 is PASS or validly NOT_APPLICABLE.
- G06 is PASS or validly NOT_APPLICABLE.
- G07 is PASS.

Every NOT_APPLICABLE classification requires documented justification.

G08 must remain PENDING_APPROVAL until the project owner approves the phase.

## Blocking Conditions

The phase cannot reach READY_FOR_REVIEW if:

- An applicable mandatory gate is FAIL.
- An applicable mandatory gate is BLOCKED.
- Required verification remains NOT_EVALUATED.
- Mandatory evidence is missing.
- A release-blocking defect remains unresolved.
- Significant authorization or scope contradictions remain unresolved.

Do not average gate outcomes into an artificial overall passing score.

One unresolved mandatory failure is sufficient to prevent technical acceptance.

---

# 24. Phase 00 Gate Applicability

Phase 00 is a documentation and environment audit.

Application implementation and dependency installation remain unauthorized.

| Gate | Phase 00 Responsibility |
|---|---|
| G01 | Verify authorized audit scope |
| G02 | Review existing workspace quality where applicable |
| G03 | Application automated tests generally not applicable to the audit |
| G04 | Verify completion of required audit activities |
| G05 | Verify specification compatibility and prerequisites |
| G06 | Verify existing workspace preservation |
| G07 | Prepare actual audit report and evidence |
| G08 | Obtain explicit audit approval |

Phase 00 must not claim passing application tests for code that has not been implemented.

Unimplemented future-phase application tests remain NOT_EXECUTED.

---

# 25. Phase 01 Gate Applicability

Primary verification responsibilities:

- Actual application initialization.
- Backend and frontend startup.
- Database infrastructure.
- Health endpoint.
- API connectivity.
- Shared application shell.
- Configuration.
- Static verification.
- Testing infrastructure.
- Build verification.

Applicable tests must execute before technical acceptance.

Later analytical features remain outside Phase 01 implementation scope.

---

# 26. Phase 02 Gate Applicability

Primary verification responsibilities:

- Accepted data schema.
- CSV parsing.
- Data validation.
- Synthetic generation.
- Provenance.
- Dataset fingerprinting.
- Historical statistics.
- Persistence.
- Data API contracts.
- Authorized Data Studio interactions.
- Reference workload performance.

Execute applicable Phase 01 regression checks.

Incomplete or invalid datasets must not become accepted analytical inputs.

---

# 27. Phase 03 Gate Applicability

Primary verification responsibilities:

- Approved generic fictional model contract.
- Analytical configuration validation.
- Independent computational correctness.
- Metric definitions.
- Repeated evaluation.
- Reproducibility.
- Result completeness.
- Execution lifecycle.
- Persistence.
- Software workload verification.

Unresolved fictional model definitions or numerical acceptance conditions block affected implementation.

No physical fuel facility modelling or equipment-control capabilities are authorized.

---

# 28. Phase 04 Gate Applicability

Primary verification responsibilities:

- Time-series preparation.
- Baseline forecasting.
- Candidate forecasting.
- Chronological evaluation.
- Forecast error calculations.
- Method selection.
- Historical context.
- Forecast persistence.
- API integration.
- Applicable forecasting performance.

Future information leakage is a mandatory analytical defect and must prevent affected verification acceptance.

---

# 29. Phase 05 Gate Applicability

Primary verification responsibilities:

- Completed result compatibility.
- Comparative calculations.
- Statistical uncertainty.
- Decision methodology.
- All four advisory outcomes.
- Structured explanations.
- Supporting analytical evidence.
- Recommendation persistence.
- API integration.

The decision methodology must be approved before its implementation.

A recommendation must not be accepted merely because it identifies a preferred alternative.

---

# 30. Phase 06 Gate Applicability

Primary verification responsibilities:

- Complete frontend integration.
- Six mandatory core modules.
- Actual analytical data retrieval.
- Complete user workflow.
- User-facing application states.
- Browser acceptance testing.
- Accessibility verification.
- Responsive layouts.
- Actual interface interactions.
- Optimized frontend build.

Mandatory end-to-end acceptance must use actual backend services.

Mocked frontend responses alone cannot satisfy integrated product acceptance.

---

# 31. Phase 07 Gate Applicability

Phase 07 applies only to explicitly authorized extensions.

Each extension requires an identifiable scope authorization.

Verify applicable:

- RevenueGuard.
- Experiment History interface.
- Result exports.
- Sensitivity evaluation.
- NetworkFlow.
- Settings.

Unauthorized extensions must remain deferred.

If no extensions are authorized, prepare an explicit scope-deferral report and obtain approval.

Do not report deferred extensions as implemented or verified.

---

# 32. Phase 08 Gate Applicability

Final release verification requires all applicable mandatory gates.

Primary responsibilities:

- Complete requirement traceability.
- Full applicable automated verification.
- Full applicable analytical verification.
- Database integrity.
- Clean workspace setup.
- Complete browser workflow.
- Accessibility and responsive verification.
- Approved performance targets.
- Local privacy and security verification.
- Regression testing.
- Accurate application documentation.
- Release evidence.
- Final project owner acceptance.

Final release verification must evaluate the current implementation.

Previously passing evidence does not replace required final regression execution.

---

# 33. Phase Execution Sequence

Every authorized phase follows this sequence.

## Stage 01 — Context Recovery

Read the authoritative project documents.

Inspect actual repository state.

Identify the current phase and applicable requirements.

## Stage 02 — Authorization Validation

Confirm explicit authorization and prerequisite approval.

## Stage 03 — Task Preparation

Establish the ordered tasks for the authorized phase.

## Stage 04 — Implementation

Implement only authorized application functionality.

## Stage 05 — Incremental Verification

Execute focused tests during implementation.

## Stage 06 — Formal Verification

Evaluate all applicable mandatory technical gates.

## Stage 07 — Corrective Work

Resolve applicable failures and execute retesting.

## Stage 08 — Evidence Preparation

Collect actual verification results.

## Stage 09 — Reporting

Prepare the required phase report.

Update traceability and progress records.

## Stage 10 — Technical Readiness

Set READY_FOR_REVIEW only when all applicable conditions are satisfied.

## Stage 11 — Mandatory Stop

Present the phase report and request approval.

## Stage 12 — Human Review

Record actual acceptance or corrective feedback.

## Stage 13 — Next Authorization

Begin another phase only after separate explicit authorization.

---

# 34. Mandatory Stopping Conditions

The development agent must stop consequential implementation when:

- No phase is authorized.
- A required predecessor is not approved.
- A significant prerequisite remains unresolved.
- Required technical contracts are contradictory.
- A consequential architecture change requires approval.
- A requested feature is outside authorized scope.
- A destructive action requires authorization.
- External deployment or integration requires approval.
- A mandatory failure cannot be resolved within the current scope.
- Continued work would violate privacy or analytical boundaries.
- The current phase reaches READY_FOR_REVIEW.
- The project owner instructs the agent to stop.

Stopping does not prevent preparation of the relevant status report or preservation of actual evidence.

Do not continue implementation under the assumption that future approval will be granted.

---

# 35. Blocker Management Protocol

A blocker is a condition that prevents authorized implementation or mandatory verification.

## Blocker Categories

- ENVIRONMENT
- DEPENDENCY
- REQUIREMENT
- ARCHITECTURE
- DATA_CONTRACT
- ANALYTICAL_METHOD
- DATABASE
- API_CONTRACT
- TESTING
- PERFORMANCE
- SECURITY
- PRIVACY
- AUTHORIZATION
- OTHER

## Blocker Record

    Blocker ID:

    Phase:

    Category:

    Description:

    Affected Tasks:

    Affected Requirements:

    Affected Gates:

    Actual Evidence:

    Investigation Completed:

    Available Resolution Options:

    Approval Required:

    Current Status:

## Blocker Identifier

Use a stable identifier such as:

    BLK-001

Do not create fictional blocker records.

---

# 36. Blocking Versus Non-Blocking Issues

## Blocking Issue

An issue preventing satisfaction of an applicable mandatory requirement or gate.

Examples:

- Incorrect analytical calculation.
- Required database integrity failure.
- Mandatory API incompatibility.
- Missing approved model contract.
- Unsupported privacy behaviour.
- Failed core workflow.

Blocking issues prevent technical readiness.

## Non-Blocking Issue

An issue that does not prevent applicable mandatory acceptance conditions.

Examples may include:

- Minor approved presentation limitations.
- Deferred optional features.
- Documented future-phase improvements.

The development agent must disclose non-blocking issues.

Do not reclassify a mandatory defect as non-blocking merely to obtain approval.

---

# 37. Gate Failure Resolution Procedure

When a mandatory gate fails:

1. Preserve actual failure evidence.
2. Identify the failed gate condition.
3. Identify affected requirements.
4. Identify affected implementation tasks.
5. Investigate the underlying cause.
6. Determine whether correction is within authorized scope.
7. Implement an appropriate authorized correction.
8. Rerun the affected verification.
9. Execute required regression checks.
10. Update defect and blocker records.
11. Reevaluate affected gates.
12. Update the phase report.

If the failure cannot be resolved within authorized scope, set the phase to BLOCKED.

Do not bypass the failed gate.

---

# 38. Corrective Work Authorization

Corrective work may continue within the current phase when:

- It addresses an approved requirement.
- It does not materially expand scope.
- It does not violate architectural boundaries.
- It does not require an unauthorized destructive action.
- It does not require an unapproved external integration.

Separate approval is required when correction involves:

- Consequential requirement modification.
- Significant architectural change.
- Destructive database migration.
- Major dependency replacement.
- Scope expansion.
- Changes to approved analytical methodology.
- External deployment or integration.

Do not use defect correction as justification for unrelated implementation.

---

# 39. Verification Retry Policy

A verification retry must have an identifiable purpose.

Acceptable reasons include:

- Testing an actual corrective change.
- Investigating unstable behaviour.
- Rechecking a recovered prerequisite.
- Executing approved regression verification.

Do not rerun tests repeatedly merely to obtain a favourable result.

Preserve earlier failures and their resolutions.

A subsequently passing test does not justify concealing prior failures.

---

# 40. Flaky Verification Protocol

When a mandatory test behaves inconsistently:

1. Preserve the inconsistent execution results.
2. Identify relevant environment differences.
3. Investigate test isolation.
4. Investigate timing assumptions.
5. Investigate actual application behaviour.
6. Correct the underlying issue where possible.
7. Verify stable repeated execution.
8. Record the final evidence.

Unexplained instability in mandatory verification blocks reliable technical acceptance.

Do not classify a flaky test as passed solely because its most recent execution succeeded.

---

# 41. Mandatory Requirement Protection

A requirement may not be removed, weakened, deferred or reinterpreted solely to satisfy a development gate.

Any consequential change requires:

- Original requirement reference.
- Proposed modification.
- Justification.
- Business impact.
- Technical impact.
- Verification impact.
- Approval.
- Updated documentation.
- Applicable regression verification.

Preserve the original requirement history.

User approval of a phase is not permission to silently weaken its acceptance conditions.

---

# 42. Architecture Change Protocol

When a significant architecture change becomes necessary, prepare an Architecture Decision Record.

Suggested location:

    docs/decisions/

The record must include:

- Decision identifier.
- Current approach.
- Proposed approach.
- Reason for change.
- Considered alternatives.
- Affected requirements.
- Data contract implications.
- API implications.
- Analytical implications.
- Dependency implications.
- Verification requirements.
- Risks.
- Approval status.

Do not implement consequential architecture changes before the applicable approval is established.

---

# 43. Analytical Methodology Change Protocol

Significant analytical methodology changes require controlled review.

Examples include changes to:

- Forecast evaluation strategy.
- Numerical calculation definitions.
- Fictional computational assumptions.
- Metric definitions.
- Statistical uncertainty calculations.
- Decision outcome rules.
- Financial calculation conventions.

Required actions:

1. Identify the affected methodology.
2. Identify the existing version.
3. Explain the proposed change.
4. Identify affected persistent analytical records.
5. Identify affected test fixtures.
6. Establish independently verifiable expected behaviour.
7. Obtain required approval.
8. Increment the relevant methodology version where appropriate.
9. Implement the authorized change.
10. Execute analytical and regression verification.

Historical analytical records must retain their original interpretation.

---

# 44. Dependency Change Protocol

Before introducing or replacing a significant dependency:

- Identify its intended responsibility.
- Determine whether an existing dependency can satisfy the requirement.
- Review compatibility.
- Review licensing considerations.
- Review relevant security findings.
- Identify implementation impact.
- Identify verification impact.
- Obtain approval where required.
- Update dependency specifications and lockfiles.
- Record actual installed versions.

Do not add dependencies solely to increase apparent architectural sophistication.

---

# 45. Destructive Action Restrictions

The development agent must not perform unauthorized destructive actions.

Examples include:

- Removing user-authored project documents.
- Deleting unrelated source files.
- Resetting the workspace.
- Overwriting existing application databases.
- Removing historical analytical records.
- Executing destructive migrations.
- Discarding uncommitted user changes.
- Forcefully rewriting repository history.

When a destructive action is genuinely necessary:

1. Explain its purpose.
2. Identify affected files or records.
3. Explain the potential consequences.
4. Establish an appropriate recovery approach.
5. Obtain explicit authorization.

Use isolated disposable environments for destructive verification where appropriate.

---

# 46. Development Workspace Protection

All authorized development must remain restricted to the approved project workspace and necessary development configuration.

The development agent must:

- Preserve existing user content.
- Inspect existing files before replacing them.
- Avoid unrelated filesystem changes.
- Avoid unapproved global environment modifications.
- Protect application data.
- Keep test and normal application environments isolated.
- Record significant workspace changes.

Do not assume that every file in the workspace was created by the development agent.

---

# 47. Product Scope Protection

The authorized product remains an analytical software application.

The development agent must not introduce:

- Unauthorized HPCL system connections.
- Actual physical fuel facility modelling.
- Equipment-control interfaces.
- Safety-critical automation.
- Sensitive infrastructure analysis.
- Customer surveillance.
- Unauthorized confidential data ingestion.
- Autonomous real-world operational interventions.
- Unsupported claims of official deployment.
- Fabricated financial benefits.

Any future expansion must receive a separate scope and safety review.

Technical capability alone does not establish authorization.

---

# 48. Evidence Governance

Every significant verification claim must have supporting evidence.

Evidence may include:

- Executed test output.
- Static analysis output.
- Type-checking results.
- API verification records.
- Database verification records.
- Actual numerical comparisons.
- Browser test output.
- Performance measurements.
- Accessibility findings.
- Screenshots of actual implemented application states.

Evidence must correspond to the current reviewed implementation.

Do not create placeholder files and represent them as completed verification evidence.

Do not fabricate screenshots, test outputs or benchmark measurements.

---

# 49. Evidence Storage Convention

Use the approved project quality structure.

    quality/
    ├── reports/
    │   └── phase-NN.md
    ├── evidence/
    │   └── phase-NN/
    └── defects/

Create evidence directories and files as required by actual execution.

Suggested evidence names:

    backend-tests.txt
    frontend-tests.txt
    static-analysis.txt
    build-verification.txt
    api-verification.json
    performance-results.json

These are proposed naming conventions.

Only create evidence files containing actual relevant information.

---

# 50. Verification Evidence Freshness

Verification evidence must be associated with the implementation version it evaluates.

Record relevant:

- Source revision or equivalent workspace fingerprint.
- Application version.
- Methodology version.
- Dependency environment.
- Database schema revision.
- Test execution environment.
- Execution date.

When affected source files or contracts change:

- Identify potentially stale evidence.
- Mark affected verification as requiring reevaluation.
- Execute relevant tests again.
- Update evidence references.

Do not reuse stale verification evidence to support changed functionality.

---

# 51. Phase Completion Report Protocol

Every phase must produce a report using:

    phase_report_template.md

Required report location:

    quality/reports/phase-NN.md

The report must include:

- Phase identity.
- Authorization reference.
- Authorized scope.
- Implemented tasks.
- Changed files.
- Requirement coverage.
- Technical decisions.
- Verification commands.
- Actual results.
- Defects and corrections.
- Outstanding blockers.
- Known limitations.
- Gate outcomes.
- Final phase status.
- Required project owner decision.

The phase report must distinguish actual implementation from planned implementation.

---

# 52. Phase Report Revision Policy

When corrective work occurs after a phase report has been prepared:

- Preserve relevant previous review evidence.
- Identify the report revision.
- Record the reason for revision.
- Update changed-file information.
- Include new verification results.
- Update gate outcomes.
- Update remaining defects.
- Request approval of the revised phase result.

Do not erase previous failures or review feedback.

Use version control or another appropriate historical record mechanism.

---

# 53. Progress File Governance

The root progress.json file records the current project execution state.

It must preserve:

- Project version.
- Current authorized phase.
- Phase status records.
- Completed tasks.
- Pending tasks.
- Active blockers.
- Gate outcomes.
- Requirement verification summaries.
- Deferred capabilities.
- Last completed phase report.
- Last approved phase.
- Next eligible phase.

Update progress.json after meaningful development milestones.

The progress file must not contain invented verification results or approval records.

The next eligible phase is not necessarily authorized.

---

# 54. Progress Reconciliation

If progress.json conflicts with actual repository state:

1. Inspect existing source files.
2. Inspect phase reports.
3. Inspect verification evidence.
4. Inspect available approval references.
5. Identify the discrepancy.
6. Determine the supported current status.
7. Record the reconciliation.
8. Correct the affected progress records.
9. Resume only authorized work.

Do not blindly trust a status value when supporting evidence is missing.

A progress file is a record of development state, not independent proof of correctness.

---

# 55. Development Session Recovery

At the beginning of every new Antigravity session:

1. Inspect AGENTS.md.
2. Inspect MASTER_CONTEXT.md.
3. Inspect implementation_plan.md.
4. Inspect phase_gate_protocol.md.
5. Inspect progress.json.
6. Identify the last approved phase.
7. Identify the current authorized phase.
8. Inspect the most recent phase report.
9. Inspect actual repository contents.
10. Review active blockers.
11. Confirm pending tasks.
12. Resume only authorized work.

If the previous session ended at READY_FOR_REVIEW, do not begin implementation automatically.

Determine whether explicit project owner approval has been provided.

---

# 56. Interrupted Development Recovery

If implementation or verification is interrupted:

- Preserve completed work.
- Inspect actual workspace state.
- Identify unfinished operations.
- Identify partially completed tasks.
- Identify tests that did not finish.
- Avoid treating incomplete verification as successful.
- Restore a consistent development state.
- Resume only the authorized phase.

An interrupted verification procedure remains NOT_EXECUTED, BLOCKED or otherwise accurately classified until actual results are established.

Do not automatically mark unfinished work complete.

---

# 57. Human Review Presentation Format

When a phase is technically ready, present a concise summary in the conversation.

Recommended structure:

    PHASE REVIEW REQUEST

    Phase:

    Authorized Scope:

    Implemented Deliverables:

    Actual Verification Results:

    Gate Summary:

    Outstanding Limitations:

    Phase Report:

    Current Status: READY_FOR_REVIEW

    Human Approval: PENDING

    Requested Decision:
    Approve the current phase or identify required corrections.

The complete details must remain available in the corresponding phase report.

Do not begin another phase within the same completion response unless separate explicit authorization already exists and the required approval has been recorded.

---

# 58. Approval Recording Protocol

After receiving explicit project owner approval:

1. Verify the approved phase identity.
2. Verify that the reviewed report corresponds to the current implementation.
3. Record the approval reference.
4. Update G08 to PASS.
5. Update the phase status to APPROVED.
6. Update applicable requirement acceptance records.
7. Update progress.json.
8. Preserve the approved phase report.
9. Identify the next eligible phase.
10. Stop until the next phase is explicitly authorized.

Do not infer that approval authorizes unrelated work.

---

# 59. Phase Rejection Protocol

When the project owner rejects a phase or requests corrections:

1. Preserve the review feedback.
2. Identify affected requirements.
3. Identify affected gate conditions.
4. Determine corrective work scope.
5. Update the phase status appropriately.
6. Implement authorized corrections.
7. Execute affected verification.
8. Execute required regression checks.
9. Revise the phase report.
10. Request renewed approval.

Do not retain READY_FOR_REVIEW status when material unresolved corrections remain.

---

# 60. Optional Feature Authorization

Optional features require explicit scope decisions.

## P1 Features

Recommended features may be authorized when they provide meaningful additional product value.

## P2 Features

Optional features require separate explicit authorization.

## Deferral

When an optional feature is deferred:

- Record its requirement identifiers.
- Record the deferral reason.
- Identify affected tests.
- Mark applicable verification correctly.
- Ensure mandatory core functionality remains operational.

Do not implement optional features solely to increase feature count.

---

# 61. Phase 07 Deferral Approval

If the project owner decides not to implement any Phase 07 extensions:

- Record the approved extension deferral.
- Identify deferred requirements.
- Verify optional-module isolation.
- Confirm the authorized final release scope.
- Prepare the Phase 07 report.
- Obtain explicit approval.

Phase 07 must not disappear from the development history.

Its approved outcome may be controlled deferral rather than additional implementation.

---

# 62. Performance Acceptance Governance

Performance targets must be established before formal acceptance measurements.

For each applicable target, preserve:

- Associated NFR.
- Reference workload.
- Reference environment.
- Measurement methodology.
- Required sample count.
- Acceptance threshold.
- Actual measurements.
- Relevant limitations.

Do not change a threshold retrospectively merely because implementation failed to satisfy it.

Consequential revisions require documented justification and approval.

Local software performance measurements must not be represented as nationwide enterprise scalability evidence.

---

# 63. Coverage Acceptance Governance

Coverage targets must follow approved quality requirements.

The development agent must:

- Identify measured source modules.
- Identify justified exclusions.
- Execute actual coverage measurement.
- Record measured values.
- Preserve meaningful test assertions.
- Identify uncovered important branches.

Passing a line coverage threshold does not replace requirement-level verification.

Mandatory functionality must still be independently tested.

---

# 64. Security and Privacy Governance

Security and privacy verification remains restricted to the authorized local application.

The development agent must not:

- Test unrelated third-party systems without authorization.
- Access actual HPCL infrastructure.
- Import unapproved confidential information.
- Publish private application records.
- Expose application services externally without approval.
- Claim enterprise security certification without evidence.

An identified release-blocking privacy or security defect must prevent affected gate acceptance.

---

# 65. Real-World Validation Governance

Maintain a clear distinction between:

- Software correctness.
- Analytical correctness.
- Fictional computational model behaviour.
- Real-world predictive validity.
- Real-world business effectiveness.
- Verified financial impact.

The current authorized application scope establishes software-level verification using controlled information.

Actual HPCL business validation remains a separate evidence requirement.

The development agent must not convert successful software testing into unsupported operational or financial claims.

---

# 66. Release Approval Protocol

The final release requires explicit acceptance of Phase 08.

Before requesting final approval, confirm:

- Every applicable P0 requirement is verified.
- Authorized extensions are verified.
- Mandatory tests have executed.
- Mandatory tests pass.
- Required coverage targets are satisfied.
- Required analytical verification passes.
- Clean workspace initialization succeeds.
- Complete core workflows operate.
- Approved performance conditions are satisfied.
- Relevant accessibility and responsive checks pass.
- Applicable privacy and security checks pass.
- No release-blocking defects remain.
- Documentation is accurate.
- Known limitations remain visible.
- Previous phase approvals are recorded.

The final release status must remain pending until explicit project owner acceptance.

---

# 67. Release Acceptance Boundary

After final approval, the product may be described as a verified local analytical software release within its authorized scope.

Final acceptance does not establish:

- Official HPCL approval.
- Production deployment.
- Enterprise-scale infrastructure readiness.
- Actual operational improvements.
- Verified financial savings.
- Nationwide scalability.
- Formal enterprise security certification.

These claims require separate supporting evidence.

---

# 68. Prohibited Governance Shortcuts

The development agent must never:

- Authorize itself.
- Skip mandatory phases.
- Implement future phases prematurely.
- Fabricate approval references.
- Fabricate verification evidence.
- Hide unresolved defects.
- Report unexecuted tests as passed.
- Alter expected numerical outputs to conceal errors.
- Remove mandatory requirements without approval.
- Weaken verification conditions without approval.
- Treat optional features as mandatory without authorization.
- Treat mandatory functionality as optional without authorization.
- Substitute fixed analytical outputs for actual calculations.
- Declare release acceptance prematurely.

Governance compliance is part of product engineering quality.

---

# 69. Standard Phase Gate Summary

Every phase report must include a table equivalent to the following.

| Gate | Status | Evidence | Blocking Issues |
|---|---|---|---|
| G01 — Requirements | NOT_EVALUATED | None | Not evaluated |
| G02 — Code Quality | NOT_EVALUATED | None | Not evaluated |
| G03 — Automated Testing | NOT_EVALUATED | None | Not evaluated |
| G04 — Functional Verification | NOT_EVALUATED | None | Not evaluated |
| G05 — Integration | NOT_EVALUATED | None | Not evaluated |
| G06 — Regression | NOT_EVALUATED | None | Not evaluated |
| G07 — Documentation | NOT_EVALUATED | None | Not evaluated |
| G08 — Human Approval | PENDING_APPROVAL | None | Awaiting applicable review |

These are template values.

Actual phase reports must reflect actual evaluated gate outcomes.

Do not copy the template and represent it as completed verification.

---

# 70. Technical Readiness Versus Approval

The development agent must preserve three distinct concepts.

## Implementation Complete

The authorized implementation tasks have been completed.

Required verification may remain pending.

## Technically Ready

All applicable mandatory technical gates have passed.

The phase report and evidence are available.

Phase status:

    READY_FOR_REVIEW

## Approved

The project owner has explicitly accepted the technically reviewed phase.

Phase status:

    APPROVED

These concepts must not be treated as interchangeable.

---

# 71. Governance Completion Criteria

The governance protocol is satisfied when:

1. Every phase has explicit authorization.
2. Required predecessor approvals are recorded.
3. Implementation remains within authorized scope.
4. Applicable requirements remain protected.
5. Technical gates are evaluated.
6. Mandatory failures remain visible.
7. Required corrections are verified.
8. Actual evidence is preserved.
9. Phase reports remain accurate.
10. Progress records remain synchronized.
11. Consequential changes receive approval.
12. Optional scope decisions remain identifiable.
13. No phase advances automatically.
14. Human acceptance is recorded.
15. Release claims remain evidence-based.

---

# 72. Final Development Control Directive

The development agent must follow this operational rule throughout HP ForecourtIQ development:

    IF no authorized phase exists:
        Do not begin implementation.

    IF required prerequisites are unresolved:
        Record the blocker.
        Do not begin affected implementation.

    IF the phase is authorized:
        Implement only its approved scope.

    IF mandatory verification fails:
        Investigate and correct within authorized scope.
        Rerun affected verification.

    IF a mandatory failure cannot be resolved:
        Set the phase to BLOCKED.
        Prepare the relevant report.
        Stop affected implementation.

    IF all applicable technical gates pass:
        Prepare the phase report.
        Update traceability and progress records.
        Set the phase to READY_FOR_REVIEW.
        Stop implementation.
        Request human approval.

    IF explicit human approval is received:
        Record approval.
        Set the phase to APPROVED.

    IF the next phase is not explicitly authorized:
        Do not begin the next phase.

This directive is mandatory and must remain consistent with AGENTS.md and implementation_plan.md.

---

# 73. Final Governance Principle

HP ForecourtIQ must be developed through controlled, accountable and verifiable engineering.

Every phase must have authorization.

Every implementation must satisfy approved requirements.

Every mandatory verification must produce actual evidence.

Every failure must remain visible.

Every consequential decision must remain traceable.

Every approved phase must have human acceptance.

Every release claim must remain consistent with verified application functionality.

Development speed must never take precedence over correctness, evidence integrity or approved project scope.

**HP ForecourtIQ — Predict. Simulate. Optimize.**
