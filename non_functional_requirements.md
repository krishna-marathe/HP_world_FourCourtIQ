# HP ForecourtIQ — Non-Functional Requirements Specification

## Document Information

| Attribute | Value |
|---|---|
| Product | HP ForecourtIQ |
| Document | Non-Functional Requirements Specification |
| Abbreviation | NFR |
| Version | 2.0 |
| Product Category | Enterprise Retail Decision Intelligence |
| Architecture | Full-stack modular web application |
| Status | Proposed engineering specification |
| Primary References | product_requirements.md, functional_requirements.md |
| Development Environment | Google Antigravity |

---

# 1. Document Purpose

This document establishes the measurable engineering quality requirements for HP ForecourtIQ.

Functional requirements define what the application must accomplish.

Non-functional requirements define the quality, reliability, performance, security and maintainability standards under which those capabilities must operate.

The application must be evaluated as an integrated software product rather than as a collection of independently working components.

All applicable mandatory non-functional requirements must be verified before release acceptance.

The development agent must not consider a feature complete solely because its primary functionality executes successfully.

---

# 2. Requirement Identification

Non-functional requirements use the following identification convention:

NFR-[CATEGORY]-[NUMBER]

Requirement categories:

- PER — Performance
- REL — Reliability
- AVL — Availability
- SCL — Scalability
- SEC — Application Security
- PRV — Privacy
- DAT — Data Integrity
- ANA — Analytical Correctness
- REP — Reproducibility
- USA — Usability
- ACC — Accessibility
- RES — Responsive Design
- MNT — Maintainability
- TST — Testability
- CMP — Compatibility
- OBS — Observability
- DEP — Deployment and Portability
- DOC — Documentation
- GOV — Engineering Governance

Each requirement must be associated with appropriate verification procedures and recorded evidence.

Numerical thresholds established in this document are proposed engineering acceptance targets.

They are not verified HPCL enterprise service-level agreements.

---

# 3. Reference Operating Environment

## NFR-ENV-001 — Local Execution Environment

The initial application must support independent local execution.

Proposed reference environment:

- Modern 64-bit desktop or laptop.
- Minimum 8 GB available system memory.
- Recommended 16 GB system memory.
- Four or more logical CPU cores.
- Supported desktop operating system.
- Python and Node.js versions verified during Phase 00.
- Supported modern web browser.
- Local SQLite database.
- No dedicated GPU requirement.

The workspace audit must record the actual available environment.

Performance measurements must identify the hardware and software environment used during verification.

## NFR-ENV-002 — External Service Independence

Core application workflows must not require paid external APIs, cloud inference services or unauthorized enterprise integrations.

After required dependencies have been installed, the core application must be capable of operating locally.

External dependencies introduced in future phases require documented justification and approval.

## NFR-ENV-003 — Environment Transparency

The development team must record:

- Operating system.
- Python version.
- Node.js version.
- Browser version.
- Relevant dependency versions.
- Available hardware resources.
- Application version.
- Analytical methodology version.

Performance measurements from different environments must not be represented as directly equivalent without appropriate qualification.

---

# 4. Performance Requirements

Performance targets apply to the documented local reference environment and approved fictional aggregate datasets.

They must be measured rather than assumed.

## NFR-PER-001 — Application Startup

**Priority:** P0

The application should initialize within a reasonable time under normal local operating conditions.

**Proposed acceptance target:** Backend initialization within 10 seconds, excluding dependency installation and database recovery operations.

**Verification:**

Record startup duration across at least five clean application launches.

Report minimum, median and maximum observed duration.

## NFR-PER-002 — Initial Interface Rendering

**Priority:** P0

The application shell should become usable promptly after startup.

**Proposed acceptance target:** Main application content visible and interactive within three seconds under normal local browser conditions.

**Verification:**

Measure through browser performance tooling.

Do not include fictional loading indicators introduced solely for visual effect.

## NFR-PER-003 — Standard API Responsiveness

**Priority:** P0

Non-computational API requests should return promptly.

Applicable requests include:

- Health information.
- Dataset catalogue retrieval.
- Record metadata retrieval.
- Stored result retrieval.
- Supported application configuration retrieval.

**Proposed acceptance target:** P95 response time below 500 milliseconds for documented reference test conditions.

Computationally intensive operations must be measured separately.

## NFR-PER-004 — Dataset Import Responsiveness

**Priority:** P0

Supported aggregate CSV files must be validated and imported without unnecessarily blocking the application interface.

**Proposed reference workload:** 10,000 fictional aggregate records.

**Proposed acceptance target:** Validation and persistence completed within five seconds under the reference environment.

The exact maximum supported file size and record count must be defined in data_specification.md.

## NFR-PER-005 — Historical Analytics Responsiveness

**Priority:** P0

Historical summary calculations must complete within a reasonable interactive duration.

**Proposed acceptance target:** Supported historical summaries calculated and returned within two seconds for the reference dataset.

## NFR-PER-006 — Forecasting Responsiveness

**Priority:** P0

Supported forecasting and evaluation operations must complete without unreasonable delays.

**Proposed acceptance target:** Baseline and approved lightweight forecasting evaluation completed within five seconds for the reference dataset.

Advanced optional forecasting methods must have independently documented performance expectations.

## NFR-PER-007 — Computational Experiment Responsiveness

**Priority:** P0

Abstract analytical experiments must execute within practical interactive limits for the approved fictional workloads.

The development team must define and record reference experiment configurations for performance testing.

The application must communicate actual execution status while calculations are in progress.

Computational complexity must be bounded to prevent accidental resource exhaustion.

Exact workload limits must be established through controlled software benchmarks rather than inferred from actual fuel retail operations.

## NFR-PER-008 — User Interface Responsiveness

**Priority:** P0

Long-running analytical operations must not unnecessarily freeze unrelated interface interactions.

The application must display meaningful execution states.

Repeated submissions must be controlled to avoid unintended duplicate operations.

If an operation cannot complete, the interface must provide appropriate feedback.

## NFR-PER-009 — Large Table Rendering

**Priority:** P0

The application must avoid rendering excessively large datasets as a single unrestricted browser table.

Use appropriate techniques such as:

- Pagination.
- Controlled record previews.
- Server-side filtering where justified.
- Bounded client-side rendering.

The implementation must preserve accurate record counts.

