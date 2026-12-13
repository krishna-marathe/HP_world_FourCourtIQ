# HP ForecourtIQ — Technical Implementation Specification

## Document Information

| Attribute | Value |
|---|---|
| Product | HP ForecourtIQ |
| Document | Technical Implementation Specification |
| Version | 2.0 |
| Architecture | Modular Monolith |
| Application Type | Full-stack Analytical Web Application |
| Frontend | React and TypeScript |
| Backend | Python and FastAPI |
| Database | SQLite |
| Development Environment | Google Antigravity |
| Status | Proposed Engineering Specification |

---

# 1. Purpose

This document establishes the technical architecture and software implementation direction for HP ForecourtIQ.

It translates product requirements, functional requirements and non-functional requirements into an organized engineering architecture.

The development agent must use this specification to determine:

- Repository organization.
- Technology responsibilities.
- Application architecture.
- Frontend implementation.
- Backend implementation.
- Analytical service integration.
- Data persistence.
- Application state management.
- Communication between modules.
- Validation and error handling.
- Security and privacy.
- Testing infrastructure.
- Dependency management.
- Development conventions.
- Application initialization.
- Release verification.

The application must provide actual analytical functionality through integrated software components.

The architecture must remain independent of unauthorized enterprise services and physical infrastructure.

---

# 2. Technical Objectives

## TECH-001 — Modular Architecture

Organize the application into clearly defined, independently maintainable modules.

## TECH-002 — Functional Integration

Ensure the frontend, backend, persistence layer and analytical services operate as a coherent application.

## TECH-003 — Analytical Correctness

Maintain authoritative backend calculations and independently verifiable analytical services.

## TECH-004 — Reproducibility

Preserve the information required to reproduce supported computational results.

## TECH-005 — Data Integrity

Maintain consistent data contracts and stable relationships between analytical records.

## TECH-006 — Maintainability

Use consistent engineering conventions, explicit interfaces and manageable dependencies.

## TECH-007 — Testability

Allow individual services and complete application workflows to be verified independently.

## TECH-008 — Local Independence

Support the complete core workflow without unauthorized external APIs or cloud services.

## TECH-009 — Extensibility

Allow future approved analytical capabilities to be added without unnecessary architectural restructuring.

## TECH-010 — Engineering Transparency

Maintain accurate technical documentation, actual verification evidence and documented architecture decisions.

---

# 3. Architecture Selection

## 3.1 Modular Monolith

HP ForecourtIQ shall follow a modular monolith architecture.

The application consists of:

- A React frontend.
- A FastAPI backend.
- Independently organized backend domain modules.
- Dedicated analytical services.
- A shared relational persistence layer.
- A unified API contract.
- Automated testing infrastructure.

Backend modules run as part of one application rather than independently deployed microservices.

## 3.2 Architecture Rationale

A modular monolith is selected because:

- It reduces development and deployment complexity.
- It supports clear module boundaries.
- It simplifies local execution.
- It reduces unnecessary network communication.
- It supports transactional consistency.
- It makes integration testing easier.
- It remains appropriate for the currently authorized application scope.

## 3.3 Architecture Restrictions

Do not introduce the following without an approved technical requirement:

- Microservices.
- Kubernetes.
- Distributed databases.
- Event streaming infrastructure.
- Redis.
- Celery.
- External message brokers.
- Cloud-native infrastructure.
- Dedicated GPU infrastructure.
- Vector databases.
- External LLM services.

These technologies are not inherently unsuitable, but they are unnecessary for the initial product requirements.

---

# 4. High-Level System Architecture

The application follows this logical architecture:

Frontend Presentation Layer

↓

Application State and API Client

↓

FastAPI Application Interface

↓

Application Service Layer

↓

Domain and Analytical Services

↓

Repository and Persistence Layer

↓

SQLite and Approved Local Data Storage

Cross-cutting services include:

- Configuration.
- Validation.
- Error handling.
- Logging.
- Data provenance.
- Methodology versioning.
- Automated verification.

## 4.1 Communication Rules

The frontend communicates with backend services through documented HTTP APIs.

The frontend must not access the database directly.

Backend API handlers delegate business operations to application services.

Application services coordinate domain logic and persistence.

Analytical services must remain independently testable.

Repositories manage persistence operations.

The database must not become an undocumented implementation of business logic.

---

# 5. Technology Stack

## 5.1 Frontend Technologies

| Technology | Responsibility |
|---|---|
| React | Application component architecture |
| TypeScript | Static typing and frontend contracts |
| Vite | Development server and build tooling |
| Tailwind CSS | Styling and responsive layouts |
| shadcn/ui | Reusable application components |
| Lucide React | Consistent application icons |
| Recharts | Analytical charts |
| React Router | Application routing |
| TanStack Query | Proposed server-state management |
| React Hook Form | Proposed form-state management |
| Zod | Proposed frontend validation |

React Router, TanStack Query, React Hook Form and Zod are proposed implementation dependencies.

Their necessity, compatibility and versions must be evaluated during Phase 00.

Avoid installing overlapping libraries without justification.

## 5.2 Backend Technologies

| Technology | Responsibility |
|---|---|
| Python | Backend and analytical implementation |
| FastAPI | HTTP API framework |
| Pydantic | Typed application contracts and validation |
| Uvicorn | Local application server |
| SQLAlchemy | Proposed persistence abstraction |
| Alembic | Proposed database migrations |
| SQLite | Local relational persistence |
| Python logging | Application diagnostics |

