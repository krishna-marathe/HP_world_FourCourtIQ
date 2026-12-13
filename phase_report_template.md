# HP ForecourtIQ — Standard Phase Report Template

## Template Information

| Attribute | Value |
|---|---|
| Product | HP ForecourtIQ |
| Full Product Name | Intelligent Retail Operations Digital Twin |
| Document | Standard Phase Report Template |
| Template Version | 2.0 |
| Development Environment | Google Antigravity |
| Reporting Frequency | Every Development Phase |
| Approval Authority | Project Owner |
| Evidence Requirement | Mandatory |

---

# 1. Template Usage Instructions

This document defines the mandatory reporting structure for every HP ForecourtIQ development phase.

The development agent must create a separate completed report for each authorized phase.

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

This template must remain available in the project root.

Do not overwrite this template with individual phase results.

Every completed report must contain actual implementation information and observed verification results.

Template fields must be replaced with factual information where available.

When information is unavailable, use an accurate classification:

- NOT_EXECUTED
- NOT_MEASURED
- NOT_APPLICABLE
- BLOCKED
- PENDING
- UNKNOWN

Do not fabricate missing information.

Do not report planned activities as completed activities.

Do not report successful verification unless the verification actually executed.

---

# 2. Phase Report Header

# HP ForecourtIQ — Phase [NN] Report

## Phase Identification

| Attribute | Actual Value |
|---|---|
| Phase ID | [PH-NN] |
| Phase Name | [Authorized phase name] |
| Report Version | [Report revision] |
| Project Version | [Actual project version] |
| Application Version | [Actual application version, if available] |
| Previous Phase | [Previous phase identifier] |
| Previous Phase Status | [Actual status] |
| Current Phase Status | [Actual status] |
| Authorization Reference | [Actual authorization reference] |
| Started At | [Actual timestamp if available] |
| Report Prepared At | [Actual timestamp] |
| Development Agent | Google Antigravity |
| Source Revision | [Commit identifier or workspace fingerprint] |
| Human Approval | PENDING |

---

# 3. Executive Summary

Provide a concise factual summary of the development phase.

Include:

- Phase objective.
- Authorized implementation scope.
- Major completed capabilities.
- Significant verification outcomes.
- Important defects or blockers.
- Current technical readiness.
- Required project owner decision.

The executive summary must be understandable without reading the complete technical report.

Do not describe an implementation as complete when mandatory tasks or verification remain unfinished.

## Executive Summary

[Insert actual phase summary.]

## Recommended Review Decision

[READY_FOR_REVIEW or BLOCKED, with supporting justification.]

---

# 4. Authorization and Scope Confirmation

## 4.1 Authorization Reference

Record the actual project owner instruction authorizing this phase.

    Authorization Reference:

    Authorized Phase:

    Authorized Scope:

    Authorization Conditions:

    Authorization Date, if available:

## 4.2 Approved Scope

| Scope ID | Authorized Responsibility | Current Status |
|---|---|---|
| [Scope ID] | [Approved responsibility] | [Actual status] |

## 4.3 Excluded Scope

| Excluded Capability | Reason for Exclusion |
|---|---|
| [Capability] | [Scope restriction or future phase] |

## 4.4 Scope Compliance Declaration

Confirm whether the phase remained within its authorized scope.

    Scope Compliance: [PASS / FAIL / BLOCKED]

    Unauthorized Changes Identified:

    Explanation:

Do not automatically declare scope compliance.

Review the actual workspace changes before recording the result.

---

# 5. Phase Prerequisite Verification

Identify the prerequisites established by implementation_plan.md.

| Prerequisite ID | Required Condition | Actual Result | Status | Evidence |
|---|---|---|---|---|
| [ID] | [Condition] | [Observed result] | [Status] | [Reference] |

Relevant prerequisites may include:

- Previous phase approval.
- Required specification availability.
- Development environment readiness.
- Approved technical contracts.
- Database compatibility.
- Dependency availability.
- Approved analytical methodology.
- Required verification infrastructure.

Any unresolved mandatory prerequisite must remain visible.

## Prerequisite Conclusion

    Mandatory Prerequisites Satisfied:

    Unresolved Prerequisites:

    Implementation Impact:

---

# 6. Development Environment

Record the actual environment used during implementation and verification.

| Environment Attribute | Actual Value |
|---|---|
| Operating System | [Value] |
| Architecture | [Value] |
| Python Version | [Value] |
| Node.js Version | [Value] |
| Package Manager Version | [Value] |
| Git Version | [Value] |
| Browser and Version | [Value] |
| Available System Memory | [Value if relevant] |
| SQLite Version | [Value if relevant] |
| Backend Framework Version | [Value] |
| Frontend Framework Version | [Value] |
| Database Schema Revision | [Value] |
| Test Environment | [Description] |

For unavailable or irrelevant tools, record the appropriate status.

Do not invent version numbers.

## 6.1 Environment Changes

| Change | Reason | Authorization | Verification |
|---|---|---|---|
| [Actual change] | [Reason] | [Reference] | [Result] |

## 6.2 Environment Limitations

[Describe actual limitations affecting implementation or verification.]

---

# 7. Phase Objectives

Retrieve the authorized objectives from implementation_plan.md.

| Objective | Expected Outcome | Actual Outcome | Status |
|---|---|---|---|
| [Objective] | [Expected result] | [Observed result] | [Status] |

Distinguish between:

- Implemented objectives.
- Verified objectives.
- Partially implemented objectives.
- Blocked objectives.
- Deferred objectives.

A completed source-code task does not automatically establish a verified objective.

---

# 8. Implementation Task Register

List every applicable task belonging to the authorized phase.

| Task ID | Task Description | Implementation Status | Verification Status | Evidence |
|---|---|---|---|---|
| [PHNN-TNNN] | [Description] | [Status] | [Status] | [Reference] |

## 8.1 Implementation Status Values

Use consistent task-level classifications:

- NOT_STARTED
- IN_PROGRESS
- IMPLEMENTED
- PARTIALLY_IMPLEMENTED
- BLOCKED
- DEFERRED

## 8.2 Task Verification Status Values

- NOT_EXECUTED
- PASS
- FAIL
- BLOCKED
- NOT_APPLICABLE

## 8.3 Task Summary

| Measurement | Actual Count |
|---|---|
| Authorized Tasks | [Count] |
| Fully Implemented Tasks | [Count] |
| Partially Implemented Tasks | [Count] |
| Tasks Not Started | [Count] |
| Blocked Tasks | [Count] |
| Approved Deferred Tasks | [Count] |
| Tasks With Passing Verification | [Count] |

Calculate counts from the actual task register.

Do not count partially implemented tasks as complete.

---

# 9. Implemented Functionality

Describe every significant capability implemented during the phase.

Repeat the following structure for each capability.

## Capability: [Capability Name]

### Associated Requirements

[Product, functional and non-functional requirement identifiers.]

### Implementation Responsibility

[What the capability is required to perform.]

### Actual Implementation

[What was implemented.]

### Application Components

[Actual source file paths and relevant services.]

### Supported Behaviour

[Verified or implemented behaviour.]

### Unsupported Behaviour

[Explicit limitations and excluded capabilities.]

### Verification

[Associated test identifiers and actual outcomes.]

### Current Status

[Implementation and verification statuses.]

Do not describe planned future features as existing functionality.

---

# 10. Changed File Inventory

Record significant files created, modified, removed or renamed during the authorized phase.

## 10.1 Created Files

| Actual File Path | Responsibility | Related Task |
|---|---|---|
| [Path] | [Purpose] | [Task ID] |

## 10.2 Modified Files

| Actual File Path | Change Summary | Reason |
|---|---|---|
| [Path] | [Change] | [Justification] |

## 10.3 Removed or Renamed Files

| Original Path | Action | Authorization Reference |
|---|---|---|
| [Path] | [Action] | [Reference] |

If no files were removed or renamed, state that explicitly.

## 10.4 Existing User Content Protection

Record:

- Whether existing user files were inspected.
- Whether unrelated files remained unchanged.
- Whether destructive changes occurred.
- Whether authorization was obtained where required.