## NFR-PER-010 — Chart Rendering Efficiency

**Priority:** P0

Analytical charts must render efficiently for supported dataset sizes.

Avoid unnecessary component updates and excessive visual elements.

If aggregation is used for presentation, the application must disclose the aggregation level.

Display optimization must not silently change the underlying analytical calculations.

## NFR-PER-011 — Memory Management

**Priority:** P0

The application must avoid unbounded memory growth during repeated supported operations.

Verify memory behaviour during:

- Repeated dataset retrieval.
- Repeated forecasting.
- Repeated fictional experiment execution.
- Navigation between analytical pages.
- Application result retrieval.

Investigate sustained memory growth before approving the affected phase.

## NFR-PER-012 — Performance Measurement Integrity

**Priority:** P0

Every formal performance result must include:

- Workload description.
- Dataset size.
- Execution environment.
- Application version.
- Measurement method.
- Number of measurements.
- Observed result.
- Known limitations.

Do not report a performance target as achieved until measured.

---

# 5. Reliability Requirements

## NFR-REL-001 — Deterministic Business Logic

**Priority:** P0

Non-stochastic application calculations must produce consistent results for equivalent supported inputs.

Repeated execution must not introduce arbitrary changes.

## NFR-REL-002 — Failure Isolation

**Priority:** P0

Failure of an individual analytical operation must not unnecessarily corrupt unrelated application records.

For example, an unsuccessful forecast must not invalidate a previously accepted dataset.

## NFR-REL-003 — Transactional Persistence

**Priority:** P0

Related database changes must be handled through appropriate transactions where atomicity is required.

A partially completed persistence operation must not be represented as successful.

## NFR-REL-004 — Application Restart Recovery

**Priority:** P0

Successfully persisted datasets, forecasts, experiments and recommendations must remain accessible following a normal application restart.

The application must not depend exclusively on temporary frontend state.

## NFR-REL-005 — Duplicate Operation Prevention

**Priority:** P0

Repeated clicks or repeated requests must not unintentionally create duplicate completed analytical records.

Relevant submission controls and backend safeguards must be implemented.

## NFR-REL-006 — Configuration Validation

**Priority:** P0

Invalid application configuration must be detected before it causes misleading analytical behaviour.

Configuration errors must identify the affected setting without exposing secrets.

## NFR-REL-007 — Failed Operation Recovery

**Priority:** P0

Users must be able to retry appropriate failed operations after correcting the underlying issue.

A retry must preserve previously valid records.

## NFR-REL-008 — Dependency Failure Handling

**Priority:** P0

When a required application component becomes unavailable, the system must:

- Identify the affected operation.
- Prevent misleading success states.
- Preserve available historical records.
- Provide an appropriate recovery action.
- Record relevant diagnostic information.

## NFR-REL-009 — Historical Record Stability

**Priority:** P0

Historical analytical records must remain associated with the dataset, assumptions and methodology originally used.

Changes to current application selections must not silently change stored historical results.

## NFR-REL-010 — Numerical Failure Handling

**Priority:** P0

Numerical errors, invalid values and unavailable calculations must be detected and handled explicitly.

The application must not expose invalid numeric values as meaningful business indicators.

## NFR-REL-011 — Critical Defect Acceptance

**Priority:** P0

No unresolved critical defect may remain at phase approval or core release acceptance.

Critical defects include:

- Data corruption.
- Incorrect core analytical results.
- Misleading recommendations.
- Unauthorized information exposure.
- Failure of mandatory end-to-end workflows.
- Fabricated or inconsistent application results.

---

# 6. Availability Requirements

## NFR-AVL-001 — Local Service Health

**Priority:** P0

Provide a supported mechanism for identifying whether required application services are available.

The health response must reflect actual application status.

It must not expose confidential environment information.

## NFR-AVL-002 — Graceful Unavailability

**Priority:** P0

When the backend or a required analytical service is unavailable, the frontend must communicate the condition accurately.

The application must not display fictional successful responses.

## NFR-AVL-003 — Independent Application Operation

**Priority:** P0

Core functionality must not depend on unrelated external services.

The initial local application does not require enterprise cloud availability commitments.

## NFR-AVL-004 — Availability Claim Restrictions

**Priority:** P0

Do not claim enterprise uptime percentages, high-availability infrastructure or production service-level guarantees without measured evidence and corresponding architecture.

---

# 7. Scalability Requirements

## NFR-SCL-001 — Modular Growth

**Priority:** P0

Application architecture must permit independently maintainable analytical modules.

Additional approved features should not require unnecessary restructuring of unrelated components.

## NFR-SCL-002 — Dataset Growth

**Priority:** P0

Supported dataset handling must accommodate the documented reference workload without requiring changes to core application architecture.

Larger workload support must be evaluated through controlled software benchmarks.

## NFR-SCL-003 — Bounded Computational Workloads

**Priority:** P0

Analytical operations must enforce documented software-level workload limits.

Unsupported or excessively large requests must be rejected with meaningful validation feedback.

These limits must be based on computational resources and software behaviour.

They must not be presented as actual retail outlet operating requirements.

## NFR-SCL-004 — Persistence Extensibility

**Priority:** P0

Persistence access should remain separated from analytical and presentation responsibilities.

Future migration to another approved relational database should remain technically feasible.

Database portability must not be claimed as verified until migration tests have been performed.

## NFR-SCL-005 — Optional Module Isolation

**Priority:** P0

Optional modules must not introduce unnecessary dependencies into the essential application workflow.

Deferring NetworkFlow or another optional feature must not prevent the core application from operating.

## NFR-SCL-006 — Scalability Evidence

**Priority:** P0

All scalability claims must identify the actual tested workload and environment.

Testing a local application with fictional aggregate datasets does not independently establish nationwide enterprise deployment readiness.

---

# 8. Application Security Requirements

## NFR-SEC-001 — Server-Side Validation

**Priority:** P0

Every backend interface must independently validate supported inputs.

Frontend validation must not be treated as a security boundary.

## NFR-SEC-002 — Secret Management

**Priority:** P0

Do not store credentials, access tokens, passwords or private keys directly in source code.

Use approved environment-based configuration where secrets are necessary.

Actual environment files containing secrets must not be committed to version control.

## NFR-SEC-003 — Local Network Exposure

**Priority:** P0

The initial application should use local-only service exposure by default.