SQLAlchemy and Alembic are proposed engineering selections.

Their suitability and integration approach must be confirmed during the workspace audit.

## 5.3 Analytical Technologies

| Technology | Responsibility |
|---|---|
| NumPy | Numerical calculations |
| Pandas | Aggregate tabular data processing |
| Scikit-learn | Forecast evaluation utilities |
| SimPy | Generic fictional customer-service experimentation |

The exact analytical methodologies belong in analytics_engine.md.

No additional machine-learning library should be introduced without a measurable requirement.

## 5.4 Testing Technologies

| Technology | Responsibility |
|---|---|
| Pytest | Backend and analytical tests |
| pytest-cov | Backend coverage measurement |
| HTTPX | API integration testing |
| Ruff | Proposed Python linting and formatting |
| Mypy | Proposed Python type checking |
| Vitest | Proposed frontend unit testing |
| React Testing Library | Component behaviour testing |
| Playwright | Browser-based end-to-end testing |
| ESLint | Frontend static analysis |
| TypeScript Compiler | Frontend type verification |

Exact dependency versions and tool configurations must be approved during Phase 00 and implemented during Phase 01.

---

# 6. Repository Organization

The workspace must preserve the existing project documentation.

The proposed application repository structure is:

    HP-ForecourtIQ/
    ├── AGENTS.md
    ├── MASTER_CONTEXT.md
    ├── README.md
    ├── overview.md
    ├── research_summary.md
    ├── product_requirements.md
    ├── functional_requirements.md
    ├── non_functional_requirements.md
    ├── technical_implementation.md
    ├── database_schema.md
    ├── api_contracts.md
    ├── data_specification.md
    ├── analytics_engine.md
    ├── ui_ux.md
    ├── implementation_plan.md
    ├── testing_strategy.md
    ├── test_cases.md
    ├── requirements_traceability.md
    ├── phase_gate_protocol.md
    ├── phase_report_template.md
    ├── progress.json
    │
    ├── frontend/
    ├── backend/
    ├── data/
    ├── scripts/
    ├── tests/
    ├── quality/
    ├── sources/
    ├── docs/
    ├── .gitignore
    └── .env.example

This structure defines intended organizational responsibilities.

The agent must not create empty future-phase files simply to make the repository appear complete.

Existing user files must not be deleted or relocated without an approved reason.

---

# 7. Frontend Architecture

## 7.1 Proposed Frontend Directory Structure

    frontend/
    ├── public/
    ├── src/
    │   ├── app/
    │   │   ├── App.tsx
    │   │   ├── router.tsx
    │   │   └── providers.tsx
    │   │
    │   ├── layouts/
    │   │   └── AppLayout.tsx
    │   │
    │   ├── pages/
    │   │   ├── OverviewPage.tsx
    │   │   ├── DataStudioPage.tsx
    │   │   ├── DemandIntelligencePage.tsx
    │   │   ├── SimulationLabPage.tsx
    │   │   ├── ScenarioComparisonPage.tsx
    │   │   ├── DecisionIntelligencePage.tsx
    │   │   ├── RevenueGuardPage.tsx
    │   │   ├── NetworkFlowPage.tsx
    │   │   ├── ExperimentHistoryPage.tsx
    │   │   ├── SettingsPage.tsx
    │   │   └── NotFoundPage.tsx
    │   │
    │   ├── features/
    │   │   ├── datasets/
    │   │   ├── forecasting/
    │   │   ├── experiments/
    │   │   ├── comparisons/
    │   │   ├── recommendations/
    │   │   ├── revenueguard/
    │   │   ├── networkflow/
    │   │   └── history/
    │   │
    │   ├── components/
    │   │   ├── ui/
    │   │   ├── layout/
    │   │   ├── charts/
    │   │   ├── tables/
    │   │   ├── forms/
    │   │   └── feedback/
    │   │
    │   ├── api/
    │   │   ├── client.ts
    │   │   ├── errors.ts
    │   │   └── contracts/
    │   │
    │   ├── hooks/
    │   ├── context/
    │   ├── types/
    │   ├── utils/
    │   ├── config/
    │   ├── styles/
    │   ├── test/
    │   └── main.tsx
    │
    ├── e2e/
    ├── package.json
    ├── package-lock.json
    ├── tsconfig.json
    ├── vite.config.ts
    └── eslint.config.js

Optional module directories shall be created only when their implementation is authorized.

Exact configuration filenames may vary according to the approved dependency versions.

---

# 8. Frontend Module Responsibilities

## 8.1 Application Layer

The application layer is responsible for:

- Application initialization.
- Router initialization.
- Global providers.
- Shared application configuration.
- Application-wide error boundaries.
- Application shell integration.

It must not contain analytical calculations.

## 8.2 Layout Layer

The layout layer provides:

- Sidebar navigation.
- Header.
- Main content container.
- Responsive navigation.
- Application status presentation.
- Shared page structure.

Layout components must remain reusable across modules.

## 8.3 Page Layer

Pages coordinate user-facing workflows.

Responsibilities include:

- Composing feature components.
- Connecting relevant application state.
- Displaying module-specific information.
- Handling route-level dependencies.

Pages must not become large files containing unrelated business logic.

## 8.4 Feature Layer

Each feature owns its module-specific frontend responsibilities.

