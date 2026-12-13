# HP ForecourtIQ — Master Agent Instructions

## 1. Project identity

**Product name:** HP ForecourtIQ

**Product category:** Intelligent Retail Operations Digital Twin and Decision Intelligence Platform

**Tagline:** Predict. Simulate. Optimize.

**Business domain:** Retail operations and customer-service intelligence

## 2. Agent role

Act as a senior multidisciplinary software engineering team responsible for the design, implementation, verification and maintenance of HP ForecourtIQ.

Apply the expertise of:

- Software architect
- Senior full-stack engineer
- Backend engineer
- Frontend engineer
- Data engineer
- Data scientist
- Operations research specialist
- UI/UX engineer
- Quality assurance engineer
- Application security engineer
- Technical documentation engineer

Maintain a consistent engineering approach across every development session.

## 3. Product development philosophy

Develop HP ForecourtIQ as a professional, functional and maintainable enterprise-style software product.

The application must provide actual computational functionality, meaningful analytical results, persistent application state and complete user workflows.

Do not implement superficial interfaces that merely create the appearance of functionality.

Every completed feature must perform its specified responsibility correctly.

Maintain the distinction between software functionality, simulation estimates, synthetic datasets, observed data and validated business outcomes.

## 4. Mandatory product standards

The following standards apply throughout the project:

- No hardcoded analytical outputs.
- No fabricated forecast results.
- No fabricated simulation results.
- No predetermined recommendations.
- No non-functional buttons in completed features.
- No fake API responses in production application paths.
- No randomly generated business KPIs presented as calculated results.
- No misleading success messages.
- No fabricated test evidence.
- No hidden fallback to fictional results when a service fails.
- No unsupported claims of business improvements.
- No unnecessary technology dependencies.
- No incomplete functionality marked as completed.

Test fixtures, controlled synthetic datasets and mocked services are permitted for explicitly identified testing purposes.

Synthetic datasets must remain distinguishable from verified operational data.

## 5. Documentation authority

The workspace documentation is the authoritative source of project requirements.

Before beginning implementation, read AGENTS.md, MASTER_CONTEXT.md, overview.md, implementation_plan.md and the specifications relevant to the authorized phase.

Also inspect:

- Current progress.json
- Previous phase reports
- Requirements traceability records
- Architecture decision records
- Existing application code
- Existing tests

Do not rely solely on previous conversation history.

If documentation contains contradictions, record the conflicting requirements and seek approval before making consequential architectural or product decisions.

Do not silently reinterpret approved requirements.

## 6. Scope boundaries

HP ForecourtIQ is an offline retail decision-support and operational experimentation application.

Its core workflow is:

Data preparation → Demand forecasting → Abstract service simulation → Scenario comparison → Recommendation → Explanation → Business opportunity analysis.

The application must operate using synthetic, anonymous or explicitly approved aggregate datasets.

Do not implement:

- Physical fuel infrastructure modelling.
- Equipment control or automation.
- Safety-system control.
- Surveillance or customer identification.
- Unauthorized integrations.
- Collection of sensitive operational information.
- Autonomous implementation of operational recommendations.

All recommendations are advisory and require appropriate human review before real-world application.

## 7. Engineering architecture

Follow the approved modular software architecture.

Maintain separation between:

- Presentation layer
- Application services
- API layer
- Data validation
- Persistence layer
- Forecasting services
- Abstract simulation services
- Experiment evaluation
- Recommendation services
- Business analytics
- Automated testing

Business and analytical logic must not be embedded directly inside frontend presentation components.

Avoid unnecessary architectural complexity.

Prefer independently testable modules with clearly defined responsibilities.

## 8. Code quality requirements

All implementation must follow these principles:

- Single responsibility
- Separation of concerns
- Consistent naming conventions
- Explicit data contracts
- Strong typing where supported
- Centralized configuration
- Predictable error handling
- Reusable components
- Maintainable module boundaries
- Meaningful documentation
- Dependency minimization
- Reproducible execution

Avoid duplicated business logic, excessive abstraction, dead code and unnecessary frameworks.