Any external network exposure requires explicit configuration and review.

The application must not be publicly deployed automatically.

## NFR-SEC-004 — Database Query Safety

**Priority:** P0

Database operations must use appropriate parameterized queries or validated persistence mechanisms.

Untrusted input must not be directly concatenated into database commands.

## NFR-SEC-005 — File Import Restrictions

**Priority:** P0

File import must enforce:

- Approved file formats.
- Documented size limits.
- Supported encoding.
- Required schema.
- Valid field structures.
- Safe application-managed storage behaviour.

Imported content must be treated as data, not executable instructions.

## NFR-SEC-006 — Error Information Protection

**Priority:** P0

User-facing error responses must not expose unnecessary:

- Stack traces.
- Database connection details.
- Secret configuration values.
- Internal filesystem paths.
- Sensitive record contents.

Detailed diagnostics may be maintained locally where appropriate.

## NFR-SEC-007 — Browser Security Practices

**Priority:** P0

The frontend must use established safe application-rendering practices.

Untrusted imported content must not be interpreted as executable markup or scripts.

Avoid unnecessary use of unsafe rendering mechanisms.

## NFR-SEC-008 — Cross-Origin Configuration

**Priority:** P0

Configure cross-origin access according to the approved application architecture.

Avoid unrestricted cross-origin permissions unless an explicitly justified development requirement exists.

Development configuration must remain distinguishable from any future deployment configuration.

## NFR-SEC-009 — Dependency Security

**Priority:** P0

Review relevant dependency security findings before release acceptance.

Record:

- Dependency name.
- Installed version.
- Relevant reported issue.
- Applicability.
- Proposed mitigation.
- Resolution status.

Unresolved relevant high-severity findings must receive documented review before release approval.

## NFR-SEC-010 — Authorization Boundary

**Priority:** P0

The initial local application must not imply that complete enterprise authentication or authorization has been implemented unless those capabilities exist and are verified.

If future multi-user access is authorized, authentication and authorization requirements must be separately specified.

## NFR-SEC-011 — No Automatic External Actions

**Priority:** P0

The application must not autonomously:

- Publish project data.
- Deploy external services.
- Connect to unauthorized enterprise systems.
- Execute real-world operational interventions.
- Control physical equipment.
- Transfer application records to third parties.

## NFR-SEC-012 — Security Verification

**Priority:** P0

Verify applicable security requirements through controlled application testing.

Testing must remain restricted to the authorized local software workspace and its own application interfaces.

Do not perform unauthorized testing against third-party or HPCL systems.

---

# 9. Privacy Requirements

## NFR-PRV-001 — Data Minimization

**Priority:** P0

Collect and process only the aggregate information necessary for approved analytical functionality.

Do not introduce unnecessary customer-identifying fields.

## NFR-PRV-002 — Prohibited Information Categories

**Priority:** P0

The application must not require:

- Customer names.
- Phone numbers.
- Email addresses.
- Vehicle registration numbers.
- Payment credentials.
- Biometric information.
- Surveillance recordings.
- Precise facility information.
- Sensitive operational configurations.

## NFR-PRV-003 — Anonymous Analytical Entities

**Priority:** P0

Analytical entities used for synthetic datasets and aggregate comparisons must use anonymous identifiers.

NetworkFlow must remain independent of named or geographically identifiable facility records.

## NFR-PRV-004 — Import Privacy Validation

**Priority:** P0

Supported dataset schemas must restrict accepted information categories.

Unexpected identifying or sensitive columns must be rejected.

Schema validation does not independently guarantee complete anonymization; approved data handling remains necessary.

## NFR-PRV-005 — Source Classification

**Priority:** P0

Every accepted dataset must maintain a visible source classification.

Synthetic data must never be automatically relabelled as verified observed information.

## NFR-PRV-006 — Local Data Storage

**Priority:** P0

Application datasets and analytical records should remain within the approved application storage environment.

No automatic external upload is permitted.

## NFR-PRV-007 — Privacy-Preserving Logging

**Priority:** P0

Logs must not unnecessarily contain raw imported records or sensitive content.

Diagnostic messages should use appropriate identifiers and summarized information.

## NFR-PRV-008 — Export Transparency

**Priority:** P0 for implemented export features.

Exported analytical information must preserve source classifications and relevant assumptions.

Exports must not include unrelated information.

## NFR-PRV-009 — Data Retention

**Priority:** P1

Document how application datasets and analytical records are retained.

Any supported deletion or cleanup functionality must preserve application integrity and provide appropriate user confirmation.

---

# 10. Data Integrity Requirements

## NFR-DAT-001 — Schema Consistency

**Priority:** P0

Accepted application records must conform to the approved schema version.

Unsupported schema versions must not be silently interpreted using incompatible definitions.

## NFR-DAT-002 — Referential Integrity

**Priority:** P0

Relationships between datasets, forecasts, experiments, recommendations and financial calculations must remain valid.

Dependent records must not silently reference nonexistent parent records.

## NFR-DAT-003 — Record Identity

**Priority:** P0

Persisted analytical records must maintain unique identifiers.

Identifiers must remain stable throughout supported application operations.

## NFR-DAT-004 — Dataset Versioning

**Priority:** P0

Historical analytical records must retain the version of their originating dataset.

Changes to a dataset must not invalidate the interpretation of existing historical results.

## NFR-DAT-005 — Measurement Unit Consistency

**Priority:** P0

Every analytical measurement must use its documented unit.

Unit conversions must be explicit, correct and independently tested.

## NFR-DAT-006 — Missing Value Integrity

**Priority:** P0

Distinguish valid zero values from missing, undefined, unavailable and not-applicable values.

Do not silently replace unavailable values with zero.

## NFR-DAT-007 — Timestamp Consistency

**Priority:** P0

Persist timestamps using a documented and consistent convention.

Presentation-layer formatting must not alter the meaning of stored timestamps.

## NFR-DAT-008 — Duplicate Record Handling

**Priority:** P0

Define and enforce a consistent policy for duplicate dataset and analytical records.

The application must not silently merge incompatible records.

## NFR-DAT-009 — Atomic Analytical Results

**Priority:** P0

A completed analytical record must contain all mandatory result categories.

Incomplete analytical results must not be represented as fully completed experiments.

## NFR-DAT-010 — Export Consistency