A feature may contain:

- Feature components.
- API query functions.
- Mutation hooks.
- Form schemas.
- Feature-specific types.
- Display helpers.
- Component tests.

Features must communicate through explicit interfaces.

Avoid unnecessary direct imports between unrelated features.

## 8.5 Shared Component Layer

Reusable components may include:

- PageHeader.
- MetricCard.
- DataSourceBadge.
- LoadingState.
- EmptyState.
- ErrorState.
- DataTable.
- ChartContainer.
- ValidationSummary.
- ConfirmationDialog.
- AssumptionPanel.
- StatusIndicator.

Each component must serve an actual application requirement.

Do not create components solely for decorative complexity.

## 8.6 API Layer

The API layer provides centralized communication with the backend.

Responsibilities include:

- Request construction.
- Response parsing.
- Error normalization.
- Supported timeout handling.
- Request cancellation where applicable.
- Typed API contracts.

Individual page components must not independently implement inconsistent HTTP request behaviour.

---

# 9. Frontend Routing Specification

Proposed application routes:

| Route | Responsibility |
|---|---|
| / | Workspace Overview |
| /data-studio | Dataset management |
| /demand-intelligence | Forecasting and historical analytics |
| /simulation-lab | Abstract experiment workspace |
| /scenario-comparison | Completed analytical comparisons |
| /decision-intelligence | Recommendation review |
| /revenueguard | Business opportunity analysis |
| /networkflow | Optional aggregate benchmarking |
| /experiments | Experiment History |
| /settings | Supported preferences |

Where necessary, record identifiers may be included in route parameters or validated query parameters.

Route design must support direct navigation to persisted analytical records.

Unknown routes must display an appropriate not-found state.

A module route must not be activated until its required application functionality is available.

---

# 10. Frontend State Management

## 10.1 Server State

Server state includes:

- Dataset catalogue.
- Dataset details.
- Forecast records.
- Experiment records.
- Comparison results.
- Recommendations.
- Financial calculation records.

Server-state management should use TanStack Query if approved.

Backend records remain authoritative.

## 10.2 Local Interface State

Local component state includes:

- Dialog visibility.
- Selected tabs.
- Temporary form inputs.
- Table display preferences.
- Local interaction states.

Use React state where sufficient.

## 10.3 Shared Analytical Context

A lightweight shared context may maintain:

- Selected dataset identifier.
- Selected forecast identifier.
- Selected experiment identifier.
- Selected recommendation identifier.

Do not store duplicate authoritative analytical results across unrelated contexts.

Record associations must be validated against the backend.

## 10.4 Derived State

Values derived from existing interface state should be calculated when needed rather than unnecessarily duplicated.

Significant analytical calculations remain the responsibility of backend services.

## 10.5 State Invalidation

When a successful mutation changes application records:

- Refresh affected queries.
- Preserve unaffected records.
- Update the relevant analytical context.
- Identify historical or stale selections accurately.

Do not clear unrelated application state without justification.

---

# 11. Frontend Form Architecture

Forms must use consistent input handling and validation.

Where approved, React Hook Form may manage form state and Zod may validate frontend input contracts.

Form requirements:

- Meaningful labels.
- Required-field indicators.
- Appropriate default values.
- Field-level validation.
- Submission-level error handling.
- Prevention of unintended duplicate submission.
- Keyboard accessibility.
- Preservation of recoverable input values.

Frontend validation improves usability but does not establish backend input validity.

The backend must independently validate every submitted analytical request.

---

# 12. Frontend Analytical Visualization

Use Recharts or an approved equivalent for analytical visualization.

Supported visualization categories include:

- Historical demand charts.
- Forecast comparison charts.
- Scenario result charts.
- Performance metric comparisons.
- Uncertainty summaries.
- Aggregate benchmarking charts.

Visualization components must receive actual calculated or persisted records.

Chart components should focus on presentation rather than calculating authoritative analytical outcomes.

Every applicable chart must provide:

- Meaningful title.
- Measurement units.
- Appropriate axes.
- Relevant legends.
- Accessible information.
- Accurate missing-value handling.

Do not insert fictional values to complete empty charts.

Exact screen layouts and chart specifications belong in ui_ux.md.

---

# 13. Frontend Operation States

Every applicable application operation must support:

- Idle.
- Loading.
- Success.
- Validation error.
- Execution error.
- Unavailable.

A loading state must correspond to an actual pending operation.

A successful state must correspond to a successful backend response or verified local operation.

When numerical progress is unavailable, use an indeterminate progress indicator.

Do not generate artificial progress percentages.

Backend failures must not trigger fictional analytical fallback results.

---

# 14. Backend Architecture