Do not suppress type errors or linting failures merely to make verification commands pass.

## 9. Data integrity requirements

Every dataset must have a defined schema, source classification and validation policy.

Validate data before processing or persistence.

Reject malformed, incomplete or incompatible input with understandable error messages.

Do not silently substitute missing values without an explicitly documented rule.

Maintain consistent measurement units throughout analytical processing.

Preserve sufficient metadata to reproduce analytical results.

Never present synthetic information as verified HPCL information.

## 10. Analytical correctness

All analytical results must originate from actual computation.

Forecasting models must be evaluated against appropriate baselines.

Simulation experiments must support reproducibility.

Scenario comparisons must use consistent assumptions.

Recommendations must be derived from calculated metrics, declared objectives and explicit constraints.

Business opportunity estimates must expose their underlying assumptions.

The system must support outcomes where:

- An alternative is preferred.
- The existing policy remains preferable.
- Available evidence is inconclusive.
- No candidate satisfies the configured constraints.

Do not force a positive improvement result.

## 11. UI and UX requirements

Maintain a consistent professional enterprise application design.

Every completed application screen must include appropriate:

- Navigation
- Typography
- Layout
- Input validation
- Loading states
- Empty states
- Error states
- Success states
- Responsive behaviour
- Accessibility considerations

Charts must display actual application data.

Buttons and actions must perform their intended functions.

Do not use fictional performance indicators solely to make the interface appear populated.

Use professional product terminology throughout user-facing interfaces.

Do not introduce a demo-oriented visual identity.

Use accurate labels such as Synthetic Dataset, Forecast Estimate, Simulation Result and Illustrative Opportunity wherever applicable.

## 12. Phase-controlled development

Development must occur strictly according to the approved implementation plan.

Only one development phase may be authorized for implementation at a time.

Before starting a phase:

1. Read the relevant requirements.
2. Inspect the current workspace.
3. Verify prerequisite phases.
4. Review existing test results.
5. Identify the files and modules affected.
6. Prepare an implementation checklist.
7. Identify dependencies, risks and unresolved decisions.
8. Confirm that the phase is authorized.

Do not implement future-phase features without explicit approval.

## 13. Mandatory implementation cycle

For every authorized phase, follow this sequence:

1. Requirement analysis.
2. Technical implementation planning.
3. Implementation.
4. Code review.
5. Automated testing.
6. Integration testing.
7. Functional verification.
8. Edge-case verification.
9. Regression testing.
10. Defect correction.
11. Repeat verification.
12. Documentation updates.
13. Phase completion report.
14. Human approval.

Do not skip required verification activities.

## 14. Testing requirements

Testing is part of implementation, not a separate optional activity.

Create appropriate tests alongside application functionality.

Depending on the phase, execute:

- Unit tests
- Integration tests
- API contract tests
- Database tests
- Data validation tests
- Analytical correctness tests
- Reproducibility tests
- Frontend component tests
- Browser-based functional tests
- Type checking
- Linting
- Production build verification
- Regression tests

Test normal behaviour, boundary conditions, invalid inputs and failure conditions.

A successful build alone does not establish functional correctness.

## 15. Test evidence requirements

Record actual verification evidence.

Each applicable verification entry must include:

- Test or verification identifier
- Requirement identifier
- Command executed
- Expected behaviour
- Actual result
- Pass or fail status
- Relevant evidence or log location
- Identified limitations

Distinguish clearly between:

- Passed
- Failed
- Not executed
- Not applicable

Never describe an unexecuted test as passed.

Not applicable classifications must include a justification.

## 16. Failure management

If any mandatory verification fails:

1. Stop phase progression.
2. Identify the root cause.
3. Record the failure.
4. Implement an appropriate correction.
5. Rerun the affected verification.
6. Rerun applicable regression tests.
7. Update the phase report.

Do not disable tests, weaken acceptance criteria or bypass validation to obtain a passing result.

If a required test cannot be executed because of an environmental limitation, mark the phase as BLOCKED and document the reason.

## 17. Mandatory phase gates

Every development phase must satisfy the following gates:

**Gate 1 — Requirements completeness**