**Priority:** P0 for implemented exports.

Exported records must match their originating persisted results.

Relevant units, identifiers, provenance and methodology information must remain available.

## NFR-DAT-011 — Database Migration Safety

**Priority:** P0

Changes to persistent structures must follow a documented migration strategy.

Previously valid application records must not be destroyed or silently corrupted.

Destructive migration operations require explicit approval.

---

# 11. Analytical Correctness Requirements

Analytical correctness is a critical product quality dimension.

A visually functional application is unacceptable if its calculations are incorrect or misleading.

## NFR-ANA-001 — Computational Origin

**Priority:** P0

Every significant analytical result must originate from an implemented calculation or a corresponding persisted computational result.

Hardcoded analytical outcomes are prohibited.

## NFR-ANA-002 — Mathematical Verification

**Priority:** P0

Core analytical calculations must be verified against controlled fictional inputs with independently established expected results.

## NFR-ANA-003 — Baseline Forecast Evaluation

**Priority:** P0

Supported forecasting methods must be evaluated against the approved baseline methodology.

The application must not claim that an advanced method is superior without compatible evaluation evidence.

## NFR-ANA-004 — Temporal Evaluation Integrity

**Priority:** P0

Forecast evaluation must preserve chronological information boundaries.

Future observations must not improperly influence historical evaluation predictions.

## NFR-ANA-005 — Numerical Precision

**Priority:** P0

Analytical calculations must preserve appropriate numerical precision.

Rounding should normally occur at presentation boundaries rather than prematurely during intermediate calculations.

Numerical tolerances must be defined in the relevant analytical specification and tests.

## NFR-ANA-006 — Invalid Numerical Values

**Priority:** P0

Non-finite, mathematically undefined or otherwise unsupported numerical results must be detected.

The application must communicate unavailability or error rather than display misleading values.

## NFR-ANA-007 — Comparable Experiment Conditions

**Priority:** P0

Comparative fictional experiments must follow consistent analytical assumptions and compatible methodology.

Material differences must remain visible.

## NFR-ANA-008 — Recommendation Integrity

**Priority:** P0

Every recommendation must correspond to actual calculated evidence and the approved evaluation methodology.

The system must not force a favourable outcome.

## NFR-ANA-009 — Uncertainty Integrity

**Priority:** P0

Uncertainty information must originate from a documented and implemented methodology.

The application must not fabricate confidence values or represent statistical estimates as guaranteed outcomes.

## NFR-ANA-010 — Financial Calculation Integrity

**Priority:** P0 when RevenueGuard is implemented.

Financial outputs must:

- Originate from approved analytical results.
- Use explicitly supplied economic assumptions.
- Preserve the relevant financial interpretation.
- Remain labelled illustrative.
- Avoid unsupported claims of actual profitability.

## NFR-ANA-011 — Analytical Boundary

**Priority:** P0

Computational experimentation must remain restricted to fictional or generic customer-service models.

The analytical engine must not model sensitive physical fuel infrastructure, equipment behaviour, safety systems or real facility vulnerabilities.

## NFR-ANA-012 — Real-World Validation Boundary

**Priority:** P0

Successful software and analytical testing must not be represented as independently established real-world operational effectiveness.

Any such claim requires separate supporting evidence.

---

# 12. Reproducibility Requirements

## NFR-REP-001 — Dataset Generation Reproducibility

**Priority:** P0

Supported synthetic dataset generation must preserve the configuration and version information required to reproduce equivalent contents.

## NFR-REP-002 — Experiment Configuration Preservation

**Priority:** P0

Each completed experiment must retain the configuration required to interpret and reproduce its analytical results.

## NFR-REP-003 — Randomness Metadata

**Priority:** P0

Where controlled computational randomness is used, the application must retain the necessary reproducibility metadata.

The exact implementation belongs in analytics_engine.md.

## NFR-REP-004 — Methodology Versioning

**Priority:** P0

Forecasting, analytical experimentation and decision methodologies must have identifiable versions.

Historical results must remain associated with the methodology used during their creation.

## NFR-REP-005 — Dependency Reproducibility

**Priority:** P0

Dependency versions must be reproducibly specified.

Changes to analytical dependencies that could affect results must be documented and verified.

## NFR-REP-006 — Reproduction Verification

**Priority:** P0

Re-execute supported controlled analytical workloads under equivalent documented conditions.

Compare the resulting analytical outputs using approved comparison rules.

Non-computational metadata such as execution timestamps may differ without invalidating computational reproducibility.

## NFR-REP-007 — Result Provenance

**Priority:** P0

The application must preserve links between calculated results and their originating inputs.

Users must be able to inspect sufficient provenance to understand analytical conclusions.

## NFR-REP-008 — Reproducibility Limitation

**Priority:** P0

Do not guarantee identical computational behaviour across different dependency versions, operating systems or hardware environments unless verified.

---

# 13. Usability Requirements

## NFR-USA-001 — Consistent Navigation

**Priority:** P0

All implemented pages must use consistent navigation patterns.

Users must be able to identify their current application location.

## NFR-USA-002 — Understandable User Workflows

**Priority:** P0

Users must be able to complete the supported core workflow without manually modifying application source code or internal database records.

## NFR-USA-003 — Meaningful Terminology

**Priority:** P0

Use consistent professional product terminology.

Analytical labels must reflect their actual meaning.

Avoid competition-oriented or superficial presentation language.

## NFR-USA-004 — Functional Control Labels

**Priority:** P0

Buttons, inputs and navigation actions must communicate their purpose clearly.

Completed features must not contain misleading or non-functional controls.

## NFR-USA-005 — Input Assistance

**Priority:** P0

Required input formats and restrictions must be communicated before submission where practical.

Validation messages must identify the relevant correction.

## NFR-USA-006 — Loading Feedback

**Priority:** P0

Actual long-running operations must provide meaningful execution feedback.

Do not use fabricated progress percentages.

When precise progress cannot be established, use an indeterminate execution indicator.

## NFR-USA-007 — Empty State Guidance

**Priority:** P0

Empty application states must explain why information is unavailable and identify an appropriate next action.

## NFR-USA-008 — Error Recovery

**Priority:** P0

Users must receive understandable recovery guidance for supported recoverable errors.

Avoid generic failure messages when the relevant issue is known.

## NFR-USA-009 — Analytical Readability