## 14.1 Proposed Backend Directory Structure

    backend/
    ├── app/
    │   ├── main.py
    │   ├── api/
    │   │   ├── router.py
    │   │   ├── dependencies.py
    │   │   └── v1/
    │   │       ├── health.py
    │   │       ├── datasets.py
    │   │       ├── forecasts.py
    │   │       ├── experiments.py
    │   │       ├── comparisons.py
    │   │       ├── recommendations.py
    │   │       ├── revenueguard.py
    │   │       └── benchmarks.py
    │   │
    │   ├── core/
    │   │   ├── config.py
    │   │   ├── errors.py
    │   │   ├── logging.py
    │   │   └── constants.py
    │   │
    │   ├── db/
    │   │   ├── base.py
    │   │   ├── session.py
    │   │   └── initialization.py
    │   │
    │   ├── models/
    │   ├── schemas/
    │   ├── repositories/
    │   ├── services/
    │   │   ├── dataset_service.py
    │   │   ├── forecast_service.py
    │   │   ├── experiment_service.py
    │   │   ├── comparison_service.py
    │   │   ├── recommendation_service.py
    │   │   └── revenue_service.py
    │   │
    │   ├── analytics/
    │   │   ├── descriptive/
    │   │   ├── forecasting/
    │   │   ├── simulation/
    │   │   ├── metrics/
    │   │   ├── uncertainty/
    │   │   └── decisions/
    │   │
    │   └── utils/
    │
    ├── migrations/
    ├── tests/
    │   ├── unit/
    │   ├── integration/
    │   ├── api/
    │   ├── analytical/
    │   └── fixtures/
    │
    ├── pyproject.toml
    └── alembic.ini

The exact structure may be refined during Phase 00.

Any consequential changes must preserve module responsibilities and be recorded as architecture decisions.

---

# 15. Backend Layer Responsibilities

## 15.1 API Layer

The API layer is responsible for:

- Receiving application requests.
- Validating request contracts.
- Resolving required application dependencies.
- Delegating operations to services.
- Returning documented response contracts.
- Mapping application errors to HTTP responses.

API handlers must remain focused.

Do not embed complex analytical computations directly inside route handlers.

## 15.2 Application Service Layer

Application services coordinate complete application operations.

Responsibilities include:

- Checking prerequisites.
- Retrieving required records.
- Invoking domain or analytical functions.
- Coordinating persistence.
- Returning structured results.
- Handling appropriate transaction boundaries.

Application services provide the connection between HTTP-facing operations and analytical modules.

## 15.3 Analytical Layer

The analytical layer performs approved computational operations.

It must remain independent of:

- HTTP request objects.
- Browser interfaces.
- Frontend application state.
- Unnecessary persistence dependencies.

Analytical functions should accept clearly defined input structures and return structured results.

This enables independent numerical testing.

The analytical scope remains restricted to generic fictional customer-service modelling and approved aggregate analysis.

## 15.4 Repository Layer

Repositories manage supported persistence operations.

Responsibilities include:

- Retrieving records.
- Creating records.
- Applying approved updates.
- Enforcing appropriate persistence access patterns.

Repositories must not contain recommendation logic or unrelated analytical calculations.

## 15.5 Schema Layer

Pydantic schemas define application request and response contracts.

Schema responsibilities include:

- Field types.
- Required fields.
- Supported enumerations.
- Validation constraints.
- Serialization rules.

Database models and external API schemas must remain conceptually separate.

## 15.6 Database Model Layer

Database models represent persistent entities and relationships.

Models must follow the approved database_schema.md specification.

Do not expose internal database models directly as unrestricted API responses.

---

# 16. Backend Dependency Direction

The intended dependency direction is:

API → Application Services → Domain and Analytical Services

Application Services → Repositories → Database

Schemas may be shared through defined application contracts.

Core configuration and utility modules provide cross-cutting support.

Avoid circular imports.

Analytical modules must not depend on API handlers.

Repositories must not import presentation components.

Backend business decisions must remain independent of browser state.

---

# 17. Core Application Service Inventory

| Service | Responsibility |
|---|---|
| DatasetService | Validate and manage aggregate datasets |
| HistoricalAnalyticsService | Calculate supported descriptive summaries |
| ForecastService | Coordinate demand forecasts and evaluation |
| ExperimentService | Manage abstract experiment lifecycle |
| ComparisonService | Retrieve and prepare compatible comparative results |
| RecommendationService | Evaluate approved decision outcomes |
| RevenueService | Calculate illustrative business opportunities |
| BenchmarkService | Optional anonymous aggregate comparisons |
| HistoryService | Retrieve supported historical analytical records |

Service responsibilities must remain distinct.

Do not implement a single oversized service that handles every application operation.

---

# 18. Data Processing Architecture

The approved data-processing workflow consists of:

1. Input acquisition.
2. Structural validation.
3. Record validation.
4. Dataset consistency validation.
5. Source classification.
6. Metadata preparation.
7. Persistence.
8. Analytical suitability evaluation.
9. Historical analytics.

Data validation failures must prevent unsupported downstream processing.

Importing a file successfully does not establish that every analytical method can use it.

The precise accepted schema, supported file limits and validation rules belong in data_specification.md.

Application datasets must remain anonymous and aggregate.

No customer identifiers, real facility layouts or sensitive infrastructure information are required.

---

# 19. Forecasting Service Architecture

The forecasting module shall provide a consistent interface for approved forecasting methods.

It should separate:

- Input preparation.
- Dataset suitability checks.
- Method configuration.
- Prediction generation.
- Chronological evaluation.
- Error metric calculation.
- Method comparison.
- Result serialization.

Forecasting functions must be independently testable using controlled aggregate sequences.

Forecast records must preserve:

- Originating dataset version.
- Selected method.
- Configuration.
- Evaluation information.
- Calculated predictions.
- Methodology version.
- Relevant limitations.

Forecasting outputs must not automatically be represented as verified future HPCL outcomes.

The exact mathematical methods and test fixtures belong in analytics_engine.md.

---

# 20. Abstract Experiment Service Architecture