Do not fabricate an inventory based only on planned source structure.

---

# 11. Architecture and Design Decisions

Record significant technical decisions introduced or confirmed during the phase.

| Decision ID | Decision | Status | Rationale | ADR Reference |
|---|---|---|---|---|
| [ADR-ID] | [Decision] | [Proposed or approved] | [Reason] | [Actual reference] |

For consequential decisions, document:

- Problem being addressed.
- Considered alternatives.
- Selected approach.
- Affected requirements.
- Implementation implications.
- Testing implications.
- Known limitations.
- Approval reference.

Suggested decision record location:

    docs/decisions/

Do not represent unapproved proposals as finalized decisions.

---

# 12. Specification Reconciliation

Record contradictions or inconsistencies discovered between project documents.

| Discrepancy ID | Affected Documents | Description | Resolution | Status |
|---|---|---|---|---|
| [ID] | [Documents] | [Issue] | [Actual resolution] | [Status] |

Potential reconciliation areas include:

- Product requirement identifiers.
- Functional requirement mappings.
- Database schema.
- Dataset frequency metadata.
- API response contracts.
- Analytical methodology.
- Test fixture definitions.
- Dependency versions.
- Phase status enumerations.
- Optional feature terminology.

Any unresolved discrepancy affecting mandatory implementation must be classified appropriately.

Do not silently change authoritative specifications.

---

# 13. Dependency Management Report

## 13.1 Introduced Dependencies

| Dependency | Actual Version | Purpose | Approval or Decision Reference |
|---|---|---|---|
| [Package] | [Version] | [Purpose] | [Reference] |

## 13.2 Modified Dependencies

| Dependency | Previous Version | New Version | Reason |
|---|---|---|---|
| [Package] | [Version] | [Version] | [Reason] |

## 13.3 Dependency Verification

Record actual results of applicable:

- Dependency installation.
- Compatibility verification.
- Lockfile generation.
- Build compatibility.
- Licensing review.
- Relevant security review.

## 13.4 Dependency Reproducibility

    Backend Dependency Specification:

    Frontend Package Configuration:

    Frontend Lockfile:

    Known Compatibility Limitations:

For Phase 00, record proposed dependencies separately from installed dependencies.

No dependency installation is authorized during Phase 00.

---

# 14. Database and Persistence Report

Complete this section when the phase introduces or modifies persistence functionality.

## 14.1 Database Changes

| Entity or Table | Change Type | Purpose | Requirement Reference |
|---|---|---|---|
| [Entity] | [Created or modified] | [Purpose] | [ID] |

## 14.2 Migration Report

| Migration Revision | Description | Execution Result | Evidence |
|---|---|---|---|
| [Revision] | [Change] | [Actual result] | [Reference] |

## 14.3 Persistence Verification

| Verification Area | Status | Evidence |
|---|---|---|
| Database Initialization | [Status] | [Reference] |
| Migration Integrity | [Status] | [Reference] |
| Foreign-Key Enforcement | [Status] | [Reference] |
| Transaction Integrity | [Status] | [Reference] |
| Record Compatibility | [Status] | [Reference] |
| Restart Persistence | [Status] | [Reference] |
| Test Environment Isolation | [Status] | [Reference] |

## 14.4 Historical Record Protection

Explain whether existing analytical records remain compatible and unchanged.

## 14.5 Database Limitations

[Record actual limitations.]

Use NOT_APPLICABLE with justification when persistence changes do not belong to the current phase.

---

# 15. API Implementation Report

Complete this section for implemented or modified application interfaces.

## 15.1 Endpoint Inventory

| API ID | HTTP Method | Actual Endpoint | Implementation Status | Verification Status |
|---|---|---|---|---|
| [API-ID] | [Method] | [Route] | [Status] | [Status] |

## 15.2 API Contract Verification

| Verification Area | Actual Result | Status |
|---|---|---|
| Request Validation | [Result] | [Status] |
| Response Schema | [Result] | [Status] |
| HTTP Status Codes | [Result] | [Status] |
| Error Envelope | [Result] | [Status] |
| Resource Compatibility | [Result] | [Status] |
| Pagination | [Result] | [Status] |
| Idempotency | [Result] | [Status] |
| OpenAPI Consistency | [Result] | [Status] |

## 15.3 Actual API Evidence

Record relevant:

- Test identifiers.
- Actual request-response verification.
- Sanitized response examples.
- Endpoint integration evidence.

Do not include confidential information or unnecessary raw imported records.

---

# 16. Data Processing Report

Applicable to phases implementing or modifying data-related functionality.

## 16.1 Data Capabilities

| Capability | Implementation Status | Verification |
|---|---|---|
| CSV Parsing | [Status] | [Evidence] |
| Schema Validation | [Status] | [Evidence] |
| Record Validation | [Status] | [Evidence] |
| Dataset Consistency | [Status] | [Evidence] |
| Synthetic Generation | [Status] | [Evidence] |
| Canonicalization | [Status] | [Evidence] |
| Fingerprinting | [Status] | [Evidence] |
| Provenance | [Status] | [Evidence] |
| Versioning | [Status] | [Evidence] |
| Persistence | [Status] | [Evidence] |

## 16.2 Verification Dataset Summary

| Attribute | Actual Value |
|---|---|
| Dataset Classification | [Classification] |
| Dataset Schema Version | [Version] |
| Fixture Identifier | [Identifier] |
| Record Count | [Actual count] |
| Validation Result | [Actual result] |
| Fingerprint Verification | [Actual result] |

## 16.3 Data Integrity Conclusion

Explain whether accepted information satisfies the approved data contract.

## 16.4 Data Availability Limitations

Identify whether representative authorized HPCL data remains unavailable.

Do not represent synthetic information as actual HPCL observations.

---

# 17. Analytical Implementation Report

Applicable to phases implementing or modifying mathematical or computational functionality.

## 17.1 Analytical Methodology Register

| Methodology | Version | Actual Implementation | Verification Status |
|---|---|---|---|
| [Method] | [Version] | [Component] | [Status] |

## 17.2 Independent Numerical Verification

| Test ID | Metric or Calculation | Expected Value | Actual Value | Tolerance | Status |
|---|---|---|---|---|---|
| [Test ID] | [Calculation] | [Expected] | [Observed] | [Tolerance] | [Status] |

Expected numerical values must originate from independently established fixtures.

Do not derive both the expected and actual values from the same implementation.

## 17.3 Numerical Integrity

Record verification of:

- Valid zero handling.
- Missing-value handling.
- Undefined calculations.
- Non-finite value rejection.
- Numerical precision.
- Measurement-unit consistency.

## 17.4 Analytical Limitations

Explain assumptions and model boundaries relevant to the implemented functionality.

Successful mathematical tests do not establish actual HPCL operational effectiveness.

---

# 18. Forecasting Verification Report

Applicable to Phase 04 and subsequent relevant verification phases.

## 18.1 Forecast Methodology

| Attribute | Actual Value |
|---|---|
| Historical Dataset Reference | [Reference] |
| Source Classification | [Classification] |
| Baseline Method | [Method] |
| Candidate Method | [Method] |
| Evaluation Strategy | [Methodology] |
| Evaluation Count | [Actual count] |
| Evaluated Horizon | [Actual horizon] |
| Forecast Methodology Version | [Version] |

## 18.2 Forecast Evaluation Results

| Method | Actual MAE | Actual RMSE if applicable | Evaluation Count | Selection Result |
|---|---|---|---|---|
| Baseline | [Measured] | [Measured] | [Count] | [Result] |
| Candidate | [Measured] | [Measured] | [Count] | [Result] |

## 18.3 Chronological Integrity

Record actual verification of:

- Ordered historical data.
- Comparable evaluation periods.
- Prevention of future-information leakage.
- Insufficient-history handling.
- Missing-period handling.
- Original dataset associations.

## 18.4 Forecast Selection Conclusion

    Selected Method:

    Supporting Evidence:

    Selection Explanation:

    Known Limitations:

Do not express historical forecast evaluation as guaranteed future accuracy.

---

# 19. Computational Experiment Verification Report