**Priority:** P0

Charts, tables and analytical summaries must display:

- Meaningful labels.
- Appropriate units.
- Consistent formatting.
- Relevant source classifications.
- Understandable limitations.

## NFR-USA-010 — Confirmation for Destructive Actions

**Priority:** P0 where destructive actions exist.

Actions that remove or overwrite persistent information must require appropriate confirmation.

Users must understand the consequences before confirming.

## NFR-USA-011 — User Workflow Verification

**Priority:** P0

Verify the complete supported application workflow through actual browser interaction.

Record the executed steps and observed results.

A successful API test alone does not establish user-facing usability.

---

# 14. Accessibility Requirements

The product should follow applicable WCAG 2.2 Level AA accessibility principles for its supported user interfaces.

Formal conformance must not be claimed without an appropriate accessibility assessment.

## NFR-ACC-001 — Keyboard Navigation

**Priority:** P0

Supported interactive controls must be accessible through appropriate keyboard navigation.

Users must be able to reach essential application actions without relying exclusively on pointer input.

## NFR-ACC-002 — Visible Focus

**Priority:** P0

Keyboard-focused interactive components must provide a visible focus indicator.

Focus indicators must not be removed solely for visual styling.

## NFR-ACC-003 — Text Contrast

**Priority:** P0

Normal text should meet an appropriate contrast ratio of at least 4.5:1.

Large text should meet at least 3:1 where applicable under the selected accessibility standard.

## NFR-ACC-004 — Non-Colour Communication

**Priority:** P0

Important application states and analytical differences must not be communicated exclusively through colour.

Use appropriate text, symbols, labels or additional visual distinctions.

## NFR-ACC-005 — Form Accessibility

**Priority:** P0

Input fields must have meaningful labels.

Required fields and validation errors must remain understandable.

## NFR-ACC-006 — Semantic Structure

**Priority:** P0

Use appropriate headings, landmarks, tables and interactive element semantics.

Do not replace native interaction semantics with inaccessible custom elements without justification.

## NFR-ACC-007 — Accessible Analytical Information

**Priority:** P0

Important chart information must remain available through suitable text summaries, data tables or other accessible representations.

## NFR-ACC-008 — Dynamic Status Communication

**Priority:** P0

Important asynchronous operation states should be communicated appropriately to assistive technologies where applicable.

## NFR-ACC-009 — Reduced Motion

**Priority:** P1

Avoid unnecessary animations.

Respect reduced-motion preferences where supported.

## NFR-ACC-010 — Accessibility Verification

**Priority:** P0

Execute applicable automated accessibility checks and manual keyboard verification.

Automated checks alone must not be described as complete accessibility certification.

Reference:

https://www.w3.org/TR/WCAG22/

---

# 15. Responsive Design Requirements

## NFR-RES-001 — Desktop Layout

**Priority:** P0

The application must support conventional desktop browser layouts.

Primary analytical workflows should remain usable at the reference desktop viewport.

**Proposed verification width:** 1440 pixels.

## NFR-RES-002 — Laptop Layout

**Priority:** P0

The application must support typical laptop viewport widths without losing essential controls or analytical information.

**Proposed verification width:** 1280 pixels.

## NFR-RES-003 — Tablet Layout

**Priority:** P0

The application must remain usable at supported tablet widths.

Navigation and content layouts may adapt appropriately.

**Proposed verification width:** 768 pixels.

## NFR-RES-004 — Mobile Layout

**Priority:** P0

Core navigation, forms and analytical summaries must remain accessible on narrow viewports.

Complex analytical tables may use controlled horizontal scrolling.

**Proposed verification width:** 390 pixels.

## NFR-RES-005 — Page Overflow

**Priority:** P0

Unintended horizontal page overflow is prohibited.

Controlled overflow within designated tables or analytical containers is permitted when necessary.

## NFR-RES-006 — Responsive Chart Behaviour

**Priority:** P0

Charts must resize within their supported containers.

Essential labels and units must remain available.

Provide alternative representations where narrow layouts cannot display complete chart detail effectively.

## NFR-RES-007 — Responsive Verification

**Priority:** P0

Verify implemented core application screens at the documented reference widths.

Record screenshots or equivalent browser evidence for relevant verification cases.

---

# 16. Maintainability Requirements

## NFR-MNT-001 — Modular Architecture

**Priority:** P0

Maintain the approved modular monolith architecture.

Separate presentation, API, application services, analytical logic and persistence responsibilities.

## NFR-MNT-002 — Separation of Business Logic

**Priority:** P0

Core analytical and business calculations must not be duplicated across frontend components.

The backend must remain authoritative for significant analytical outputs.

## NFR-MNT-003 — Typed Interfaces

**Priority:** P0

Use explicit types and validated data contracts where supported.

Avoid unnecessary use of unrestricted types that weaken interface guarantees.

## NFR-MNT-004 — Centralized Configuration

**Priority:** P0

Maintain supported configuration through clearly defined modules.

Do not scatter unexplained configuration values across unrelated files.

## NFR-MNT-005 — Consistent Code Conventions

**Priority:** P0

Apply consistent naming, formatting and project organization.

The exact formatting and linting tools must be established during Phase 01.

## NFR-MNT-006 — Dependency Minimization

**Priority:** P0

Every major dependency must serve an identifiable application requirement.

Avoid overlapping libraries that introduce unnecessary maintenance complexity.

## NFR-MNT-007 — Shared Component Reuse

**Priority:** P0

Reusable interface elements should use consistent shared components where appropriate.

Avoid implementing separate incompatible versions of equivalent controls.

## NFR-MNT-008 — Documentation of Complex Logic

**Priority:** P0

Document non-obvious analytical, persistence and application decisions.

Documentation must explain relevant reasoning and assumptions rather than merely repeat source code.

## NFR-MNT-009 — Architecture Decision Records

**Priority:** P0

Record consequential technical decisions, their rationale, alternatives and affected requirements.

## NFR-MNT-010 — Dead Code Prevention

**Priority:** P0

Do not retain obsolete application paths, unused analytical implementations or non-functional interface components without a documented reason.

## NFR-MNT-011 — Change Isolation

**Priority:** P0

Changes to one module should avoid unnecessary modifications to unrelated modules.

Where cross-module changes are required, document their impact and execute regression verification.