The experiment module manages generic fictional computational experiments.

It should separate:

- Experiment configuration validation.
- Experiment lifecycle management.
- Approved model execution.
- Result collection.
- Performance metric calculation.
- Uncertainty summarization.
- Result persistence.
- Reproducibility metadata.

The experiment model must remain independent of actual fuel facility infrastructure.

It must not represent physical equipment, hazardous operations, real facility geometry or sensitive operational configurations.

Experiments use approved synthetic aggregate inputs and generic service-process assumptions.

A completed experiment is available for comparison only after all mandatory analytical records have been generated and successfully persisted.

Detailed computational specifications shall be established separately in analytics_engine.md.

---

# 21. Experiment Execution Architecture

## 21.1 Execution Responsibility

Computational experiments execute on the backend.

The frontend submits validated requests and retrieves execution information.

Do not execute authoritative analytical experiments directly inside browser components.

## 21.2 Bounded Workloads

Backend operations must enforce documented software workload limits.

Limits must be established through controlled fictional workload testing.

The system must reject unsupported requests rather than permitting unbounded computational activity.

## 21.3 Execution Strategy

The initial implementation should use the simplest execution strategy that satisfies responsiveness and reliability requirements.

During Phase 00, evaluate whether supported analytical operations can complete within an acceptable synchronous request duration.

If longer operations require separate execution management, propose a bounded local execution mechanism.

Do not introduce distributed job infrastructure without justification.

## 21.4 Execution State

Supported conceptual lifecycle:

- CONFIGURED
- RUNNING
- COMPLETED
- FAILED

Additional states require explicit specification.

Persistent state transitions must reflect actual execution outcomes.

## 21.5 Failure Recovery

An interrupted execution must not remain indefinitely represented as successfully running.

The application must define an appropriate recovery policy for interrupted operations.

Incomplete results must not support definitive recommendations.

---

# 22. Scenario Comparison Architecture

The comparison service retrieves compatible completed analytical records.

Its responsibilities include:

- Verifying experiment availability.
- Verifying result completeness.
- Checking compatible metric definitions.
- Preparing baseline and alternative result summaries.
- Calculating supported comparative differences.
- Preparing uncertainty information.
- Returning relevant assumptions.

The comparison service must not arbitrarily select a preferred scenario.

Recommendation logic belongs in the separate decision-intelligence module.

Comparative records must remain associated with their originating experiment.

---

# 23. Decision Intelligence Architecture

The recommendation service receives approved comparative analytical evidence.

Its responsibilities include:

- Validating decision inputs.
- Checking supported objectives.
- Checking applicable analytical constraints.
- Evaluating scenario eligibility.
- Producing a supported advisory outcome.
- Generating structured evidence.
- Preserving methodology information.
- Persisting completed recommendations.

Supported decision outcomes:

- ALTERNATIVE_PREFERRED
- BASELINE_PREFERRED
- INCONCLUSIVE
- NO_FEASIBLE_SCENARIO

The decision engine must be implemented as independently testable application logic.

It must not depend on an external LLM.

Natural-language explanations should be produced from structured calculated evidence using controlled explanation logic.

No recommendation may directly trigger physical operational actions.

---

# 24. RevenueGuard Architecture

RevenueGuard is a separately organized business analytics extension.

It receives:

- An eligible completed analytical experiment.
- Approved comparative results.
- Explicitly supplied economic assumptions.

The backend validates required inputs, calculates the supported illustrative financial result and returns structured explanatory information.

Financial calculations must not occur exclusively in frontend components.

Financial records preserve:

- Originating experiment.
- Relevant comparative metric.
- Economic assumptions.
- Currency.
- Calculation methodology.
- Calculated result.
- Illustrative classification.

Missing assumptions prevent unsupported monetary output.

Actual HPCL losses or verified financial benefits must not be inferred from fictional analytical results.

---

# 25. NetworkFlow Architecture

NetworkFlow is an optional aggregate benchmarking module.

Its architecture must remain isolated from essential forecasting and experiment functionality.

Supported responsibilities include:

- Retrieving anonymous aggregate summaries.
- Validating compatible measurement definitions.
- Comparing approved aggregate records.
- Preparing comparative analytical summaries.
- Maintaining provenance.

NetworkFlow must not introduce geographic tracking, physical facility analysis or real-world network intervention functionality.

The core application must remain fully operational when NetworkFlow is not installed or enabled.

---

# 26. Database and Persistence Architecture

## 26.1 Database Selection

SQLite is selected for initial local application persistence.

Reasons include:

- Reduced setup complexity.
- Relational data support.
- Transaction support.
- Local portability.
- Suitability for the approved application scale.

SQLite does not establish enterprise-scale database readiness.

## 26.2 Proposed Persistence Abstraction

Use SQLAlchemy if approved during the workspace audit.

Maintain explicit repository boundaries.

Database sessions must have a documented lifecycle.

## 26.3 Database Entities

The proposed persistent entity categories include:

- Datasets.
- Dataset versions.
- Aggregate records.
- Forecasts.
- Forecast evaluation records.
- Experiments.
- Scenario configurations.
- Analytical results.
- Recommendation records.
- Financial calculation records.
- Supported application preferences.

Exact table names, fields, relationships, indexes and constraints belong in database_schema.md.

## 26.4 Transaction Management

Related writes must use appropriate transactions.

Incomplete writes must not appear as successful analytical operations.