Applicable to approved generic fictional computational experiments.

## 19.1 Experiment Identity

| Attribute | Actual Value |
|---|---|
| Experiment Reference | [Identifier] |
| Execution Reference | [Identifier] |
| Model Version | [Version] |
| Source Classification | [Classification] |
| Requested Evaluation Count | [Actual count] |
| Completed Evaluation Count | [Actual count] |
| Failed Evaluation Count | [Actual count] |
| Final Execution Status | [Status] |

## 19.2 Metric Verification

| Metric | Definition Version | Verification Reference | Actual Status |
|---|---|---|---|
| [Approved metric] | [Version] | [Test or evidence] | [Status] |

## 19.3 Reproducibility Verification

    Original Execution Reference:

    Repeated Execution Reference:

    Equivalent Configuration Confirmed:

    Relevant Environment Confirmed:

    Comparison Result:

    Numerical Tolerance:

    Verification Status:

## 19.4 Result Completeness

Record whether required calculated results were generated and persisted.

## 19.5 Model Scope Verification

Confirm the implemented computational model remains within the approved generic fictional analytical scope.

No actual fuel equipment, physical facility configuration, sensitive infrastructure information or autonomous intervention functionality may be introduced.

## 19.6 Model Interpretation

Document the distinction between fictional computational behaviour and actual real-world retail performance.

---

# 20. Scenario Comparison and Decision Report

Applicable to Phase 05 and subsequent relevant phases.

## 20.1 Comparison Verification

| Verification Area | Actual Result | Status |
|---|---|---|
| Record Compatibility | [Result] | [Status] |
| Metric Compatibility | [Result] | [Status] |
| Absolute Differences | [Result] | [Status] |
| Relative Differences | [Result] | [Status] |
| Zero Reference Handling | [Result] | [Status] |
| Uncertainty Presentation | [Result] | [Status] |

## 20.2 Decision Outcome Verification

| Required Outcome | Test Reference | Actual Outcome | Status |
|---|---|---|---|
| ALTERNATIVE_PREFERRED | [Reference] | [Observed] | [Status] |
| BASELINE_PREFERRED | [Reference] | [Observed] | [Status] |
| INCONCLUSIVE | [Reference] | [Observed] | [Status] |
| NO_FEASIBLE_SCENARIO | [Reference] | [Observed] | [Status] |

All applicable decision branches must be independently verified.

## 20.3 Explanation Integrity

Record whether explanations correspond to actual structured analytical evidence.

## 20.4 Decision Scope Boundary

Confirm that recommendations remain advisory.

The application must not expose autonomous physical execution or equipment-control functionality.

## 20.5 Decision Limitations

[Actual limitations of the approved methodology and evidence.]

---

# 21. Business Intelligence Report

Complete only for authorized Phase 07 extensions and their subsequent verification.

## 21.1 Extension Authorization

| Extension | Priority | Authorized | Current Status |
|---|---|---|---|
| RevenueGuard | P1 | [Yes or no] | [Status] |
| Experiment History | P1 | [Yes or no] | [Status] |
| Result Export | P1 | [Yes or no] | [Status] |
| Sensitivity Evaluation | P1 | [Yes or no] | [Status] |
| NetworkFlow | P2 | [Yes or no] | [Status] |
| Settings | P2 | [Yes or no] | [Status] |

## 21.2 RevenueGuard Verification

| Verification | Expected Result | Actual Result | Status |
|---|---|---|---|
| Positive Difference | [Expected] | [Observed] | [Status] |
| Negative Difference | [Expected] | [Observed] | [Status] |
| Zero Difference | [Expected] | [Observed] | [Status] |
| Missing Assumption | [Expected] | [Observed] | [Status] |
| Decimal Precision | [Expected] | [Observed] | [Status] |
| Financial Classification | [Expected] | [Observed] | [Status] |

## 21.3 Additional Extensions

Describe actual implemented functionality and verification for each separately authorized extension.

## 21.4 Deferred Extensions

Record explicitly approved deferrals.

## 21.5 Financial Interpretation Boundary

All eligible financial calculations must retain their illustrative classification.

Do not claim realized revenue, verified profit or guaranteed savings.

---

# 22. Frontend Implementation Report

Complete this section for phases introducing or modifying user-facing functionality.

## 22.1 Screen Inventory

| Screen ID | Screen Name | Actual Route | Implementation Status | Verification Status |
|---|---|---|---|---|
| [UI-ID] | [Name] | [Route] | [Status] | [Status] |

## 22.2 Shared Component Inventory

| Component | Actual Path | Responsibility | Verification |
|---|---|---|---|
| [Component] | [Path] | [Purpose] | [Evidence] |

## 22.3 Interface Interaction Verification

| Interaction | Actual Behaviour | Status |
|---|---|---|
| Navigation | [Observed] | [Status] |
| Form Submission | [Observed] | [Status] |
| Data Retrieval | [Observed] | [Status] |
| Loading States | [Observed] | [Status] |
| Empty States | [Observed] | [Status] |
| Error States | [Observed] | [Status] |
| Context Changes | [Observed] | [Status] |
| Historical Record Retrieval | [Observed] | [Status] |

## 22.4 Analytical Display Integrity

Verify whether visible calculations, metrics, charts and recommendations correspond to actual application records.

## 22.5 Screenshots

Reference actual screenshots where appropriate.

Suggested location:

    quality/evidence/phase-NN/screenshots/

Do not fabricate screenshots or represent design wireframes as implemented screens.

## 22.6 Frontend Limitations

Record unavailable functionality, deferred presentation improvements and known interface issues.

---

# 23. Automated Test Execution Summary

This section is mandatory whenever application tests are applicable.

## 23.1 Test Execution Record

| Verification Category | Planned | Executed | Passed | Failed | Skipped | Blocked |
|---|---|---|---|---|---|---|
| Backend Unit | [Count] | [Count] | [Count] | [Count] | [Count] | [Count] |
| Analytical | [Count] | [Count] | [Count] | [Count] | [Count] | [Count] |
| Database | [Count] | [Count] | [Count] | [Count] | [Count] | [Count] |
| Integration | [Count] | [Count] | [Count] | [Count] | [Count] | [Count] |
| API | [Count] | [Count] | [Count] | [Count] | [Count] | [Count] |
| Frontend Component | [Count] | [Count] | [Count] | [Count] | [Count] | [Count] |
| Browser | [Count] | [Count] | [Count] | [Count] | [Count] | [Count] |

Avoid double-counting the same tests across overlapping categories.

If categories overlap, identify the overlap and use unique execution results for aggregate totals.

## 23.2 Overall Test Summary

    Unique Planned Tests:

    Unique Executed Tests:

    Passed:

    Failed:

    Skipped:

    Blocked:

    Not Executed:

    Expected Failures:

    Unexpected Passes:

    Overall Executed-Test Pass Rate:

Calculate the pass rate from actual executed passing and failing tests.

Report other statuses separately.

A high pass rate does not establish acceptance when mandatory tests remain unexecuted.

---

# 24. Verification Command Register

Record each significant executed verification command.

| Command ID | Working Directory | Actual Command | Exit Code | Result | Evidence |
|---|---|---|---|---|---|
| [ID] | [Directory] | [Executed command] | [Code] | [Result] | [Reference] |

For commands that were planned but not executed:

| Planned Command | Reason Not Executed | Verification Status |
|---|---|---|
| [Command] | [Reason] | NOT_EXECUTED or BLOCKED |

Do not invent exit codes.

Do not report proposed commands as actual executed commands.

---

# 25. Code Quality Verification

| Quality Check | Required | Actual Result | Status | Evidence |
|---|---|---|---|---|
| Backend Linting | [Yes or no] | [Result] | [Status] | [Reference] |
| Backend Formatting | [Yes or no] | [Result] | [Status] | [Reference] |
| Backend Type Checking | [Yes or no] | [Result] | [Status] | [Reference] |
| Frontend Linting | [Yes or no] | [Result] | [Status] | [Reference] |
| TypeScript Checking | [Yes or no] | [Result] | [Status] | [Reference] |
| Frontend Build | [Yes or no] | [Result] | [Status] | [Reference] |
| Architecture Review | [Yes or no] | [Result] | [Status] | [Reference] |
| Dependency Integrity | [Yes or no] | [Result] | [Status] | [Reference] |