## NFR-MNT-012 — Static Code Verification

**Priority:** P0

Applicable linting, type checking and formatting verification must pass before phase approval.

Do not suppress legitimate errors merely to obtain passing verification results.

---

# 17. Testability Requirements

## NFR-TST-001 — Independently Testable Analytical Services

**Priority:** P0

Core analytical functions must be testable independently of browser rendering and unrelated application components.

## NFR-TST-002 — Controlled Test Fixtures

**Priority:** P0

Maintain deterministic fictional test fixtures for analytical and application verification.

Test fixtures must remain distinguishable from application records.

## NFR-TST-003 — Unit Testing

**Priority:** P0

Implement unit tests for mandatory application logic, data validation and analytical calculations.

## NFR-TST-004 — Integration Testing

**Priority:** P0

Verify interactions between relevant application services and persistence components.

## NFR-TST-005 — API Contract Testing

**Priority:** P0

Verify supported request validation, successful responses, failure responses and relevant response schemas.

## NFR-TST-006 — Frontend Testing

**Priority:** P0

Verify essential interface components, form validation, application states and user interactions.

## NFR-TST-007 — End-to-End Testing

**Priority:** P0

Verify the complete supported analytical workflow through actual application interfaces.

The core end-to-end acceptance workflow must communicate with actual analytical services.

## NFR-TST-008 — Regression Testing

**Priority:** P0

Execute relevant previously approved tests after implementation changes.

Phase progression is prohibited when mandatory regression checks fail.

## NFR-TST-009 — Backend Coverage Target

**Priority:** P0

**Proposed engineering target:** At least 80% line coverage across the approved application backend.

Core analytical and decision modules should target at least 90% line coverage.

Coverage targets must be complemented by meaningful assertions and boundary-condition tests.

Generated code and explicitly justified exclusions must be documented.

## NFR-TST-010 — Failure-Condition Coverage

**Priority:** P0

Mandatory verification must include:

- Invalid inputs.
- Missing records.
- Unsupported configurations.
- Failed analytical operations.
- Persistence failures where testable.
- Backend unavailability.
- Incomplete analytical evidence.

## NFR-TST-011 — Test Isolation

**Priority:** P0

Automated tests must not unintentionally modify normal application records.

Use appropriate isolated databases, temporary storage and controlled fixtures.

## NFR-TST-012 — Test Evidence Integrity

**Priority:** P0

Verification results must originate from actual execution.

Record the command, exit status, test counts, observed results and relevant evidence.

Do not fabricate test output.

## NFR-TST-013 — Flaky Test Handling

**Priority:** P0

Intermittently failing mandatory tests must be investigated.

Repeatedly rerunning an unexplained failing test until it passes does not independently establish correctness.

## NFR-TST-014 — Mandatory Gate Compliance

**Priority:** P0

An applicable mandatory test that fails or cannot be executed blocks the relevant development phase until resolved or formally reviewed.

The agent must not independently weaken verification requirements.

---

# 18. Compatibility Requirements

## NFR-CMP-001 — Browser Compatibility

**Priority:** P0

Support a current stable Chromium-based browser as the primary reference environment.

Additional browser support must be documented according to actual verification.

## NFR-CMP-002 — Operating System Compatibility

**Priority:** P0

The application must run on the operating system approved during the workspace audit.

Cross-platform compatibility must not be claimed until appropriately verified.

## NFR-CMP-003 — Python Compatibility

**Priority:** P0

Select and document a Python version compatible with the approved analytical and backend dependencies.

## NFR-CMP-004 — Node.js Compatibility

**Priority:** P0

Select and document a Node.js version compatible with the approved frontend development tools.

## NFR-CMP-005 — Dependency Version Compatibility

**Priority:** P0

Backend and frontend dependencies must use reproducible compatible version specifications.

Do not automatically upgrade major dependencies during unrelated development phases.

## NFR-CMP-006 — API Version Consistency

**Priority:** P0

Frontend and backend contracts must remain compatible.

Consequential interface changes must update affected consumers, documentation and tests.

## NFR-CMP-007 — Historical Data Compatibility

**Priority:** P0

Changes to application schemas must not silently reinterpret incompatible historical records.

Use appropriate migration or explicit version-handling behaviour.

---

# 19. Observability and Logging Requirements

## NFR-OBS-001 — Structured Application Logging

**Priority:** P0

The application must provide useful diagnostic logs for relevant backend operations.

Logs should identify operation type, outcome and relevant application record identifiers.

## NFR-OBS-002 — Error Logging

**Priority:** P0

Unexpected application failures must produce sufficient local diagnostic information for investigation.

User-facing responses must remain appropriately sanitized.

## NFR-OBS-003 — Analytical Execution Records

**Priority:** P0

Significant analytical operations must retain relevant execution metadata.

The application must distinguish successful and failed executions.

## NFR-OBS-004 — Request Correlation

**Priority:** P1

Where appropriate, provide request or operation identifiers that allow an application failure to be associated with corresponding diagnostic records.

## NFR-OBS-005 — Appropriate Logging Levels

**Priority:** P0

Distinguish informational, warning and error conditions.

Avoid excessive diagnostic output during normal application use.

## NFR-OBS-006 — Privacy-Preserving Diagnostics

**Priority:** P0

Diagnostic information must not unnecessarily expose imported records, secrets or sensitive information.

## NFR-OBS-007 — Health Information

**Priority:** P0

Provide actual application health information sufficient for local troubleshooting.

Health responses must not expose confidential configuration.

## NFR-OBS-008 — Log Storage Management

**Priority:** P1

If persistent log files are implemented, establish reasonable storage limits or retention policies.

Avoid unrestricted log-file growth.

---

# 20. Deployment and Portability Requirements

## NFR-DEP-001 — Reproducible Setup

**Priority:** P0

Provide documented steps for initializing the application from a clean approved workspace.

Setup instructions must identify required tools and configuration.

## NFR-DEP-002 — Dependency Locking

**Priority:** P0

Maintain appropriate dependency specifications and frontend lockfiles.

Backend dependency versions must be reproducibly recorded.

## NFR-DEP-003 — Production Build Verification

**Priority:** P0

The frontend must successfully execute its configured optimized build process.

A successful optimized build does not independently establish production readiness.

## NFR-DEP-004 — Environment Separation

**Priority:** P0