The transaction strategy must account for computational operations that may fail before results are persisted.

## 26.5 Migration Management

Use a versioned migration approach.

Alembic is the proposed migration tool.

Migration procedures must preserve existing valid records.

Destructive database changes require explicit approval.

## 26.6 Test Database Isolation

Automated tests must use isolated persistence environments.

Tests must not modify normal application data.

Temporary test databases must have a documented creation and cleanup lifecycle.

---

# 27. API Architecture

The backend shall expose versioned HTTP interfaces.

Proposed API prefix:

    /api/v1

API resource groups:

- Health.
- Datasets.
- Forecasts.
- Experiments.
- Comparisons.
- Recommendations.
- RevenueGuard.
- Experiment History.
- Optional benchmarks.
- Supported configuration.

Detailed endpoint names, HTTP methods, request structures, response structures and error codes belong in api_contracts.md.

## API Design Principles

- Consistent resource naming.
- Explicit input contracts.
- Appropriate HTTP status codes.
- Structured error responses.
- Stable record identifiers.
- Consistent serialization.
- Documented pagination where required.
- No undocumented response fields relied upon by the frontend.

FastAPI OpenAPI documentation should reflect the actual implemented interfaces.

OpenAPI documentation alone does not replace contract tests.

---

# 28. API Contract Synchronization

Frontend TypeScript contracts must remain compatible with backend Pydantic schemas.

The development team may use generated TypeScript contracts from OpenAPI if justified.

Alternatively, maintain explicit TypeScript contracts with automated compatibility checks.

Whichever approach is selected must:

- Prevent avoidable schema drift.
- Preserve required and optional fields.
- Preserve enumerations.
- Handle nullable values accurately.
- Identify incompatible changes.

A backend response change requires corresponding frontend and test updates.

---

# 29. Error Handling Architecture

## 29.1 Error Categories

The application should distinguish:

- ValidationError.
- RecordNotFoundError.
- IncompatibleRecordError.
- AnalyticalSuitabilityError.
- ExperimentExecutionError.
- IncompleteResultError.
- PersistenceError.
- ConfigurationError.
- UnexpectedApplicationError.

Exact class names may be refined during implementation.

## 29.2 Application Errors

Application services should raise meaningful domain-specific errors when appropriate.

Avoid relying exclusively on generic exception messages.

## 29.3 API Error Mapping

The API layer must convert supported application errors into documented HTTP responses.

Unexpected failures must produce sanitized responses.

## 29.4 Frontend Error Mapping

The centralized frontend API client must normalize error responses.

Feature components should present relevant user-facing guidance.

Do not display raw backend stack traces.

## 29.5 Diagnostic Information

Local logs should retain sufficient context to investigate application errors without exposing unnecessary imported records or secrets.

---

# 30. Configuration Management

Use centralized backend and frontend configuration.

Potential backend configuration includes:

- Application name.
- Application version.
- Environment classification.
- Database location.
- Approved data storage directory.
- Logging level.
- Local frontend origin.
- Documented software workload limits.

Potential frontend configuration includes:

- API base URL.
- Application version.
- Supported feature availability.

Configuration values must be validated before use.

Do not place undocumented business constants in unrelated source files.

The initial local application must not require external credentials.

Example environment files must contain only non-sensitive configuration values.

---

# 31. Logging and Observability

Use consistent structured application logging.

Relevant events may include:

- Application startup.
- Database initialization.
- Dataset import outcome.
- Forecast execution outcome.
- Experiment lifecycle transition.
- Recommendation generation.
- Persistence failure.
- Unexpected application errors.

Logs should identify relevant application record IDs and operation outcomes.

Logs must not contain unnecessary raw dataset contents.

Avoid unrestricted logging of request bodies.

Application health information must reflect actual service availability.

Do not introduce complex external observability services without an approved requirement.

---

# 32. Data Storage Organization

Proposed local data organization:

    data/
    ├── synthetic/
    ├── imports/
    ├── storage/
    ├── exports/
    └── README.md

Responsibilities:

- synthetic: reproducibly generated fictional aggregate inputs.
- imports: approved application-managed imported files when retention is required.
- storage: application database and supported persistent records.
- exports: explicitly generated analytical outputs.

Raw uploaded files should not be retained unnecessarily.

Application-managed paths must be used for storage.

Do not trust user-provided filenames as unrestricted filesystem paths.

Normal application records must remain separate from automated test fixtures.

Generated local data and private configuration must be appropriately excluded from version control.

---

# 33. Analytical Provenance Architecture

All significant analytical records must preserve traceable associations.

The logical relationship chain is:

Dataset Version

↓

Forecast Record

↓

Experiment Configuration

↓

Calculated Analytical Results

↓

Recommendation Record

↓

Optional Financial Calculation

An experiment may use an approved independent fictional input source where explicitly supported by its configuration.

It must never contain an ambiguous source association.

Historical records retain their original references when the active dataset changes.

Exact foreign keys and persistence constraints belong in database_schema.md.

---

# 34. Versioning Architecture

The application must distinguish several version categories.

## Application Version

Identifies the software release.

## Schema Version

Identifies a persistent or imported data contract.

## Dataset Version

Identifies a specific accepted analytical input.

## Forecast Methodology Version

Identifies the forecasting implementation.

## Experiment Methodology Version

Identifies the approved generic computational model.

## Decision Methodology Version