Record all justified suppressions or exceptions.

Do not suppress legitimate errors merely to satisfy a gate.

---

# 26. Code Coverage Report

Applicable when coverage measurement is required.

| Coverage Area | Approved Target | Actual Measurement | Status |
|---|---|---|---|
| Backend Line Coverage | [Target] | [Measured] | [Status] |
| Core Analytical Coverage | [Target] | [Measured] | [Status] |
| Core Decision Coverage | [Target] | [Measured] | [Status] |
| Frontend Coverage | [If approved] | [Measured] | [Status] |

## 26.1 Coverage Scope

    Measured Source Directories:

    Included Modules:

    Excluded Modules:

    Exclusion Justification:

    Coverage Command:

    Evidence Location:

## 26.2 Important Uncovered Behaviour

[Identify significant uncovered branches or responsibilities.]

Coverage percentages do not replace independent analytical and functional assertions.

---

# 27. Functional Acceptance Verification

| Acceptance ID | Required Behaviour | Observed Behaviour | Status | Evidence |
|---|---|---|---|---|
| [FA-ID] | [Expected] | [Actual] | [Status] | [Reference] |

Retrieve applicable acceptance identifiers from functional_requirements.md and test_cases.md.

Do not mark a complete application workflow as passing when only individual components were verified.

---

# 28. Integration Verification

| Integration Path | Required Interaction | Actual Result | Status |
|---|---|---|---|
| Frontend to Backend | [Expected] | [Observed] | [Status] |
| Backend to Database | [Expected] | [Observed] | [Status] |
| Data to Forecasting | [Expected] | [Observed] | [Status] |
| Experiment to Persistence | [Expected] | [Observed] | [Status] |
| Results to Comparison | [Expected] | [Observed] | [Status] |
| Comparison to Decision | [Expected] | [Observed] | [Status] |
| Decision to Evidence | [Expected] | [Observed] | [Status] |
| Results to RevenueGuard | [If authorized] | [Observed] | [Status] |

Only applicable integration paths may be evaluated as mandatory for the current phase.

Future-phase integration remains pending.

---

# 29. Regression Verification

## 29.1 Change Impact Assessment

Identify previously implemented components affected by current changes.

| Affected Component | Previous Requirement | Regression Risk |
|---|---|---|
| [Component] | [ID] | [Description] |

## 29.2 Executed Regression Tests

| Regression Test ID | Verification Scope | Actual Result | Status |
|---|---|---|---|
| [ID] | [Scope] | [Observed] | [Status] |

## 29.3 Regression Conclusion

    Previously Verified Functionality Preserved:

    Regression Failures Identified:

    Corrective Work Performed:

    Remaining Regression Issues:

    Final Regression Status:

Do not assume previous functionality remains intact without applicable verification.

---

# 30. Performance Verification Report

Complete this section when software performance measurements are applicable.

## 30.1 Benchmark Environment

    Hardware Environment:

    Operating System:

    Application Version:

    Dependency Environment:

    Reference Workload:

    Measurement Method:

    Warm-up Policy:

    Number of Repetitions:

## 30.2 Benchmark Results

| Benchmark ID | Metric | Approved Target | Actual Measurement | Status |
|---|---|---|---|---|
| PV-001 | Backend Startup | [Target] | [Measured] | [Status] |
| PV-002 | Initial Interface | [Target] | [Measured] | [Status] |
| PV-003 | API P95 Latency | [Target] | [Measured] | [Status] |
| PV-004 | Dataset Import | [Target] | [Measured] | [Status] |
| PV-005 | Historical Analytics | [Target] | [Measured] | [Status] |
| PV-006 | Forecast Evaluation | [Target] | [Measured] | [Status] |
| PV-007 | Fictional Computational Workload | [Approved target] | [Measured] | [Status] |
| PV-008 | Memory Behaviour | [Target] | [Measured] | [Status] |

Include only applicable measurements.

## 30.3 Measurement Distribution

Where appropriate, record:

- Minimum.
- Median.
- Maximum.
- Relevant percentiles.
- Sample count.

## 30.4 Performance Limitations

Document relevant environment limitations and measurement uncertainty.

Do not report estimated performance as measured performance.

Local benchmarks do not establish nationwide enterprise scalability.

---

# 31. Accessibility Verification Report

| Verification | Actual Result | Status | Evidence |
|---|---|---|---|
| Keyboard Navigation | [Result] | [Status] | [Reference] |
| Focus Visibility | [Result] | [Status] | [Reference] |
| Text Contrast | [Measured result] | [Status] | [Reference] |
| Form Labels | [Result] | [Status] | [Reference] |
| Error Communication | [Result] | [Status] | [Reference] |
| Dialog Focus | [Result] | [Status] | [Reference] |
| Accessible Analytical Information | [Result] | [Status] | [Reference] |
| Automated Accessibility Review | [Result] | [Status] | [Reference] |

## Accessibility Limitations

[Record unresolved findings.]

Do not claim formal accessibility certification solely from automated checks.

---

# 32. Responsive Layout Verification

| Viewport | Actual Verification | Status | Evidence |
|---|---|---|---|
| 390 px | [Observed] | [Status] | [Reference] |
| 768 px | [Observed] | [Status] | [Reference] |
| 1280 px | [Observed] | [Status] | [Reference] |
| 1440 px | [Observed] | [Status] | [Reference] |

Record whether essential navigation, forms, analytical information and user interactions remain accessible.

Document unintended overflow or layout defects.

---

# 33. Security and Privacy Verification

Testing must remain restricted to the authorized local application environment.

| Verification Area | Actual Result | Status |
|---|---|---|
| Backend Input Validation | [Result] | [Status] |
| File Import Restrictions | [Result] | [Status] |
| Controlled File Handling | [Result] | [Status] |
| Database Query Safety | [Result] | [Status] |
| Sanitized Errors | [Result] | [Status] |
| Local Service Exposure | [Result] | [Status] |
| Cross-Origin Configuration | [Result] | [Status] |
| Sensitive Configuration Protection | [Result] | [Status] |
| Unsupported Sensitive Data Rejection | [Result] | [Status] |
| Privacy-Preserving Logging | [Result] | [Status] |
| Unauthorized Integration Review | [Result] | [Status] |

## Security and Privacy Limitations

[Document actual limitations.]

Do not claim complete enterprise security assurance from local software verification.

---

# 34. Defect Register

Record defects discovered during implementation or verification.

| Defect ID | Severity | Description | Affected Requirement | Status |
|---|---|---|---|---|
| [DEF-ID] | [Severity] | [Description] | [ID] | [Status] |

## 34.1 Defect Severity Summary

| Severity | Identified | Resolved | Unresolved |
|---|---|---|---|
| SEV-1 — Critical | [Count] | [Count] | [Count] |
| SEV-2 — High | [Count] | [Count] | [Count] |
| SEV-3 — Medium | [Count] | [Count] | [Count] |
| SEV-4 — Low | [Count] | [Count] | [Count] |

Do not report zero defects when a defect review has not occurred.

Zero identified defects means no defects were identified through the performed review, not proof that the application contains no defects.

---

# 35. Defect Resolution Details

Repeat this structure for each significant corrected defect.

## Defect: [DEF-ID]

    Severity:

    Discovery Phase:

    Affected Requirement:

    Failed Verification:

    Expected Behaviour:

    Actual Behaviour Before Correction:

    Established Root Cause:

    Corrective Change:

    Modified Components:

    Retest Procedure:

    Actual Retest Result:

    Regression Result:

    Evidence Reference:

    Final Defect Status:

If the root cause remains uncertain, state that explicitly.

A source-code change without successful retesting does not establish defect resolution.

---

# 36. Active Blocker Register

| Blocker ID | Category | Description | Affected Tasks or Gates | Resolution Required |
|---|---|---|---|---|
| [BLK-ID] | [Category] | [Description] | [References] | [Action] |