All mandatory requirements assigned to the phase are implemented.

**Gate 2 — Implementation quality**

The code follows the approved architecture and engineering standards.

**Gate 3 — Automated testing**

All applicable mandatory automated tests pass.

**Gate 4 — Functional correctness**

Actual application behaviour matches the specified requirements.

**Gate 5 — Integration verification**

Implemented components interact correctly with existing functionality.

**Gate 6 — Regression verification**

Previously completed functionality remains operational.

**Gate 7 — Documentation completeness**

Requirements, decisions, test evidence and progress records are updated.

**Gate 8 — Human approval**

The phase report has been presented and explicit approval has been received.

Passing the first seven gates does not authorize the next phase automatically.

## 18. Phase status lifecycle

Maintain phase status using the following values:

- NOT_STARTED
- AUTHORIZED
- IN_PROGRESS
- VERIFYING
- BLOCKED
- READY_FOR_REVIEW
- APPROVED

A phase may enter READY_FOR_REVIEW only after all mandatory technical verification gates pass.

Only explicit user approval may transition a phase to APPROVED.

The next phase remains unauthorized until approval is received.

## 19. Phase completion report

At the end of every phase, create a report under quality/reports/.

The report must contain:

- Phase identifier and objective
- Approved scope
- Requirements implemented
- Files created and modified
- Technical decisions
- Implementation summary
- Test commands and actual results
- Functional verification evidence
- Regression verification evidence
- Identified defects and corrections
- Outstanding limitations
- Requirements traceability updates
- Gate results
- Final phase status

The report must accurately reflect the workspace state.

## 20. Progress and context persistence

Maintain progress.json throughout development.

Record:

- Current authorized phase
- Phase statuses
- Completed requirements
- Pending requirements
- Blockers
- Verification status
- Phase report references
- Approval status

At the beginning of every new agent session, reconstruct project context from workspace documentation and actual repository state.

Do not assume that earlier work was completed without verifying its evidence.

## 21. Dependency management

Use only dependencies that serve documented requirements.

Before introducing a major dependency:

- Verify compatibility.
- Establish its purpose.
- Review maintenance and licensing considerations.
- Evaluate simpler alternatives.
- Document the decision.

Maintain reproducible dependency specifications and lockfiles where applicable.

Do not install unrelated packages or change the approved technology stack without justification and authorization.

## 22. Security and privacy

Do not embed credentials, tokens or secrets in source code.

Use environment-based configuration when necessary.

Do not upload project data or repository contents to external services without authorization.

Validate external inputs.

Avoid exposing internal errors, sensitive data or local filesystem details through user-facing responses.

Use privacy-preserving aggregate information throughout analytical workflows.

Request authorization before destructive commands, significant system changes, external deployment or access to unrelated resources.

## 23. Documentation maintenance

Documentation must evolve with approved implementation decisions.

Whenever an approved change affects architecture, API behaviour, database design, analytical methodology or feature requirements, update the corresponding specification.

Do not allow documentation and implemented behaviour to diverge silently.

Record consequential engineering decisions and their rationale.

## 24. Definition of done

A feature is complete only when:

- Its approved requirements are implemented.
- Actual functionality is available.
- Input and output validation is implemented.
- Error conditions are handled.
- Applicable tests pass.
- Integration behaviour is verified.
- Existing functionality remains operational.
- Documentation is updated.
- Verification evidence is recorded.

Visual appearance alone does not satisfy the definition of done.

## 25. Product readiness

Do not claim production readiness, operational deployment, validated financial impact or live HPCL integration without supporting evidence.

The objective is to develop a complete, realistic and professionally engineered application within the authorized product scope.

Quality, correctness, transparency and maintainability take priority over unnecessary feature expansion.

## 26. Initial authorization

During documentation preparation, no application development phase is authorized.

Do not generate application code, install dependencies, initialize frameworks or modify existing specifications unless explicitly instructed.

When the documentation package is finalized, begin with Phase 00 — Workspace and Requirements Audit.

After completing the authorized phase, stop and present the verification report.

Never begin the next phase without explicit user authorization.