Identifies the recommendation logic.

Version identifiers must remain available in relevant persistent records.

Changing methodology must not silently reinterpret historical results.

---

# 35. Application Security Architecture

The initial application shall operate locally by default.

Security requirements include:

- Independent backend validation.
- Safe database query construction.
- Restricted file imports.
- Controlled application-managed storage.
- Sanitized error responses.
- Appropriate local network exposure.
- Restricted cross-origin configuration.
- Dependency review.
- Safe rendering of imported content.
- Privacy-preserving logs.

The current scope does not require full enterprise authentication.

Do not implement cosmetic login interfaces or hardcoded authentication mechanisms merely to imply enterprise security.

Any future multi-user or externally accessible deployment requires a separate approved security architecture.

---

# 36. Privacy Architecture

The application must follow data-minimization principles.

Supported data categories are limited to approved anonymous aggregate information.

The architecture must not depend on:

- Personal identification.
- Customer tracking.
- Payment credentials.
- Surveillance.
- Actual facility layouts.
- Sensitive operational configurations.
- Live equipment information.

No automatic external transfer of application records is permitted.

Synthetic information must remain accurately classified throughout the application.

---

# 37. Testing Architecture

Testing must be designed alongside implementation.

## 37.1 Backend Unit Tests

Verify:

- Validation.
- Descriptive calculations.
- Forecasting functions.
- Generic computational result handling.
- Metric calculations.
- Comparative calculations.
- Decision outcomes.
- Financial calculations.

## 37.2 Backend Integration Tests

Verify:

- Service and repository interactions.
- Transactions.
- Data persistence.
- Record associations.
- Failure recovery.

## 37.3 API Tests

Verify:

- Successful requests.
- Invalid requests.
- Response contracts.
- Missing records.
- Error responses.
- Dependency handling.

## 37.4 Frontend Component Tests

Verify:

- Form interactions.
- Loading states.
- Validation messages.
- Empty states.
- Error states.
- Analytical data presentation.

## 37.5 End-to-End Tests

Verify complete supported user workflows using actual application services.

Core end-to-end verification must not depend exclusively on mocked analytical responses.

## 37.6 Analytical Tests

Verify numerical results against controlled fictional fixtures with independently established expected outcomes.

## 37.7 Performance Tests

Measure approved reference software workloads.

Detailed procedures belong in testing_strategy.md and test_cases.md.

---

# 38. Proposed Verification Commands

The following commands establish the intended verification interface.

Exact commands must be finalized after dependency and project configuration decisions.

## Backend

- python -m pytest
- python -m pytest --cov=app
- python -m ruff check .
- python -m ruff format --check .
- python -m mypy app

## Frontend

- npm run lint
- npm run typecheck
- npm run test
- npm run build
- npm run test:e2e

The development agent must configure these commands before claiming they are available.

Do not report a command as passed unless it has actually executed successfully.

Record command outputs and exit status in the relevant phase report.

---

# 39. Dependency Management

## Backend

Maintain backend dependency specifications in the approved Python project configuration.

Record reproducible dependency versions using the selected locking or environment management approach.

## Frontend

Maintain dependencies in package.json and the appropriate lockfile.

Use one approved package manager consistently.

## Dependency Review

Before adding a significant dependency, document:

- Purpose.
- Related requirement.
- Compatibility.
- Maintenance status.
- Licensing considerations.
- Alternative approaches.

Do not perform unrelated major version upgrades during implementation.

Exact package versions must be established using the actual environment and compatibility verification.

---

# 40. Code Conventions

## Python

- Use descriptive snake_case identifiers.
- Use PascalCase for class names.
- Provide meaningful type annotations.
- Prefer focused functions and classes.
- Avoid excessive global mutable state.
- Document complex analytical logic.
- Handle expected failures explicitly.

## TypeScript

- Use descriptive camelCase identifiers.
- Use PascalCase for React components and type names.
- Prefer explicit data contracts.
- Avoid unnecessary any types.
- Keep components focused.
- Separate presentation and application responsibilities.
- Handle nullable values intentionally.

## General

- Avoid unexplained numeric constants.
- Avoid duplicated business logic.
- Remove obsolete code where safe.
- Do not suppress legitimate lint or type errors.
- Keep comments focused on reasoning and non-obvious behaviour.

---

# 41. File and Module Design Guidelines

A module should have an identifiable responsibility.

If a source file becomes difficult to understand or contains unrelated responsibilities, consider splitting it into appropriately focused modules.

Avoid arbitrary line-count requirements.

Do not introduce unnecessary abstraction layers merely to increase perceived architectural sophistication.

Prefer:

- Explicit interfaces.
- Small coherent services.
- Independently testable functions.
- Predictable dependencies.
- Reusable application components.

Architecture quality must be assessed through maintainability and correctness rather than file count.

---

# 42. Git and Version Control

Preserve existing workspace changes.

Use appropriate ignore rules for:

- Python virtual environments.
- Node dependencies.
- Build outputs.
- Temporary test files.
- Local database files.
- Private environment files.
- Coverage outputs.
- Generated logs.
- Imported private data.

Do not overwrite existing user changes.

Repository initialization, commit creation, branch operations and remote publication must follow the user's authorization.

Do not publish source code automatically.

---

# 43. Architecture Decision Records

Maintain consequential architecture decisions under:

    docs/decisions/