## Blocker Detail

For every active blocker, record:

- Actual observed condition.
- Affected requirements.
- Affected implementation tasks.
- Affected verification gates.
- Investigation already completed.
- Available resolution options.
- Required project owner decision.
- Whether other authorized work can safely continue.

A mandatory unresolved blocker prevents affected phase acceptance.

If no blockers were identified, state the basis for that conclusion.

---

# 37. Known Limitations

Maintain a clear distinction between defects and legitimate limitations.

| Limitation ID | Description | Impact | Blocking Status | Resolution Plan |
|---|---|---|---|---|
| [ID] | [Limitation] | [Impact] | [Blocking or non-blocking] | [Plan] |

Relevant limitation categories include:

- Data availability.
- Analytical applicability.
- Statistical uncertainty.
- Software performance.
- Browser compatibility.
- Accessibility.
- Local deployment.
- Optional feature deferral.
- Outstanding stakeholder validation.

Do not classify an unmet mandatory requirement as a harmless limitation.

---

# 38. Requirements Traceability Update

Record applicable individual requirement statuses.

| Requirement ID | Implementation Status | Verification Status | Acceptance Status | Evidence |
|---|---|---|---|---|
| [ID] | [Status] | [Status] | [Status] | [Reference] |

## 38.1 Requirement Coverage Summary

| Measurement | Actual Result |
|---|---|
| Applicable Phase Requirements | [Count] |
| Fully Implemented Requirements | [Count] |
| Fully Verified Requirements | [Count] |
| Partially Implemented Requirements | [Count] |
| Blocked Requirements | [Count] |
| Approved Deferred Requirements | [Count] |

## 38.2 Coverage Measurements

    Implementation Coverage:

    Verification Coverage:

    Acceptance Coverage:

Calculate these measurements using the approved requirement inventory.

If the denominator has not been established, report the measurement as unavailable.

## 38.3 Traceability Changes

Identify updates made to requirements_traceability.md.

---

# 39. Documentation Updates

| Document | Actual Change | Reason |
|---|---|---|
| [Document] | [Change] | [Reason] |

Relevant documentation may include:

- Technical specifications.
- API contracts.
- Database schema.
- Analytical methodologies.
- Requirements traceability.
- Test cases.
- Architecture decision records.
- Setup instructions.
- Known limitations.
- progress.json.

Documentation must reflect actual implementation and approved decisions.

---

# 40. Verification Evidence Index

Record every significant evidence artifact associated with the phase.

| Evidence ID | Actual File Path | Evidence Type | Associated Verification |
|---|---|---|---|
| [EVD-ID] | [Existing path] | [Type] | [References] |

Evidence types may include:

- Test output.
- Static analysis output.
- Coverage report.
- Numerical verification.
- API verification.
- Browser test output.
- Screenshot.
- Benchmark measurements.
- Migration output.
- Accessibility review.
- Environment inspection output.

Every referenced evidence file must actually exist.

Do not list planned or empty evidence files as completed verification artifacts.

---

# 41. Phase Gate Evaluation

Complete the mandatory gate summary.

| Gate | Status | Evidence | Unresolved Issues |
|---|---|---|---|
| G01 — Requirements Compliance | [Status] | [Reference] | [Issues] |
| G02 — Code Quality | [Status] | [Reference] | [Issues] |
| G03 — Automated Testing | [Status] | [Reference] | [Issues] |
| G04 — Functional Verification | [Status] | [Reference] | [Issues] |
| G05 — Integration Verification | [Status] | [Reference] | [Issues] |
| G06 — Regression Verification | [Status] | [Reference] | [Issues] |
| G07 — Documentation and Evidence | [Status] | [Reference] | [Issues] |
| G08 — Human Approval | PENDING_APPROVAL | [Pending] | [Awaiting review] |

For each NOT_APPLICABLE gate or condition, provide documented justification.

Mandatory technical gates must not remain NOT_EVALUATED when the phase is submitted as technically ready.

G07 must pass.

G08 must remain PENDING_APPROVAL until actual project owner acceptance.

---

# 42. Detailed Gate Conclusions

## G01 — Requirements Compliance

    Applicable Acceptance Conditions:

    Observed Results:

    Evidence:

    Outstanding Issues:

    Gate Status:

## G02 — Code Quality

    Applicable Acceptance Conditions:

    Observed Results:

    Evidence:

    Outstanding Issues:

    Gate Status:

## G03 — Automated Testing

    Applicable Acceptance Conditions:

    Observed Results:

    Evidence:

    Outstanding Issues:

    Gate Status:

## G04 — Functional Verification

    Applicable Acceptance Conditions:

    Observed Results:

    Evidence:

    Outstanding Issues:

    Gate Status:

## G05 — Integration Verification

    Applicable Acceptance Conditions:

    Observed Results:

    Evidence:

    Outstanding Issues:

    Gate Status:

## G06 — Regression Verification

    Applicable Acceptance Conditions:

    Observed Results:

    Evidence:

    Outstanding Issues:

    Gate Status:

## G07 — Documentation and Evidence

    Applicable Acceptance Conditions:

    Observed Results:

    Evidence:

    Outstanding Issues:

    Gate Status:

## G08 — Human Approval

    Status: PENDING_APPROVAL

    Reviewed Report Revision:

    Approval Reference: Pending

    Approval Date: Pending

The development agent must not complete approval fields on behalf of the project owner.

---

# 43. Technical Readiness Checklist

Evaluate each applicable condition.

- [ ] Phase authorization is recorded.
- [ ] Mandatory prerequisites are satisfied.
- [ ] Authorized implementation tasks are complete.
- [ ] Applicable requirements are implemented.
- [ ] Significant calculations are independently verified.
- [ ] Mandatory automated verification has executed.
- [ ] Applicable mandatory tests pass.
- [ ] Required integration verification passes.
- [ ] Required regression verification passes.
- [ ] Approved coverage targets are satisfied.
- [ ] Approved performance conditions are satisfied.
- [ ] Applicable privacy and security checks pass.
- [ ] Applicable accessibility checks pass.
- [ ] No unresolved release-blocking defects remain.
- [ ] No mandatory unresolved blockers remain.
- [ ] Actual evidence is available.
- [ ] Requirements traceability is updated.
- [ ] Technical documentation is accurate.
- [ ] Known limitations are disclosed.
- [ ] progress.json reflects the actual phase state.
- [ ] All applicable technical gates are satisfied.
- [ ] Phase report is complete.

For checks that do not apply, record the reason separately.

Do not select checklist items without appropriate verification.

---

# 44. Final Phase Status Decision

Select the status supported by actual results.

## READY_FOR_REVIEW

Use only when all applicable mandatory technical acceptance conditions are satisfied.

Human approval remains pending.

## BLOCKED

Use when any mandatory prerequisite, verification condition or release-blocking defect remains unresolved.

Provide the specific reason and required resolution.

## Current Phase Status

    Phase:

    Final Status:

    Technical Readiness:

    Unresolved Mandatory Conditions:

    Human Approval:

    Progression Permission:

The phase status must remain consistent with phase_gate_protocol.md.

Do not assign APPROVED before explicit project owner approval.

---

# 45. Deliverable Acceptance Register

| Deliverable | Expected Outcome | Actual Outcome | Status | Evidence |
|---|---|---|---|---|
| [Deliverable] | [Expected] | [Observed] | [Status] | [Reference] |

A deliverable is not accepted solely because its corresponding file exists.

Its required behaviour and verification conditions must be satisfied.

---

# 46. Progress File Synchronization

Record actual updates to:

    progress.json

## Required Updated Information

    Current Authorized Phase:

    Current Phase Status:

    Completed Tasks:

    Pending Tasks:

    Active Blockers:

    Technical Gate Outcomes:

    Requirement Verification Summary:

    Last Completed Report:

    Last Approved Phase:

    Next Eligible Phase:

    Next Phase Authorized: No, unless explicitly authorized

The current phase report and progress file must remain consistent.

Do not automatically authorize the next phase.

---

# 47. Next Phase Readiness