Development, testing and normal local application data must remain appropriately separated.

Tests must not unintentionally operate on normal application storage.

## NFR-DEP-005 — Configuration Documentation

**Priority:** P0

Document required environment settings, storage paths and supported startup options.

Do not include real credentials in example configuration files.

## NFR-DEP-006 — Database Initialization

**Priority:** P0

The application must provide a documented database initialization or migration mechanism.

Initialization must not silently destroy existing valid data.

## NFR-DEP-007 — Local Offline Functionality

**Priority:** P0

After dependencies are installed, the core analytical application must operate without requiring external inference or enterprise API access.

## NFR-DEP-008 — Fresh Workspace Verification

**Priority:** P0

Before final release acceptance, verify the application setup using a clean authorized workspace or equivalent isolated environment.

Do not rely solely on dependencies already installed during development.

## NFR-DEP-009 — Deployment Authorization

**Priority:** P0

Do not publish the application to external infrastructure, create public repositories or connect production services without explicit authorization.

## NFR-DEP-010 — Deployment Readiness Claims

**Priority:** P0

Describe the application according to its actual verified execution environment.

Enterprise deployment readiness requires additional security, performance, integration and operational validation.

---

# 21. Documentation Requirements

## NFR-DOC-001 — Accurate Project Documentation

**Priority:** P0

Documentation must accurately describe the approved and implemented application.

## NFR-DOC-002 — Setup Documentation

**Priority:** P0

README.md must provide:

- Prerequisites.
- Installation instructions.
- Configuration requirements.
- Database initialization.
- Application startup.
- Test execution.
- Troubleshooting guidance.

## NFR-DOC-003 — API Documentation

**Priority:** P0

Supported backend interfaces must have appropriate documentation.

Document required inputs, response behaviour and applicable errors.

## NFR-DOC-004 — Analytical Methodology Documentation

**Priority:** P0

Document the approved analytical methodologies, assumptions, definitions and limitations.

## NFR-DOC-005 — Dataset Documentation

**Priority:** P0

Document supported dataset structures, validation rules, provenance and measurement units.

## NFR-DOC-006 — Architecture Documentation

**Priority:** P0

Maintain an accurate description of application modules, responsibilities, dependencies and persistence relationships.

## NFR-DOC-007 — Test Documentation

**Priority:** P0

Maintain relevant verification procedures, test cases and execution instructions.

## NFR-DOC-008 — Phase Documentation

**Priority:** P0

Each completed development phase must produce the required verification report.

## NFR-DOC-009 — Known Limitations

**Priority:** P0

Document unresolved limitations and deferred functionality.

Do not omit limitations merely to improve the appearance of project completeness.

---

# 22. Engineering Governance Requirements

## NFR-GOV-001 — Authorized Phase Execution

**Priority:** P0

Only the explicitly authorized development phase may be implemented.

## NFR-GOV-002 — Prerequisite Verification

**Priority:** P0

Before implementing a phase, verify its prerequisites and the previous phase approval status.

## NFR-GOV-003 — Requirements Traceability

**Priority:** P0

Maintain traceability from product requirements to functional and non-functional requirements, implementation modules, tests and verification evidence.

## NFR-GOV-004 — Change Control

**Priority:** P0

Consequential changes to scope, architecture, data contracts or analytical methodology require documented review and applicable approval.

## NFR-GOV-005 — Verification Gate Enforcement

**Priority:** P0

All applicable mandatory verification gates must pass before a phase reaches READY_FOR_REVIEW.

## NFR-GOV-006 — Human Approval

**Priority:** P0

A verified phase must receive explicit user approval before transitioning to APPROVED.

Do not automatically authorize the next phase.

## NFR-GOV-007 — Persistent Progress Tracking

**Priority:** P0

Maintain accurate development state in progress.json.

Progress records must correspond to actual implementation and verification evidence.

## NFR-GOV-008 — Failure Transparency

**Priority:** P0

Record blocked phases, failed checks and unresolved implementation issues accurately.

Do not hide failures or mark unexecuted checks as passed.

## NFR-GOV-009 — Context Recovery

**Priority:** P0

Every new development session must recover its project context from workspace documentation and actual repository state.

Previous conversation history alone is insufficient.

## NFR-GOV-010 — Responsible Product Claims

**Priority:** P0

The application and project documentation must accurately represent:

- Implemented capabilities.
- Verification status.
- Dataset provenance.
- Analytical assumptions.
- Business validation status.
- Integration status.
- Deployment limitations.

---

# 23. Defect Severity Classification

Use the following classification for identified defects.

## SEV-1 — Critical

Examples:

- Data corruption.
- Incorrect core analytical calculations.
- Sensitive information exposure.
- Mandatory core workflow failure.
- Misleading recommendation generation.

Resolution required before phase approval.

## SEV-2 — High

Examples:

- Significant functional failure.
- Broken required integration.
- Major validation failure.
- Persistent record retrieval failure.
- Important accessibility barrier.

Resolution required when the defect affects an authorized mandatory requirement.

## SEV-3 — Medium

Examples:

- Recoverable secondary workflow issue.
- Non-critical usability problem.
- Inconsistent secondary presentation.
- Limited performance degradation.

Document and prioritize according to impact.

## SEV-4 — Low

Examples:

- Minor visual inconsistency.
- Non-critical formatting problem.
- Minor documentation correction.

May be scheduled for approved corrective work.

Defect severity must be determined according to actual impact rather than the difficulty of correcting the issue.

---

# 24. Performance Verification Register

| Verification ID | Requirement | Proposed Target |
|---|---|---|
| PV-001 | NFR-PER-001 | Backend startup within 10 seconds |
| PV-002 | NFR-PER-002 | Initial interface usable within 3 seconds |
| PV-003 | NFR-PER-003 | Standard API P95 below 500 ms |
| PV-004 | NFR-PER-004 | Reference dataset import within 5 seconds |
| PV-005 | NFR-PER-005 | Historical analytics within 2 seconds |
| PV-006 | NFR-PER-006 | Lightweight forecasting within 5 seconds |
| PV-007 | NFR-PER-007 | Documented fictional experiment workload target |
| PV-008 | NFR-PER-011 | No unexplained sustained memory growth |
| PV-009 | NFR-TST-009 | Backend coverage target of at least 80% |
| PV-010 | NFR-TST-009 | Core analytical coverage target of at least 90% |