Proposed naming convention:

    ADR-001-modular-monolith.md
    ADR-002-persistence-selection.md
    ADR-003-frontend-state-management.md
    ADR-004-analytical-execution-strategy.md

Each record should contain:

- Decision identifier.
- Date.
- Status.
- Context.
- Considered alternatives.
- Selected approach.
- Rationale.
- Consequences.
- Related requirements.
- Verification requirements.
- Approval status.

Only create decisions that have actually been evaluated.

Do not fabricate architecture decision evidence.

---

# 44. Technical Implementation Dependency Order

## Stage 1 — Foundation

Establish:

- Repository structure.
- Approved environments.
- Dependency configuration.
- Backend application.
- Frontend application.
- Database initialization.
- Application health.
- Testing infrastructure.

## Stage 2 — Data Services

Establish:

- Data contracts.
- Dataset persistence.
- Validation.
- Data provenance.
- Historical summaries.

## Stage 3 — Independent Analytical Services

Implement:

- Approved generic computational experimentation.
- Metric calculation.
- Forecasting.
- Evaluation utilities.
- Analytical reproducibility support.

## Stage 4 — Application Integration Services

Implement:

- Experiment coordination.
- Comparative result handling.
- Decision evaluation.
- Recommendation persistence.

## Stage 5 — User Interface Integration

Connect implemented backend services to complete application workflows.

## Stage 6 — Authorized Business Extensions

Implement RevenueGuard and separately authorized optional capabilities.

## Stage 7 — Release Verification

Execute complete applicable quality checks and acceptance procedures.

The detailed phase authorization order in implementation_plan.md takes precedence over this conceptual dependency grouping.

---

# 45. Technical Risk Management

| Risk | Technical Mitigation |
|---|---|
| Unnecessary architecture complexity | Modular monolith |
| Dependency incompatibility | Environment audit and version locking |
| API contract drift | Typed schemas and compatibility testing |
| Incorrect analytical results | Independent numerical fixtures |
| Persistent data corruption | Transactions and integrity constraints |
| Misleading application states | Explicit lifecycle handling |
| Excessive computational workloads | Bounded software execution |
| Inconsistent analytical records | Stable identifiers and provenance |
| Frontend and backend divergence | Authoritative backend logic |
| Scope expansion | Authorized phase boundaries |
| Unnecessary sensitive data processing | Restricted aggregate schemas |
| Agent context loss | Persistent specifications and reports |

Technical risks must be reviewed during the workspace audit and updated as implementation progresses.

---

# 46. Technical Completion Criteria

The technical architecture is accepted when:

1. Required application services initialize correctly.
2. Approved module boundaries are maintained.
3. Frontend and backend interfaces are compatible.
4. Application workflows use actual implemented services.
5. Significant analytical calculations remain independently testable.
6. Persistent records maintain valid relationships.
7. Application errors are handled correctly.
8. Supported software workloads are bounded.
9. Data provenance is preserved.
10. Reproducibility metadata is available.
11. Mandatory automated tests pass.
12. Static analysis and type verification pass.
13. The optimized frontend build succeeds.
14. Required end-to-end workflows pass.
15. Setup is independently verified.
16. Technical documentation matches implementation.
17. Architecture decisions are recorded.
18. No unresolved critical technical defects remain.

Technical completion requires actual implementation and verification evidence.

The existence of this specification does not establish completed software functionality.

---

# 47. Required Phase 00 Decisions

Before application implementation begins, the development agent must verify or propose:

- Supported Python version.
- Supported Node.js version.
- Backend dependency management approach.
- Frontend package manager.
- React and Vite compatibility.
- Tailwind and shadcn/ui compatibility.
- SQLAlchemy and migration strategy.
- Frontend state management.
- Frontend form management.
- API contract synchronization.
- Database storage configuration.
- Analytical execution strategy.
- Software workload boundaries.
- Testing framework configuration.
- Local environment configuration.
- Reference performance workloads.
- Repository organization.

Record actual environment information and compatibility evidence.

Do not install dependencies or generate application code during Phase 00 unless explicitly authorized through a revised audit scope.

---

# 48. Relationship to Supporting Specifications

This document establishes the technical architecture.

The following specifications provide detailed implementation contracts:

- database_schema.md: tables, fields, relationships and constraints.
- api_contracts.md: endpoint requests, responses and error contracts.
- data_specification.md: aggregate input structures and validation.
- analytics_engine.md: approved computational methodology.
- ui_ux.md: screen layouts, components and interactions.
- implementation_plan.md: ordered engineering tasks and phase deliverables.
- testing_strategy.md: verification procedures.
- test_cases.md: individual test inputs and expected outcomes.
- requirements_traceability.md: requirements-to-implementation mapping.
- phase_gate_protocol.md: mandatory phase approval conditions.

The development agent must not silently invent missing consequential contracts.

Resolve documented inconsistencies through the approved change-control process.

---

# 49. Final Technical Principle

HP ForecourtIQ must be engineered as a coherent, functional and maintainable analytical software application.

The frontend must reflect actual application state.

The backend must enforce validated contracts.

Analytical services must perform genuine calculations.

Persistent records must preserve their integrity and provenance.

Recommendations must originate from transparent evidence.

Optional modules must remain appropriately isolated.

Verification must accompany implementation.

Professional software architecture must serve product requirements rather than unnecessary technical complexity.

**HP ForecourtIQ — Predict. Simulate. Optimize.**