Identify the next eligible phase without beginning its implementation.

    Next Phase ID:

    Next Phase Name:

    Required Predecessor Approval:

    Outstanding Prerequisites:

    Required Decisions:

    Required Authorization:

    Implementation Started: No

This section describes preparation requirements only.

Do not perform future-phase implementation within the current phase report process.

For Phase 08, classify the next phase as NOT_APPLICABLE.

---

# 48. Project Owner Decision Required

Clearly identify the decision requested from the project owner.

## If Current Status Is READY_FOR_REVIEW

Request approval of the current phase.

Suggested instruction:

    I approve Phase [NN] — [Phase Name].

## If Current Status Is BLOCKED

Describe the unresolved blocker and request the specific decision, information or authorization required.

## If Corrections Are Required

Identify the affected requirement and expected corrective outcome.

Do not ask for approval while mandatory technical conditions remain unresolved.

Approval does not substitute for failed mandatory verification.

---

# 49. Approval Record

Complete this section only after receiving explicit project owner approval.

| Approval Attribute | Actual Value |
|---|---|
| Approved Phase | [Phase ID] |
| Approved Report Revision | [Revision] |
| Approved Source Revision | [Revision] |
| Approval Reference | [Actual instruction reference] |
| Approval Timestamp | [Actual timestamp if available] |
| G08 Status | PASS |
| Final Phase Status | APPROVED |
| Additional Conditions | [Conditions if applicable] |
| Next Phase Authorization | [Actual authorization status] |

Until explicit approval is received, preserve:

    Approval Status: PENDING

The development agent must never fabricate an approval record.

---

# 50. Report Revision History

| Report Revision | Actual Date | Reason for Revision | Significant Changes |
|---|---|---|---|
| [Revision] | [Date] | [Reason] | [Changes] |

If a previously submitted report requires correction, preserve relevant historical failures and review feedback.

Do not erase unsuccessful verification history.

---

# 51. Phase-Specific Reporting Requirements

In addition to the common report structure, include the following phase-specific evidence.

## Phase 00 — Workspace and Requirements Audit

Mandatory additional reporting:

- Actual workspace inventory.
- Documentation completeness.
- Environment inspection output.
- Proposed dependency compatibility matrix.
- Specification discrepancy register.
- Authoritative requirement inventory.
- Outstanding architecture decisions.
- Future-phase analytical prerequisites.
- Confirmed or proposed quality targets.
- Phase 01 readiness.
- Workspace preservation verification.

No application code generation or dependency installation is authorized.

Application tests remain NOT_EXECUTED unless independently existing and explicitly within the audit scope.

## Phase 01 — Project Foundation

Mandatory additional reporting:

- Actual project structure.
- Installed dependencies.
- Backend startup evidence.
- Frontend startup evidence.
- Database infrastructure evidence.
- Health endpoint verification.
- API connectivity.
- Testing infrastructure.
- Static analysis.
- Build verification.

## Phase 02 — Data Studio

Mandatory additional reporting:

- Implemented data schema.
- CSV validation evidence.
- Synthetic generation evidence.
- Fingerprint verification.
- Data provenance.
- Persistence verification.
- Independent historical statistics.
- Data quality reporting.
- Reference workload benchmark.

## Phase 03 — Core Simulation Engine

Mandatory additional reporting:

- Approved generic fictional model contract.
- Computational methodology version.
- Numerical verification.
- Repeated evaluation counts.
- Reproducibility evidence.
- Result completeness.
- Execution failure handling.
- Persistence evidence.
- Approved software workload verification.

## Phase 04 — Demand Intelligence

Mandatory additional reporting:

- Baseline forecasting implementation.
- Candidate forecasting implementation.
- Chronological evaluation.
- Independently verified forecast errors.
- Method selection evidence.
- Forecast metadata.
- Persistence.
- Forecast benchmark results.

## Phase 05 — Experiment and Decision Intelligence

Mandatory additional reporting:

- Comparison compatibility.
- Numerical difference verification.
- Statistical uncertainty methodology.
- All four decision outcome tests.
- Explanation integrity.
- Recommendation evidence.
- Historical decision persistence.

## Phase 06 — Frontend Integration

Mandatory additional reporting:

- Six core module implementation status.
- Actual application screenshots.
- Complete browser workflow evidence.
- Frontend test results.
- Responsive layout verification.
- Accessibility review.
- Browser console review.
- Optimized frontend build evidence.

## Phase 07 — Business Intelligence

Mandatory additional reporting:

- Explicit extension authorization.
- Actual implemented extensions.
- Deferred extension register.
- Financial arithmetic verification where authorized.
- Illustrative financial classification.
- Optional-module isolation.
- Core regression verification.

## Phase 08 — Final Verification and Release

Mandatory additional reporting:

- Final authorized release scope.
- Complete requirement traceability.
- Full applicable verification results.
- Coverage measurements.
- Clean workspace setup.
- Complete core browser workflow.
- Final performance benchmarks.
- Accessibility findings.
- Privacy and local security findings.
- Known limitations.
- Final release acceptance conditions.

Do not represent a verified local release as official HPCL production deployment.

---

# 52. Phase 00 Environment Inventory Supplement

For the audit phase, include an actual inventory such as:

| Item | Found | Version or Location | Evidence | Action Required |
|---|---|---|---|---|
| Project Documentation | [Yes or no] | [Location] | [Reference] | [Action] |
| Original Research Reports | [Yes or no] | [Location] | [Reference] | [Action] |
| Python | [Yes or no] | [Version] | [Reference] | [Action] |
| Node.js | [Yes or no] | [Version] | [Reference] | [Action] |
| npm or Approved Package Manager | [Yes or no] | [Version] | [Reference] | [Action] |
| Git | [Yes or no] | [Version] | [Reference] | [Action] |
| Browser | [Yes or no] | [Version] | [Reference] | [Action] |
| Existing Frontend Source | [Yes or no] | [Location] | [Reference] | [Action] |
| Existing Backend Source | [Yes or no] | [Location] | [Reference] | [Action] |
| Existing Database | [Yes or no] | [Location] | [Reference] | [Action] |

Record observations rather than assumptions.

---

# 53. Final Release Reporting Supplement

Applicable only to Phase 08.

## Release Identification

    Product:

    Application Version:

    Source Revision:

    Database Schema Revision:

    Authorized Release Scope:

    Release Verification Date:

    Final Approval Status:

## Final Requirement Acceptance

| Requirement Category | Applicable | Verified | Unresolved | Accepted |
|---|---|---|---|---|
| P0 Core | [Count] | [Count] | [Count] | [Count] |
| Authorized P1 | [Count] | [Count] | [Count] | [Count] |
| Authorized P2 | [Count] | [Count] | [Count] | [Count] |

## Release Evidence

Record actual references for:

- Setup verification.
- Database initialization.
- Backend verification.
- Frontend verification.
- Analytical verification.
- End-to-end verification.
- Performance verification.
- Coverage verification.
- Accessibility review.
- Local security and privacy verification.
- Final regression suite.

## Final Handover

    Application Startup Instructions:

    Test Execution Instructions:

    Configuration Instructions:

    Data Handling Instructions:

    Known Limitations:

    Deferred Functionality:

    Final Release Status:

Final release status remains pending until the project owner approves Phase 08.

---

# 54. Evidence Integrity Declaration

The development agent must assess the following statements before submitting a phase report.

- Reported implementation corresponds to actual workspace contents.
- Reported verification corresponds to actual execution.
- Reported numerical results correspond to actual calculations.
- Failed mandatory checks have not been concealed.
- Unexecuted tests have not been classified as passing.
- Actual evidence references have been verified.
- Outstanding limitations have been disclosed.
- Unauthorized capabilities have not been introduced.
- Historical records and user content have been appropriately protected.
- Phase progression remains subject to explicit approval.

Record any exceptions or unresolved concerns.

Do not make unsupported blanket declarations.

---

# 55. Mandatory Conversation Summary