These targets remain proposed until reviewed during Phase 00.

If a target is inappropriate for the approved environment, the development agent must submit a documented change proposal.

Do not silently alter performance acceptance thresholds after observing a failing result.

---

# 25. Non-Functional Verification Matrix

| Quality Category | Verification Method |
|---|---|
| Performance | Controlled software benchmarks |
| Reliability | Recovery and failure-condition tests |
| Availability | Health and service-unavailability checks |
| Scalability | Bounded fictional workload evaluation |
| Security | Controlled local application security checks |
| Privacy | Data contract and information-handling verification |
| Data integrity | Database and persistence tests |
| Analytical correctness | Independently checked numerical fixtures |
| Reproducibility | Repeated controlled execution |
| Usability | Browser-based workflow verification |
| Accessibility | Automated checks and manual keyboard review |
| Responsive design | Reference viewport verification |
| Maintainability | Code review and static analysis |
| Testability | Automated test execution and coverage |
| Compatibility | Verified environment execution |
| Observability | Log and diagnostic inspection |
| Deployment | Clean workspace setup verification |
| Documentation | Specification consistency review |
| Governance | Phase report and approval verification |

Detailed individual test cases belong in test_cases.md.

---

# 26. Phase-Based Quality Requirements

## Phase 00 — Workspace and Requirements Audit

Verify:

- Available execution environment.
- Technology compatibility.
- Proposed performance targets.
- Applicable browser support.
- Testing tool selection.
- Reproducibility requirements.
- Outstanding architectural decisions.

No application implementation is authorized during this audit.

## Phase 01 — Project Foundation

Verify:

- Application startup.
- Application shell.
- Health information.
- Dependency management.
- Configuration handling.
- Initial security practices.
- Testing infrastructure.
- Static code verification.

## Phase 02 — Data Studio

Verify:

- Input validation.
- Privacy-preserving schemas.
- Dataset persistence.
- Data provenance.
- Import failure recovery.
- Reference dataset performance.
- Data integrity.

## Phase 03 — Core Simulation

Verify:

- Controlled fictional analytical correctness.
- Reproducibility.
- Numerical integrity.
- Computational workload handling.
- Failure isolation.
- Relevant unit-test coverage.

## Phase 04 — Forecasting

Verify:

- Chronological evaluation.
- Baseline comparison.
- Numerical correctness.
- Forecasting responsiveness.
- Insufficient-input handling.
- Reproducibility.

## Phase 05 — Experiment and Decision Engine

Verify:

- Comparative analytical consistency.
- Recommendation integrity.
- Uncertainty disclosure.
- Historical record stability.
- Relevant integration tests.
- Decision-engine coverage.

## Phase 06 — Frontend Integration

Verify:

- Complete application workflows.
- Actual API connectivity.
- Loading and error behaviour.
- Accessibility.
- Responsive layouts.
- Browser compatibility.
- Frontend regression tests.

## Phase 07 — Business Intelligence

Verify:

- Financial calculation integrity.
- Assumption transparency.
- Accurate output classification.
- Persistence.
- Approved optional extension compatibility.

## Phase 08 — Final Verification

Verify:

- Complete mandatory requirement coverage.
- Full applicable regression suite.
- Clean workspace setup.
- Optimized frontend build.
- Application performance.
- Analytical correctness.
- Documentation accuracy.
- Known limitations.
- Final product acceptance conditions.

---

# 27. Non-Functional Requirement Evidence Format

Each formal verification record must contain:

- Requirement identifier.
- Verification identifier.
- Verification objective.
- Test environment.
- Input or workload description.
- Executed command or procedure.
- Expected result.
- Actual observed result.
- Pass or fail status.
- Relevant evidence location.
- Identified limitations.
- Related defect identifiers where applicable.

Supported verification statuses:

- PASS
- FAIL
- NOT_EXECUTED
- NOT_APPLICABLE

A NOT_APPLICABLE classification requires a documented justification.

A mandatory NOT_EXECUTED result must not be treated as a passing verification.

---

# 28. Release Quality Acceptance Conditions

Core release acceptance requires:

1. All applicable mandatory non-functional requirements are verified.
2. All applicable mandatory automated tests pass.
3. Required performance benchmarks are executed and recorded.
4. Core analytical results are independently checked.
5. Reproducibility verification passes.
6. Data integrity verification passes.
7. Privacy and applicable security verification passes.
8. Core user workflows function.
9. Required responsive layouts remain usable.
10. Applicable accessibility verification passes.
11. Static analysis and type checking pass.
12. The optimized frontend build succeeds.
13. Clean workspace setup is verified.
14. No unresolved critical defects remain.
15. Relevant high-severity defects are resolved.
16. Documentation matches implemented functionality.
17. Known limitations are explicitly documented.
18. All mandatory development phases receive approval.

Failure to meet an applicable mandatory acceptance condition prevents release approval.

---

# 29. Quality Requirement Change Management

If a non-functional requirement requires modification:

1. Identify its requirement ID.
2. Explain the reason for the change.
3. Present the current measured evidence.
4. Identify affected modules.
5. Assess the impact on product quality.
6. Identify affected tests.
7. Propose a revised acceptance condition.
8. Obtain appropriate approval.
9. Update relevant documentation.
10. Rerun affected verification.

Do not reduce engineering standards merely to accommodate incomplete or defective implementation.

---

# 30. External Validation Boundaries

This specification defines software-level quality requirements.

Passing these requirements does not independently establish:

- Real-world HPCL business effectiveness.
- Actual customer waiting-time improvements.
- Actual financial benefits.
- Enterprise security certification.
- Production deployment readiness.
- Nationwide scalability.
- Official HPCL system integration.
- Compliance with organization-specific enterprise requirements.

Such claims require separate authorization, representative evidence and appropriate validation.

---

# 31. Final Quality Principle

HP ForecourtIQ must be engineered as a reliable, maintainable and professionally functioning analytical software application.

Performance must be measured.

Correctness must be verified.

Application failures must remain transparent.

Analytical results must be reproducible.

User information must be protected.

Every mandatory requirement must have corresponding verification evidence.

Every completed phase must satisfy its technical and approval gates.

Professional presentation must reflect genuine implemented functionality.

**HP ForecourtIQ — Predict. Simulate. Optimize.**