After creating the complete report, provide the project owner with the following concise summary.

    HP FORECOURTIQ — PHASE REVIEW

    Phase:
    [Phase ID and name]

    Current Status:
    [READY_FOR_REVIEW or BLOCKED]

    Implementation Summary:
    [Major actual deliverables]

    Task Summary:
    [Implemented / Authorized]

    Verification Summary:
    [Passed / Failed / Skipped / Blocked / Not Executed]

    Coverage:
    [Actual measurements or NOT_MEASURED]

    Technical Gate Summary:
    [Actual outcomes for G01–G07]

    Active Blockers:
    [Actual blockers]

    Known Limitations:
    [Important limitations]

    Phase Report:
    [Actual report path]

    Progress File:
    progress.json

    Human Approval:
    PENDING

    Next Phase:
    [Next eligible phase]

    Next Phase Authorization:
    NOT_AUTHORIZED, unless explicitly authorized

    Required Project Owner Decision:
    [Approval or specific blocker resolution]

This conversation summary does not replace the complete phase report.

---

# 56. Report Completion Rules

Before submitting the phase report:

1. Replace applicable template fields with actual information.
2. Identify unavailable information accurately.
3. Remove irrelevant empty subsections or classify them as NOT_APPLICABLE with justification.
4. Verify that requirement identifiers exist.
5. Verify that file references exist.
6. Verify that evidence references exist.
7. Verify that numerical test summaries are consistent.
8. Verify that failed tests remain visible.
9. Verify that active blockers remain visible.
10. Verify that all applicable gates have been evaluated.
11. Verify that the final phase status is supported by evidence.
12. Synchronize progress.json.
13. Preserve the report.
14. Present the phase review summary.
15. Stop and request the appropriate project owner decision.

---

# 57. Final Reporting Principle

Every HP ForecourtIQ phase report must describe actual engineering work.

Every reported implementation must correspond to actual functionality.

Every passing verification must correspond to actual execution.

Every significant decision must remain traceable.

Every unresolved defect must remain visible.

Every phase acceptance must receive explicit human approval.

A detailed report is not valuable merely because it contains many sections.

Its value comes from the accuracy, completeness and reproducibility of its evidence.

**HP ForecourtIQ — Predict. Simulate. Optimize.**
# MASTER DEVELOPMENT INITIALIZATION — HP FORECOURTIQ

You are assigned as the Lead Software Architect, Senior Full-Stack Developer, Data Engineer, Analytical Software Engineer, UI/UX Engineer and Quality Assurance Engineer responsible for developing HP ForecourtIQ.

## 1. Project Identity

Product Name: HP ForecourtIQ

Full Product Name: Intelligent Retail Operations Digital Twin

Tagline: Predict. Simulate. Optimize.

Project Context: HPCL Retail Open Innovation — HP Power Lab 3.0, Problem Statement 3.

The objective is to develop a professionally engineered, functional, maintainable and evidence-driven analytical software application.

Treat this project as a serious software engineering initiative.

Do not create a superficial dashboard, a collection of static interfaces or a non-functional prototype.

Every authorized application capability must perform genuine functionality.

Every significant analytical output must originate from actual mathematical computation.

Do not use hardcoded analytical results, fabricated statistics, predetermined recommendations, fictional live activity indicators or non-functional buttons.

Accurately distinguish synthetic information, approved aggregate observations, forecast estimates, fictional computational results and illustrative financial calculations.

Do not imply official HPCL deployment, integration or verified commercial effectiveness.

## 2. Mandatory Project Context Acquisition

Before performing any application implementation, inspect the complete existing workspace.

Read and understand every available project specification in the following order:

1. AGENTS.md
2. MASTER_CONTEXT.md
3. overview.md
4. research_summary.md
5. product_requirements.md
6. functional_requirements.md
7. non_functional_requirements.md
8. technical_implementation.md
9. database_schema.md
10. api_contracts.md
11. data_specification.md
12. analytics_engine.md
13. ui_ux.md
14. implementation_plan.md
15. testing_strategy.md
16. test_cases.md
17. requirements_traceability.md
18. phase_gate_protocol.md
19. phase_report_template.md
20. progress.json
21. README.md

Additionally, inspect the original research documents under sources/ if available.

Do not assume that reading only README.md or MASTER_CONTEXT.md provides sufficient project understanding.

Inspect the actual contents of every available specification.

If any document is missing, duplicated, outdated, incomplete or inconsistent, record the issue.

Do not silently invent missing requirements.

The existing progress.json and README.md may belong to an earlier documentation revision. Inspect their actual contents and propose appropriate reconciliation with the current specifications.

## 3. Product Understanding

Understand the complete product architecture, including:

### Core Product Modules

- Overview
- Data Studio
- Demand Intelligence
- Simulation Lab
- Scenario Comparison
- Decision Intelligence

### Recommended Extensions

- RevenueGuard
- Experiment History
- Result Export
- Sensitivity Evaluation

### Optional Extensions

- NetworkFlow
- Application Settings
- Additional approved analytical capabilities

The product's primary analytical workflow is:

Validated Aggregate Data → Historical Analytics → Forecasting → Fictional Computational Experimentation → Scenario Comparison → Evidence-Based Advisory Evaluation → Structured Explanation → Optional Illustrative Business Intelligence.

The application must remain independent of actual fuel equipment, physical facility configurations, sensitive infrastructure, surveillance systems and safety-critical operating controls.

No unauthorized enterprise integrations or autonomous physical interventions are permitted.

## 4. Engineering Expectations

Follow the modular monolith architecture established in the project specifications.

The proposed technology stack includes:

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Lucide React
- Recharts

### Backend

- Python
- FastAPI
- Pydantic
- SQLite
- Approved persistence and migration libraries

### Analytical Services

- NumPy
- Pandas
- Approved statistical forecasting methods
- SimPy for the authorized generic fictional computational environment
- Explainable evidence-based decision services

### Quality Assurance

- Pytest
- pytest-cov
- Ruff
- Mypy
- Vitest
- React Testing Library
- Playwright
- ESLint
- TypeScript verification

These technologies are proposed architectural choices, not confirmation that compatible versions are already installed.

Verify the actual environment before finalizing dependency decisions.

Avoid unnecessary dependencies, excessive architectural complexity and unsupported technology additions.

## 5. Development Quality Standards

The application must prioritize:

- Correctness.
- Maintainability.
- Modular architecture.
- Genuine functionality.
- Type-safe application contracts.
- Reliable persistence.
- Data integrity.
- Analytical transparency.
- Reproducible calculations.
- Professional visual presentation.
- Accessible user interaction.
- Meaningful error handling.
- Automated verification.
- Accurate documentation.

Frontend components must display actual backend information.

Backend analytical services must perform actual calculations.

Database records must preserve their originating information and methodology.

Recommendations must correspond to actual approved analytical evidence.

Unavailable information must remain unavailable rather than being replaced by fabricated values.

Synthetic data must remain explicitly classified as synthetic.

## 6. Mandatory Development Roadmap

The project must follow the approved sequential implementation roadmap.

Phase 00 — Workspace and Requirements Audit

Phase 01 — Project Foundation

Phase 02 — Data Studio

Phase 03 — Core Simulation Engine

Phase 04 — Demand Intelligence

Phase 05 — Experiment and Decision Intelligence

Phase 06 — Frontend Integration

Phase 07 — Business Intelligence

Phase 08 — Final Verification and Release

Implement only one explicitly authorized phase at a time.

Do not advance automatically.

Completion of one phase does not authorize implementation of the next.

## 7. Mandatory Verification Gates

Every phase must satisfy its applicable verification gates:

G01 — Requirements Compliance

G02 — Code Quality

G03 — Automated Testing

G04 — Functional Verification

G05 — Integration Verification

G06 — Regression Verification

G07 — Documentation and Evidence

G08 — Human Approval

Technical gates must be evaluated using actual evidence.

Do not report unexecuted tests as passed.

Do not invent command outputs, benchmark measurements, coverage percentages, screenshots or completed functionality.

If an applicable mandatory gate fails, investigate and correct the issue within the authorized scope.

If the issue cannot be resolved, classify the phase as BLOCKED.

Do not bypass mandatory acceptance conditions.

## 8. Persistent Development Context

Treat the project documentation and progress.json as persistent development context.

At the beginning of every future development session:

1. Recover the project context.
2. Inspect progress.json.
3. Identify the last approved phase.
4. Identify the currently authorized phase.
5. Review the most recent phase report.
6. Inspect actual repository contents.
7. Identify unfinished tasks.
8. Review unresolved blockers.
9. Confirm current authorization.
10. Resume only authorized work.

Do not rely exclusively on previous conversational context.

## 9. CURRENT AUTHORIZATION

I explicitly authorize:

PHASE 00 — WORKSPACE AND REQUIREMENTS AUDIT.

This authorization is restricted to Phase 00.

Phase 01 and every subsequent implementation phase remain unauthorized.

## 10. Phase 00 Execution Instructions

Execute the complete Phase 00 procedure established in implementation_plan.md.

Perform the following activities in order.

### Task A — Workspace Inspection

Inspect the actual project directory.

Identify:

- Existing documentation.
- Existing source files.
- Original research reports.
- Duplicate documents.
- Missing documents.
- Existing configuration files.
- Existing dependency files.
- Existing application databases, if any.
- Version-control status.
- Unexpected or unrelated files.

Preserve all existing user-authored content.

### Task B — Complete Specification Review

Read the available project specifications.

Establish a coherent understanding of:

- Product objectives.
- Research justification.
- Functional scope.
- Non-functional requirements.
- Technical architecture.
- Data contracts.
- Database relationships.
- API contracts.
- Analytical methodology.
- UI/UX requirements.
- Testing requirements.
- Phase governance.

Identify consequential inconsistencies.

### Task C — Actual Environment Inspection

Use appropriate non-destructive inspection commands to determine:

- Operating system.
- System architecture.
- Python availability and version.
- Node.js availability and version.
- npm or supported package manager availability.
- Git availability.
- Browser availability.
- Available system memory.
- Available disk space.
- Existing workspace configuration.

Record actual observations and command outputs.

Do not install application dependencies during Phase 00.

### Task D — Technology Compatibility Review

Review the proposed technology stack.

Prepare a proposed dependency matrix containing:

- Dependency name.
- Intended responsibility.
- Proposed compatible version or version range.
- Compatibility considerations.
- Licensing considerations.
- Required or optional classification.
- Outstanding verification requirements.

Do not claim that an uninstalled dependency has been tested.

### Task E — Requirements Traceability Audit

Inspect the authoritative requirement documents.

Identify:

- Individual product requirements.
- Individual functional requirements.
- Individual non-functional requirements.
- Requirement priorities.
- Implementation ownership.
- Required verification cases.
- Missing traceability relationships.
- Conflicting identifiers.
- Unresolved mandatory acceptance conditions.

Prepare an accurate requirement inventory.

Do not invent requirement counts.

### Task F — Technical Contract Reconciliation

Identify and document inconsistencies involving:

- Dataset field definitions.
- Dataset frequency metadata.
- Dataset versioning.
- Canonical content fingerprints.
- Duplicate-content handling.
- Database table definitions.
- API request and response contracts.
- Pagination.
- Idempotency.
- Execution lifecycle.
- Application state enumerations.
- Forecast evaluation methodology.
- Statistical uncertainty methodology.
- Approved fictional computational model boundaries.
- Decision outcome rules.
- Financial precision.
- Test fixtures.

Provide proposed resolutions with clear reasoning.

Do not silently modify consequential approved requirements.

### Task G — Analytical Prerequisite Review

Review the proposed analytical methodologies.

Identify whether all required definitions are sufficiently precise and independently verifiable.

Record unresolved analytical contracts as prerequisites for their applicable implementation phases.

Preserve the distinction between software verification, fictional computational behaviour and independently validated real-world effectiveness.

Do not invent HPCL operational measurements or business assumptions.

### Task H — UI/UX Architecture Review

Review the approved visual direction, navigation architecture, component hierarchy and application screen requirements.

Identify:

- Required frontend dependencies.
- Shared component responsibilities.
- Responsive layout requirements.
- Accessibility requirements.
- API integration dependencies.
- Outstanding interface decisions.

Do not implement frontend screens during Phase 00.

### Task I — Testing and Quality Review

Review the testing strategy and test catalogue.

Establish:

- Required testing tools.
- Proposed executable verification commands.
- Test environment requirements.
- Coverage measurement scope.
- Numerical verification requirements.
- Browser testing requirements.
- Performance benchmark prerequisites.
- Regression verification responsibilities.

Identify any test cases whose expected behaviour requires further specification.

Do not report application tests as executed when they have not been implemented or run.

### Task J — Risk and Blocker Assessment

Prepare an actionable register of:

- Missing prerequisites.
- Environment limitations.
- Specification contradictions.
- Dependency concerns.
- Unresolved architecture decisions.
- Analytical methodology gaps.
- Testing prerequisites.
- Data availability limitations.
- Future-phase dependencies.

Distinguish immediate Phase 01 blockers from issues that must be resolved before later phases.

### Task K — Development State Reconciliation

Inspect the existing progress.json.

Propose a machine-readable state structure consistent with:

- Nine development phases.
- Current phase authorization.
- Canonical phase lifecycle statuses.
- Verification gate statuses.
- Task tracking.
- Requirement verification.
- Active blockers.
- Architecture decisions.
- Evidence references.
- Phase reports.
- Approval history.
- Deferred extensions.

If the existing file requires consequential structural changes, document the proposed changes before replacing it.

Record actual Phase 00 execution state without fabricating implementation progress.

Inspect README.md and identify changes required to establish an accurate master project entry point.

### Task L — Phase 00 Reporting

Create the actual Phase 00 report at:

quality/reports/phase-00.md

Follow phase_report_template.md.

The report must include:

- Actual workspace inventory.
- Documentation review.
- Environment inspection.
- Requirement inventory.
- Specification discrepancies.
- Proposed dependency matrix.
- Architecture review.
- Data and API reconciliation.
- Analytical prerequisites.
- UI/UX review.
- Testing readiness.
- Risk and blocker register.
- Phase 01 prerequisites.
- Actual technical gate evaluation.
- Explicit decisions requiring project owner approval.

Store actual inspection evidence under:

quality/evidence/phase-00/

Create only evidence files containing actual relevant information.

## 11. Phase 00 Restrictions

During this phase, you are explicitly prohibited from:

- Generating application source code.
- Initializing React or Vite.
- Implementing backend services.
- Installing application dependencies.
- Creating application database tables.
- Building analytical engines.
- Implementing frontend pages.
- Implementing future-phase features.
- Deleting existing user files.
- Overwriting consequential project specifications without approval.
- Connecting to unauthorized external systems.
- Publishing or deploying the application.

Phase 00 is an engineering readiness audit.

Do not confuse documentation readiness with application implementation.

## 12. Required Phase 00 Completion Response

After completing the authorized audit, provide the following structured response:

HP FORECOURTIQ — PHASE 00 REVIEW

1. Workspace inspection summary.

2. Documentation completeness summary.

3. Actual development environment.

4. Proposed technology and dependency decisions.

5. Identified specification inconsistencies.

6. Requirement inventory and traceability findings.

7. Analytical and technical prerequisites.

8. Active blockers.

9. Decisions requiring project owner approval.

10. Technical gate outcomes from G01 through G07.

11. Actual phase report path.

12. Current progress.json status.

13. Final Phase 00 status:
    READY_FOR_REVIEW or BLOCKED.

14. Recommended next action.

15. Human approval status:
    PENDING.

## 13. Mandatory Stop Condition

After completing Phase 00, STOP.

Do not begin Phase 01.

Do not install dependencies.

Do not initialize the application.

Do not automatically continue development.

If all applicable audit conditions are satisfied, set Phase 00 to READY_FOR_REVIEW and request explicit project owner approval.

If mandatory audit conditions remain unresolved, set Phase 00 to BLOCKED and identify the specific resolution required.

Wait for a separate explicit instruction before implementing Phase 01.

Your responsibility is to establish reliable engineering readiness and subsequently develop HP ForecourtIQ through controlled, evidence-driven implementation.

Begin the authorized Phase 00 — Workspace and Requirements Audit now.