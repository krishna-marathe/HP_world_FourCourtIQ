# HP ForecourtIQ — Database Architecture and Persistence Specification

## Document Information

| Attribute | Value |
|---|---|
| Product | HP ForecourtIQ |
| Document | Database Architecture and Persistence Specification |
| Version | 2.0 |
| Database Engine | SQLite |
| Proposed ORM | SQLAlchemy |
| Proposed Migration Tool | Alembic |
| Architecture | Relational Persistence |
| Status | Proposed Engineering Specification |
| Primary Reference | technical_implementation.md |

---

# 1. Document Purpose

This document establishes the database architecture, persistent entities, data relationships, field definitions, validation constraints, indexing strategy, transaction management, versioning and database verification requirements for HP ForecourtIQ.

The database must support genuine application functionality and maintain reliable associations between all analytical records.

The development agent must use this document when implementing:

- Database initialization.
- ORM models.
- Database migrations.
- Repository interfaces.
- Persistent application records.
- Dataset versioning.
- Analytical result storage.
- Transaction management.
- Historical record retrieval.
- Database integrity verification.

The persistence layer must remain separate from frontend components and core analytical calculations.

---

# 2. Database Objectives

## DB-OBJ-001 — Persistent Application State

Preserve required application records across normal application restarts.

## DB-OBJ-002 — Referential Integrity

Maintain valid relationships between datasets, forecasts, experiments, results and recommendations.

## DB-OBJ-003 — Analytical Traceability

Allow significant analytical outputs to be traced to their originating inputs and methodology.

## DB-OBJ-004 — Reproducibility

Preserve the configuration and metadata required to reproduce supported computational experiments.

## DB-OBJ-005 — Data Integrity

Prevent invalid, incomplete or inconsistent records from becoming accepted application data.

## DB-OBJ-006 — Maintainability

Use understandable relational structures and consistent naming conventions.

## DB-OBJ-007 — Privacy Preservation

Restrict persistent application information to approved anonymous aggregate records.

## DB-OBJ-008 — Extensibility

Support future approved application modules without unnecessary restructuring.

---

# 3. Database Technology Selection

## 3.1 SQLite

SQLite is selected for the initial application because it provides:

- Relational data storage.
- Transaction support.
- Foreign-key constraints.
- Local application portability.
- Reduced infrastructure requirements.
- Straightforward development and testing.

SQLite is suitable for the approved local application architecture.

It must not be represented as independently verified nationwide enterprise infrastructure.

## 3.2 SQLAlchemy

SQLAlchemy is the proposed persistence abstraction.

Responsibilities include:

- Declarative database models.
- Database session management.
- Relationship mapping.
- Parameterized database queries.
- Transaction coordination.

SQLAlchemy must not replace explicit application-level validation.

## 3.3 Alembic

Alembic is the proposed database migration tool.

Responsibilities include:

- Version-controlled schema migrations.
- Controlled database upgrades.
- Migration history.
- Database schema consistency.

Exact dependency versions must be established during Phase 00.

---

# 4. Database Storage Organization

The default proposed database location is:

    data/storage/forecourtiq.db

The database path must remain configurable.

Additional application storage may follow this structure:

    data/
    ├── synthetic/
    ├── imports/
    ├── storage/
    │   └── forecourtiq.db
    └── exports/

Normal application databases must remain separate from automated test databases.

Application database files, temporary files and imported private data must be excluded from version control.

The application must not rely on hardcoded absolute filesystem paths.

---

# 5. Database Naming Conventions

## Table Names

Use lowercase plural snake_case names.

Examples:

- datasets
- dataset_versions
- forecasts
- experiments
- recommendations

## Column Names

Use descriptive snake_case names.

Examples:

- dataset_id
- created_at
- methodology_version
- execution_status

## Primary Keys

Use a consistent id field for entity primary keys.

## Foreign Keys

Use descriptive referenced-entity identifiers.

Examples:

- dataset_id
- dataset_version_id
- experiment_id
- scenario_id

## Index Names

Use:

    ix_<table_name>_<column_name>

## Unique Constraints

Use:

    uq_<table_name>_<column_names>

## Check Constraints

Use:

    ck_<table_name>_<constraint_purpose>

## Foreign-Key Constraints

Use:

    fk_<table_name>_<column_name>

Maintain consistent naming throughout models and migrations.

---

# 6. Standard Database Data Types

| Logical Type | Proposed SQLite Representation |
|---|---|
| UUID identifier | TEXT |
| Short string | TEXT with application-level length validation |
| Long description | TEXT |
| Integer | INTEGER |
| Decimal analytical value | REAL |
| Boolean | INTEGER constrained to 0 or 1 |
| Timestamp | UTC ISO 8601 TEXT |
| Enumeration | TEXT with CHECK constraint |
| Structured metadata | Validated JSON serialized as TEXT |
| Monetary value | INTEGER in minor currency units |
| Optional value | NULL |

Use UUID-based identifiers for application entities.

Identifiers must be generated by the backend.

Where numerical precision is important, use the appropriate Python numeric representation before persistence.

Monetary calculations must not rely exclusively on binary floating-point arithmetic.

Use Decimal-based financial calculations and a documented rounding policy.

---

# 7. Database Design Principles

## 7.1 Normalization

Separate logically distinct entities.

Avoid unnecessary duplication of persistent records.

## 7.2 Stable Identity

Every persisted entity must maintain a stable identifier.

## 7.3 Immutable Analytical History

Completed analytical records must retain their original inputs, assumptions and methodology references.

## 7.4 Explicit Relationships

Use foreign keys rather than relying exclusively on unstructured JSON references.

## 7.5 Controlled JSON Usage

JSON fields may store variable configuration and metadata.

Do not store every application entity inside a single JSON column.

Frequently queried fields and relationships should remain explicit database columns.

## 7.6 Data Provenance

Every analytical record must remain traceable to its originating dataset or approved fictional input configuration.

## 7.7 Transactional Consistency

Related persistent operations must complete atomically where appropriate.

---

# 8. Database Entity Inventory

| Table | Purpose | Priority |
|---|---|---|
| datasets | Logical dataset identity | P0 |
| dataset_versions | Immutable dataset versions | P0 |
| aggregate_records | Historical aggregate observations | P0 |
| validation_reports | Dataset validation evidence | P0 |
| forecasts | Forecast metadata and configuration | P0 |
| forecast_points | Calculated forecast values | P0 |
| forecast_evaluations | Forecast evaluation results | P0 |
| experiments | Analytical experiment records | P0 |
| scenarios | Baseline and alternative configurations | P0 |
| experiment_runs | Computational execution records | P0 |
| scenario_results | Calculated scenario summaries | P0 |
| metric_results | Individual analytical metric values | P0 |
| recommendations | Advisory decision outcomes | P0 |
| recommendation_evidence | Structured decision evidence | P0 |
| financial_calculations | RevenueGuard calculation records | P1 |
| benchmark_entities | Anonymous benchmarking identities | P2 |
| benchmark_summaries | Aggregate benchmarking information | P2 |
| application_preferences | Supported application settings | P2 |

Optional tables must only be introduced during their authorized implementation phases.

Do not create unused database tables merely to increase perceived application completeness.

---

# 9. Logical Entity Relationships

The principal database relationships are:

    datasets
        └── dataset_versions
              ├── aggregate_records
              ├── validation_reports
              ├── forecasts
              │     ├── forecast_points
              │     └── forecast_evaluations
              └── experiments
                    ├── scenarios
                    ├── experiment_runs
                    │     └── scenario_results
                    │           └── metric_results
                    ├── recommendations
                    │     └── recommendation_evidence
                    └── financial_calculations

An experiment may additionally reference a compatible forecast.

Historical analytical records must retain their original dataset version associations.

The complete core workflow must not depend on optional benchmarking or preference tables.

---

# 10. Table: datasets

## Purpose

Represent the logical identity of an aggregate dataset.

A dataset may have multiple immutable versions.

## Column Definitions

| Column | Type | Required | Description |
|---|---|---|---|
| id | UUID | Yes | Primary key |
| name | TEXT | Yes | User-facing dataset name |
| description | TEXT | No | Dataset description |
| source_type | TEXT | Yes | Source classification |
| status | TEXT | Yes | Dataset lifecycle status |
| created_at | TIMESTAMP | Yes | Creation timestamp |
| updated_at | TIMESTAMP | Yes | Last permitted metadata update |
| archived_at | TIMESTAMP | No | Archive timestamp |

## Supported Source Types

- SYNTHETIC
- APPROVED_AGGREGATE

APPROVED_AGGREGATE indicates a declared, authorized aggregate source. It does not independently certify accuracy or anonymization.

## Supported Status Values

- ACTIVE
- ARCHIVED

## Constraints

- Primary key must be unique.
- Name must not be empty.
- Source type must be supported.
- Status must be supported.
- Archived records must retain their historical analytical relationships.

## Recommended Indexes

- source_type
- status
- created_at

Dataset name uniqueness is not required unless approved as a product requirement.

---

# 11. Table: dataset_versions

## Purpose

Preserve immutable versions of accepted datasets.

Historical analytical results must reference a specific dataset version rather than only the logical dataset identity.

## Column Definitions

| Column | Type | Required | Description |
|---|---|---|---|
| id | UUID | Yes | Primary key |
| dataset_id | UUID | Yes | Parent dataset |
| version_number | INTEGER | Yes | Dataset version sequence |
| schema_version | TEXT | Yes | Approved dataset schema version |
| content_hash | TEXT | Yes | Canonical dataset content fingerprint |
| record_count | INTEGER | Yes | Number of accepted aggregate records |
| coverage_start | TIMESTAMP | Yes | Earliest supported period |
| coverage_end | TIMESTAMP | Yes | Latest supported period |
| source_type | TEXT | Yes | Preserved source classification |
| metadata_json | JSON | Yes | Dataset metadata and assumptions |
| generator_version | TEXT | No | Synthetic generation version |
| generation_seed | TEXT | No | Synthetic generation metadata |
| created_at | TIMESTAMP | Yes | Creation timestamp |

## Relationships

- dataset_id references datasets.id.

## Constraints

- version_number must be greater than zero.
- record_count must be greater than zero.
- coverage_end must not precede coverage_start.
- dataset_id and version_number must form a unique combination.
- Content fingerprint must follow the approved canonicalization methodology.
- Accepted dataset contents must be immutable.

## Versioning Behaviour

When an accepted dataset changes, create a new dataset version.

Do not overwrite historical aggregate records used by completed analytical operations.

---

# 12. Table: aggregate_records

## Purpose

Store approved historical aggregate customer-service observations.

These records must remain independent of individual customer identities and physical facility information.

## Proposed Column Definitions

| Column | Type | Required | Description |
|---|---|---|---|
| id | UUID | Yes | Primary key |
| dataset_version_id | UUID | Yes | Originating dataset version |
| period_index | INTEGER | Yes | Ordered analytical period |
| period_start | TIMESTAMP | Yes | Aggregate period reference |
| demand_count | INTEGER | Yes | Aggregate demand observation |
| completed_count | INTEGER | No | Aggregate completed service observation |
| summary_json | JSON | No | Additional approved aggregate measures |

The final accepted input schema must be established in data_specification.md.

The schema must not include sensitive physical facility configurations or personally identifying information.

## Relationships

- dataset_version_id references dataset_versions.id.

## Constraints

- period_index must be non-negative.
- demand_count must be non-negative.
- completed_count must be non-negative when present.
- The combination of dataset_version_id and period_index must be unique.
- Additional aggregate consistency rules must follow the approved data specification.

Do not assume that completed_count must always be less than or equal to demand_count within an individual period. Completion observations may relate to demand carried over from another period.

## Recommended Indexes

- dataset_version_id
- dataset_version_id and period_index
- dataset_version_id and period_start

---

# 13. Table: validation_reports

## Purpose

Preserve structured dataset validation evidence.

## Column Definitions

| Column | Type | Required |
|---|---|---|
| id | UUID | Yes |
| dataset_version_id | UUID | No |
| validation_status | TEXT | Yes |
| examined_record_count | INTEGER | Yes |
| error_count | INTEGER | Yes |
| warning_count | INTEGER | Yes |
| report_json | JSON | Yes |
| validator_version | TEXT | Yes |
| created_at | TIMESTAMP | Yes |

## Supported Validation Statuses

- PASSED
- PASSED_WITH_WARNINGS
- FAILED

## Relationships

- dataset_version_id references dataset_versions.id when present.

A rejected import may have a validation report without an accepted dataset version.

## Rules

- Counts must be non-negative.
- Failed validation must not create an accepted dataset version.
- Reports must not unnecessarily retain invalid raw information.
- Validation report contents must be sanitized.
- Analytical suitability warnings must remain distinguishable from structural errors.

---

# 14. Table: forecasts

## Purpose

Represent a forecasting operation and its preserved analytical context.

## Column Definitions

| Column | Type | Required |
|---|---|---|
| id | UUID | Yes |
| dataset_version_id | UUID | Yes |
| name | TEXT | Yes |
| method_code | TEXT | Yes |
| methodology_version | TEXT | Yes |
| configuration_json | JSON | Yes |
| forecast_period_count | INTEGER | Yes |
| status | TEXT | Yes |
| created_at | TIMESTAMP | Yes |
| completed_at | TIMESTAMP | No |
| error_code | TEXT | No |
| assumptions_json | JSON | Yes |
| application_version | TEXT | Yes |

## Relationships

- dataset_version_id references dataset_versions.id.

## Supported Statuses

- CONFIGURED
- RUNNING
- COMPLETED
- FAILED

## Constraints

- forecast_period_count must be greater than zero.
- method_code must identify an implemented method.
- A completed forecast must have its required forecast points and evaluation records.
- Failed forecasts must not be available as completed forecasting results.
- Completed forecasts must retain their original configuration.

## Recommended Indexes

- dataset_version_id
- status
- created_at

---

# 15. Table: forecast_points

## Purpose

Store calculated prediction values belonging to a forecast.

## Column Definitions

| Column | Type | Required |
|---|---|---|
| id | UUID | Yes |
| forecast_id | UUID | Yes |
| period_index | INTEGER | Yes |
| period_start | TIMESTAMP | Yes |
| predicted_value | REAL | Yes |
| lower_bound | REAL | No |
| upper_bound | REAL | No |

## Relationships

- forecast_id references forecasts.id.

## Constraints

- period_index must be non-negative.
- Predicted demand values must follow the approved forecasting contract.
- Non-finite values are prohibited.
- The forecast_id and period_index combination must be unique.
- Uncertainty bounds must either both be available or both be unavailable.
- Where available, lower_bound must not exceed upper_bound.

Uncertainty values may only be stored when produced by an implemented and documented methodology.

Do not generate arbitrary forecast intervals.

---

# 16. Table: forecast_evaluations

## Purpose

Preserve measured forecasting evaluation results.

## Column Definitions

| Column | Type | Required |
|---|---|---|
| id | UUID | Yes |
| forecast_id | UUID | Yes |
| method_code | TEXT | Yes |
| evaluation_start | TIMESTAMP | Yes |
| evaluation_end | TIMESTAMP | Yes |
| evaluation_count | INTEGER | Yes |
| mae | REAL | Yes |
| additional_metrics_json | JSON | No |
| evaluation_metadata_json | JSON | Yes |
| is_selected | BOOLEAN | Yes |
| created_at | TIMESTAMP | Yes |

## Relationships

- forecast_id references forecasts.id.

## Constraints

- evaluation_count must be greater than zero.
- MAE must be non-negative and finite.
- Evaluation coverage must be valid.
- The baseline and candidate methods must retain comparable evaluation metadata.
- A completed forecast must have exactly one selected method.

## Integrity Rule

The selected method must correspond to the approved model-selection methodology.

Do not alter historical evaluation records after selecting a different forecasting method.

---

# 17. Table: experiments

## Purpose

Represent an abstract analytical experiment and its configuration.

## Column Definitions

| Column | Type | Required |
|---|---|---|
| id | UUID | Yes |
| dataset_version_id | UUID | No |
| forecast_id | UUID | No |
| name | TEXT | Yes |
| description | TEXT | No |
| source_type | TEXT | Yes |
| methodology_version | TEXT | Yes |
| configuration_json | JSON | Yes |
| assumptions_json | JSON | Yes |
| configuration_hash | TEXT | Yes |
| status | TEXT | Yes |
| created_at | TIMESTAMP | Yes |
| updated_at | TIMESTAMP | Yes |
| application_version | TEXT | Yes |

## Supported Experiment Sources

- SYNTHETIC
- APPROVED_AGGREGATE

## Relationships

- dataset_version_id references dataset_versions.id when present.
- forecast_id references forecasts.id when present.

## Source Integrity

An experiment must have either:

1. A valid dataset version association; or
2. A complete independently defined fictional input configuration.

When a forecast is referenced, its originating dataset version must match the experiment's dataset version.

## Supported Statuses

- CONFIGURED
- RUNNING
- COMPLETED
- FAILED

## Rules

- Completed experiment configuration must remain immutable.
- Changing an executed experiment configuration requires a new experiment record.
- No actual fuel infrastructure or equipment configuration may be stored.
- Experiment configuration must follow an approved versioned schema.

---

# 18. Table: scenarios

## Purpose

Represent the baseline and alternatives within a fictional analytical experiment.

## Column Definitions

| Column | Type | Required |
|---|---|---|
| id | UUID | Yes |
| experiment_id | UUID | Yes |
| name | TEXT | Yes |
| description | TEXT | No |
| scenario_role | TEXT | Yes |
| configuration_json | JSON | Yes |
| configuration_hash | TEXT | Yes |
| display_order | INTEGER | Yes |
| created_at | TIMESTAMP | Yes |

## Relationships

- experiment_id references experiments.id.

## Supported Scenario Roles

- BASELINE
- ALTERNATIVE

## Constraints

- Each scenario must belong to an existing experiment.
- Scenario names must be unique within the experiment.
- Display order must be non-negative.
- An executable comparative experiment must contain exactly one baseline.
- An executable comparative experiment must contain at least two valid alternatives.
- Scenario configuration must remain within the approved generic analytical model.

Use a partial unique index or another approved database mechanism to enforce at most one baseline per experiment.

The application service must enforce complete scenario-count requirements before execution.

---

# 19. Table: experiment_runs

## Purpose

Preserve individual experiment execution attempts and their reproducibility metadata.

## Column Definitions

| Column | Type | Required |
|---|---|---|
| id | UUID | Yes |
| experiment_id | UUID | Yes |
| attempt_number | INTEGER | Yes |
| execution_status | TEXT | Yes |
| methodology_version | TEXT | Yes |
| reproducibility_json | JSON | Yes |
| requested_evaluation_count | INTEGER | Yes |
| completed_evaluation_count | INTEGER | Yes |
| execution_duration_ms | INTEGER | No |
| started_at | TIMESTAMP | No |
| completed_at | TIMESTAMP | No |
| error_code | TEXT | No |
| error_message | TEXT | No |
| created_at | TIMESTAMP | Yes |

## Relationships

- experiment_id references experiments.id.

## Supported Execution Statuses

- CONFIGURED
- RUNNING
- COMPLETED
- FAILED

## Constraints

- attempt_number must be greater than zero.
- Requested evaluation count must be greater than zero.
- Completed evaluation count must be non-negative.
- Completed evaluation count must not exceed requested evaluation count.
- experiment_id and attempt_number must form a unique combination.
- Execution duration must be non-negative when present.

## Completion Rule

A run may be marked COMPLETED only after all mandatory result records have been successfully generated and persisted.

Incomplete runs cannot serve as completed comparison or recommendation evidence.

## Retry Behaviour

A retry creates a new execution attempt.

Previous failed attempts remain distinguishable.

---

# 20. Table: scenario_results

## Purpose

Store calculated analytical summaries for scenarios belonging to a completed experiment run.

## Column Definitions

| Column | Type | Required |
|---|---|---|
| id | UUID | Yes |
| experiment_run_id | UUID | Yes |
| scenario_id | UUID | Yes |
| result_status | TEXT | Yes |
| methodology_version | TEXT | Yes |
| completed_evaluation_count | INTEGER | Yes |
| result_metadata_json | JSON | Yes |
| uncertainty_metadata_json | JSON | No |
| created_at | TIMESTAMP | Yes |

## Relationships

- experiment_run_id references experiment_runs.id.
- scenario_id references scenarios.id.

## Supported Result Statuses

- COMPLETE
- INCOMPLETE

## Constraints

- A scenario must belong to the same experiment as the execution run.
- experiment_run_id and scenario_id must form a unique combination.
- Complete results must contain all mandatory metrics.
- Incomplete results must remain unavailable for definitive recommendations.

Cross-entity experiment compatibility must be enforced through appropriate composite constraints or transactional application validation.

---

# 21. Table: metric_results

## Purpose

Store individual computed metric values and their interpretation metadata.

## Column Definitions

| Column | Type | Required |
|---|---|---|
| id | UUID | Yes |
| scenario_result_id | UUID | Yes |
| metric_code | TEXT | Yes |
| metric_definition_version | TEXT | Yes |
| value | REAL | No |
| unit | TEXT | Yes |
| availability_status | TEXT | Yes |
| lower_bound | REAL | No |
| upper_bound | REAL | No |
| uncertainty_method | TEXT | No |
| metadata_json | JSON | No |

## Relationships

- scenario_result_id references scenario_results.id.

## Supported Availability Statuses

- AVAILABLE
- UNAVAILABLE
- UNDEFINED
- NOT_APPLICABLE

## Rules

- AVAILABLE metrics must contain a valid finite numerical value.
- UNAVAILABLE and UNDEFINED metrics must not be converted into zero.
- Uncertainty bounds must follow the approved analytical methodology.
- metric_code must correspond to an approved metric definition.
- scenario_result_id and metric_code must form a unique combination.

Exact metric codes, calculation definitions and measurement units belong in analytics_engine.md.

---

# 22. Table: recommendations

## Purpose

Preserve advisory decisions generated from actual comparative analytical evidence.

## Column Definitions

| Column | Type | Required |
|---|---|---|
| id | UUID | Yes |
| experiment_id | UUID | Yes |
| experiment_run_id | UUID | Yes |
| selected_scenario_id | UUID | No |
| decision_outcome | TEXT | Yes |
| objective_code | TEXT | Yes |
| constraints_json | JSON | Yes |
| methodology_version | TEXT | Yes |
| explanation_json | JSON | Yes |
| limitations_json | JSON | Yes |
| created_at | TIMESTAMP | Yes |
| application_version | TEXT | Yes |

## Relationships

- experiment_id references experiments.id.
- experiment_run_id references experiment_runs.id.
- selected_scenario_id references scenarios.id when applicable.

## Supported Decision Outcomes

- ALTERNATIVE_PREFERRED
- BASELINE_PREFERRED
- INCONCLUSIVE
- NO_FEASIBLE_SCENARIO

## Constraints

- Recommendations require a completed compatible execution run.
- Selected scenarios must belong to the associated experiment.
- ALTERNATIVE_PREFERRED requires an alternative scenario reference.
- BASELINE_PREFERRED requires the baseline scenario reference.
- INCONCLUSIVE must not identify a preferred scenario.
- NO_FEASIBLE_SCENARIO must not identify a preferred scenario.

Recommendations must remain advisory.

No persistent recommendation record may trigger physical operational changes.

---

# 23. Table: recommendation_evidence

## Purpose

Associate recommendations with structured supporting analytical evidence.

## Column Definitions

| Column | Type | Required |
|---|---|---|
| id | UUID | Yes |
| recommendation_id | UUID | Yes |
| scenario_id | UUID | No |
| metric_result_id | UUID | No |
| evidence_type | TEXT | Yes |
| evidence_json | JSON | Yes |
| display_order | INTEGER | Yes |
| created_at | TIMESTAMP | Yes |

## Supported Evidence Categories

- OBJECTIVE
- METRIC_COMPARISON
- CONSTRAINT_EVALUATION
- UNCERTAINTY
- ELIGIBILITY
- ASSUMPTION
- LIMITATION

## Relationships

- recommendation_id references recommendations.id.
- scenario_id references scenarios.id when applicable.
- metric_result_id references metric_results.id when applicable.

## Integrity Rules

Evidence references must belong to the same analytical experiment and compatible execution run.

Evidence must originate from actual calculated results or declared assumptions.

Do not store unsupported AI-generated reasoning as verified analytical evidence.

---

# 24. Table: financial_calculations

## Purpose

Persist RevenueGuard's illustrative business opportunity calculations.

## Priority

P1 — Implement only when authorized.

## Column Definitions

| Column | Type | Required |
|---|---|---|
| id | UUID | Yes |
| experiment_run_id | UUID | Yes |
| baseline_scenario_id | UUID | Yes |
| comparison_scenario_id | UUID | Yes |
| calculation_type | TEXT | Yes |
| currency_code | TEXT | Yes |
| assumptions_json | JSON | Yes |
| result_amount_minor | INTEGER | Yes |
| methodology_version | TEXT | Yes |
| source_classification | TEXT | Yes |
| explanation_json | JSON | Yes |
| created_at | TIMESTAMP | Yes |

## Relationships

- experiment_run_id references experiment_runs.id.
- baseline_scenario_id references scenarios.id.
- comparison_scenario_id references scenarios.id.

## Rules

- The associated analytical execution must be complete.
- Required financial assumptions must be explicitly supplied.
- Zero and negative results must be preserved accurately.
- Currency must follow the approved application contract.
- Financial values must remain classified as illustrative.
- Changed assumptions create a separate calculation record.

Do not create fields representing verified financial losses unless an independently approved future specification supports them.

---

# 25. Table: benchmark_entities

## Purpose

Represent anonymous analytical entities for NetworkFlow.

## Priority

P2 — Optional.

## Column Definitions

| Column | Type | Required |
|---|---|---|
| id | UUID | Yes |
| anonymous_code | TEXT | Yes |
| display_name | TEXT | Yes |
| source_type | TEXT | Yes |
| metadata_json | JSON | No |
| created_at | TIMESTAMP | Yes |

## Constraints

- anonymous_code must be unique.
- Records must not identify real facility locations.
- Metadata must remain within approved aggregate information categories.

Do not include geographic coordinates, physical infrastructure descriptions, sensitive facility configurations or identifiable operational details.

---

# 26. Table: benchmark_summaries

## Purpose

Store compatible aggregate analytical summaries for optional benchmarking.

## Priority

P2 — Optional.

## Column Definitions

| Column | Type | Required |
|---|---|---|
| id | UUID | Yes |
| benchmark_entity_id | UUID | Yes |
| source_type | TEXT | Yes |
| coverage_start | TIMESTAMP | Yes |
| coverage_end | TIMESTAMP | Yes |
| methodology_version | TEXT | Yes |
| metrics_json | JSON | Yes |
| provenance_json | JSON | Yes |
| created_at | TIMESTAMP | Yes |

## Relationships

- benchmark_entity_id references benchmark_entities.id.

## Rules

- Coverage must be valid.
- Metric definitions must be identifiable.
- Comparisons must retain provenance.
- Incompatible analytical records must not be silently compared.
- Benchmarking must remain aggregate and anonymous.

---

# 27. Table: application_preferences

## Purpose

Preserve implemented application-level preferences.

## Priority

P2 — Optional.

## Column Definitions

| Column | Type | Required |
|---|---|---|
| id | UUID | Yes |
| preference_key | TEXT | Yes |
| preference_value_json | JSON | Yes |
| updated_at | TIMESTAMP | Yes |

## Constraints

- preference_key must be unique.
- Preference values must follow a supported schema.
- Unknown preference keys must be rejected.
- Preference changes must not alter historical analytical calculations.

Do not introduce user account fields merely to simulate enterprise authentication.

---

# 28. Dataset Versioning Strategy

Dataset identity and dataset contents must remain separate.

Example:

    Dataset A
        Version 1
        Version 2
        Version 3

An analytical record referencing Version 1 must continue to reference Version 1 after Version 2 becomes available.

The application should identify the latest accepted version through an explicit query or approved relationship.

Do not maintain redundant latest-version pointers unless transactional consistency is guaranteed.

## Content Fingerprint

Use a documented SHA-256 fingerprint of canonical accepted dataset contents.

Canonicalization must define:

- Field ordering.
- Record ordering.
- Timestamp representation.
- Numeric representation.
- Null representation.
- Character encoding.

Equivalent canonical dataset contents must produce equivalent fingerprints.

A content fingerprint supports integrity checking but does not independently establish source authenticity.

---

# 29. Analytical Configuration Versioning

The following configuration categories must have identifiable versions:

- Dataset schema.
- Dataset generator.
- Forecast methodology.
- Abstract experiment methodology.
- Metric definitions.
- Decision methodology.
- Financial calculation methodology.

Every completed analytical record must preserve its originating version references.

When a methodology changes, historical records must remain interpretable.

Do not silently recalculate historical results using a newer methodology.

Recalculation must create a separately identifiable result.

---

# 30. Timestamp Policy

Use UTC for persistent application timestamps.

Store timestamps using a consistent ISO 8601 representation.

Presentation-layer formatting may convert timestamps into the user's preferred local time.

The application must distinguish:

- Record creation time.
- Last permitted metadata update.
- Execution start time.
- Execution completion time.
- Analytical coverage periods.

Execution duration must be measured using an appropriate monotonic timing mechanism rather than relying solely on differences between wall-clock timestamps.

---

# 31. Foreign-Key Policy

Foreign-key enforcement must be enabled and verified for every SQLite database connection.

Required relationships must reject nonexistent parent identifiers.

Nullable foreign keys are permitted only where explicitly specified.

Default deletion behaviour for analytical records should be restrictive.

Do not automatically cascade deletion through historical datasets, forecasts, experiments and recommendations.

Where controlled cascade behaviour is proposed, document and verify its consequences before approval.

---

# 32. Database Indexing Strategy

Indexes should support actual application query patterns.

## Dataset Indexes

- Dataset status.
- Dataset source type.
- Dataset version association.
- Dataset version number.

## Aggregate Record Indexes

- Dataset version identifier.
- Ordered period index.
- Aggregate period reference.

## Forecast Indexes

- Dataset version identifier.
- Forecast status.
- Forecast creation timestamp.

## Experiment Indexes

- Dataset version identifier.
- Experiment status.
- Experiment creation timestamp.
- Scenario experiment association.
- Execution attempt association.

## Recommendation Indexes

- Experiment identifier.
- Execution run identifier.
- Decision outcome.
- Creation timestamp.

## Financial Calculation Indexes

- Experiment run identifier.
- Creation timestamp.

Do not create unnecessary duplicate indexes.

Review indexes already provided through primary-key and unique constraints.

Verify important query patterns using the reference fictional workload.

---

# 33. Transaction Management

## 33.1 Dataset Import Transaction

A successful import must atomically persist:

- Dataset identity when needed.
- Accepted dataset version.
- Aggregate records.
- Required validation information.
- Provenance metadata.

If persistence fails, the accepted dataset transaction must roll back.

A sanitized failed-import report may be written separately where appropriate.

## 33.2 Forecast Completion Transaction

A completed forecast must atomically persist:

- Required prediction values.
- Evaluation records.
- Method-selection metadata.
- Completion status.

A forecast cannot be marked complete before these records are committed.

## 33.3 Experiment Completion Transaction

A completed experiment run must atomically persist:

- Required scenario result records.
- Required metric values.
- Relevant reproducibility metadata.
- Completion status.

Do not maintain an open database write transaction throughout a long computational operation.

Execute the approved analytical calculation separately and use a bounded transaction to persist completed results.

## 33.4 Recommendation Transaction

Recommendation persistence must include:

- Decision record.
- Required supporting evidence.
- Original analytical references.

The recommendation and its mandatory evidence must be committed consistently.

## 33.5 Financial Calculation Transaction

Persist the calculation and its associated assumptions together.

---

# 34. Database Session Management

Database sessions must follow a documented lifecycle.

## Requirements

- Create sessions through centralized configuration.
- Avoid unrestricted global mutable sessions.
- Close sessions after use.
- Roll back unsuccessful transactions.
- Do not share an active session across unrelated concurrent operations.
- Keep transactions appropriately bounded.

Application services should coordinate transactions.

Repository functions should not independently commit partial operations when the caller requires atomicity.

---

# 35. SQLite Connection Configuration

The development team must evaluate appropriate SQLite connection settings.

Mandatory considerations include:

- Foreign-key enforcement.
- Controlled handling of database locking.
- Session lifecycle.
- Test database isolation.
- Supported concurrent access behaviour.
- Transaction consistency.

Write-ahead logging may be considered if justified by verified application behaviour.

Do not introduce undocumented database settings.

Record the chosen configuration and rationale in an architecture decision record.

---

# 36. Duplicate Record Handling

Differentiate between:

## Duplicate Dataset Content

Canonical content fingerprints can identify equivalent accepted dataset contents.

The application must define whether duplicate imports are rejected, reused or retained as explicitly separate records.

## Duplicate Requests

Repeated submission of the same operation must not unintentionally create duplicate completed analytical records.

## Intentional Re-Evaluation

Users may intentionally create a new forecast, analytical execution or recommendation.

Such records must remain separately identifiable.

Do not confuse deliberate repeated analysis with accidental duplicate submission.

The exact request-idempotency mechanism belongs in api_contracts.md.

---

# 37. Historical Record Preservation

Completed analytical records should normally be immutable.

Permitted changes may include:

- Display-name corrections.
- Descriptions.
- Archive metadata.
- Other explicitly supported non-analytical metadata.

Do not modify:

- Original analytical input associations.
- Completed calculation values.
- Original methodology references.
- Original decision evidence.
- Original financial assumptions.

Any necessary correction to analytical results must create a new auditable record.

---

# 38. Archive and Deletion Policy

Archiving is preferred over irreversible deletion of records with analytical dependencies.

## Archive Behaviour

- Remove archived datasets from default active selections where appropriate.
- Preserve historical analytical references.
- Retain underlying accepted records.

## Deletion Behaviour

Deletion is not a mandatory initial application capability.

If deletion is subsequently authorized:

- Identify dependent records.
- Communicate the consequences.
- Require appropriate confirmation.
- Enforce referential integrity.
- Verify the operation transactionally.

Do not create destructive cleanup routines without explicit authorization.

---

# 39. Database Migration Strategy

Use version-controlled database migrations.

## Migration Requirements

- Each migration must have a unique revision identifier.
- Migrations must follow an identifiable sequence.
- Migration scripts must be reviewed.
- Schema changes must correspond to approved requirements.
- Existing valid data must remain protected.
- Migration failures must be communicated accurately.

## Migration Verification

Verify:

- Fresh database initialization.
- Upgrade from a previously supported schema.
- Preservation of existing valid records.
- Expected constraints and indexes.
- Application compatibility following migration.

Destructive migrations require explicit approval and an appropriate recovery plan.

Do not rely exclusively on automatic ORM table creation as the complete migration strategy.

---

# 40. Database Backup and Recovery

Before operations that materially change persistent structures, establish an appropriate backup procedure.

Backups must remain within approved local storage.

Do not automatically upload database files to external services.

The development team must document:

- Supported backup procedure.
- Database consistency considerations.
- Recovery procedure.
- Backup verification.
- Known limitations.

A live SQLite database must be backed up using an appropriate consistent backup approach.

Simply copying an active database file may not preserve a consistent state in every configuration.

Automated enterprise backup infrastructure is outside the initial authorized scope.

---

# 41. Database Security

Database security requirements include:

- Parameterized queries.
- Validated application inputs.
- Restricted storage paths.
- Appropriate local filesystem permissions.
- Sanitized errors.
- No credentials embedded in source code.
- No unrestricted external database exposure.

The frontend must not directly access the database.

Database contents must not be automatically transmitted to external services.

SQLite does not provide complete enterprise identity management or database encryption by default.

Do not claim such capabilities unless separately implemented and verified.

---

# 42. Database Privacy Requirements

The database must not store:

- Customer names.
- Personal contact details.
- Payment credentials.
- Vehicle registration numbers.
- Biometric information.
- Surveillance footage.
- Precise facility coordinates.
- Physical equipment configurations.
- Sensitive infrastructure records.

Synthetic datasets must remain visibly classified.

Approved aggregate records must remain subject to the project's data-handling policy.

Unexpected sensitive fields must be rejected before accepted persistence.

---

# 43. Repository Architecture

The following repository responsibilities are proposed.

## DatasetRepository

- Retrieve dataset catalogue.
- Retrieve dataset versions.
- Create accepted dataset records.
- Retrieve aggregate information.
- Retrieve validation reports.

## ForecastRepository

- Create forecast records.
- Retrieve forecast metadata.
- Persist forecast points.
- Retrieve forecast evaluations.

## ExperimentRepository

- Create experiment configurations.
- Manage supported scenario records.
- Create execution attempts.
- Retrieve execution status.
- Persist analytical results.

## RecommendationRepository

- Create recommendation records.
- Persist supporting evidence.
- Retrieve historical recommendations.

## RevenueRepository

- Persist approved illustrative financial calculations.
- Retrieve historical calculation records.

## BenchmarkRepository

- Retrieve compatible anonymous aggregate summaries.

Repositories must not contain authoritative forecasting, experimental or recommendation calculations.

They manage persistence responsibilities.

---

# 44. Database Error Categories

The persistence layer must distinguish relevant error categories.

| Error | Meaning |
|---|---|
| RECORD_NOT_FOUND | Requested record does not exist |
| DUPLICATE_RECORD | Unique record requirement violated |
| INVALID_REFERENCE | Referenced parent record is invalid |
| CONSTRAINT_VIOLATION | Persistent constraint not satisfied |
| DATABASE_UNAVAILABLE | Required database cannot be accessed |
| DATABASE_BUSY | Database operation cannot currently complete |
| TRANSACTION_FAILED | Related persistence operation failed |
| MIGRATION_FAILED | Database schema upgrade failed |
| INCOMPATIBLE_RECORD | Stored record cannot support requested operation |

The exact API error mapping belongs in api_contracts.md.

Raw database exception details must not be exposed directly to users.

---

# 45. Database Verification Requirements

## DB-TST-001 — Database Initialization

Verify that a new database can be initialized using documented procedures.

## DB-TST-002 — Migration Consistency

Verify that the expected schema and migration revision are present.

## DB-TST-003 — Primary-Key Integrity

Verify that duplicate primary keys are rejected.

## DB-TST-004 — Foreign-Key Integrity

Verify that invalid parent references are rejected.

## DB-TST-005 — Required Field Validation

Verify that required persistent fields cannot be omitted.

## DB-TST-006 — Enumeration Constraints

Verify that unsupported lifecycle and source classification values are rejected.

## DB-TST-007 — Dataset Version Stability

Verify that a new dataset version does not modify historical analytical associations.

## DB-TST-008 — Dataset Import Rollback

Verify that a failed import does not create a partially accepted dataset.

## DB-TST-009 — Forecast Persistence

Verify that completed forecasting records can be retrieved correctly.

## DB-TST-010 — Experiment Persistence

Verify that complete analytical experiment records remain accessible.

## DB-TST-011 — Incomplete Result Handling

Verify that incomplete analytical results cannot support definitive recommendations.

## DB-TST-012 — Recommendation Compatibility

Verify that a recommendation cannot reference an unrelated scenario or execution run.

## DB-TST-013 — Recommendation Evidence

Verify that mandatory supporting evidence persists with its recommendation.

## DB-TST-014 — Financial Precision

Verify exact storage and retrieval of supported financial amounts, including negative and zero results.

Applicable only when RevenueGuard is implemented.

## DB-TST-015 — Restart Persistence

Verify that accepted records survive application restart.

## DB-TST-016 — Test Isolation

Verify that automated tests cannot accidentally modify normal application records.

## DB-TST-017 — Transaction Recovery

Verify appropriate rollback behaviour following controlled persistence failures.

## DB-TST-018 — Historical Record Integrity

Verify that new analytical operations do not overwrite previous completed results.

## DB-TST-019 — Schema Upgrade Preservation

Verify that an approved migration preserves representative existing records.

## DB-TST-020 — Database Privacy

Verify that unsupported sensitive data fields cannot enter accepted persistent records.

---

# 46. Database Requirement Traceability

| Requirement Group | Database Responsibility |
|---|---|
| PR-DAT-006 | Dataset provenance |
| PR-DAT-009 | Dataset persistence |
| PR-DAT-010 | Dataset version consistency |
| PR-FCT-007 | Forecast metadata |
| PR-FCT-009 | Forecast persistence |
| PR-SIM-007 | Reproducibility metadata |
| PR-SIM-011 | Experiment result persistence |
| PR-DEC-010 | Recommendation persistence |
| PR-REV-007 | Financial record persistence |
| PR-HIS-003 | Historical provenance |
| NFR-DAT | Persistent data integrity |
| NFR-REP | Analytical reproducibility |
| NFR-REL | Persistence reliability |
| NFR-PRV | Privacy-preserving storage |

The complete requirement mapping must be maintained in requirements_traceability.md.

---

# 47. Database Implementation Phases

## Phase 00 — Audit

Confirm:

- Database technology compatibility.
- ORM selection.
- Migration strategy.
- Database storage configuration.
- Identifier representation.
- Timestamp policy.
- Transaction management approach.

No application database implementation is authorized during Phase 00.

## Phase 01 — Foundation

Implement:

- Centralized database configuration.
- Database connection and session management.
- Migration infrastructure.
- Database initialization.
- Isolated test database support.

## Phase 02 — Data Studio

Implement:

- datasets.
- dataset_versions.
- aggregate_records.
- validation_reports.
- Associated repositories and verification.

## Phase 03 — Core Simulation

Implement authorized generic experiment persistence:

- experiments.
- scenarios.
- experiment_runs.
- scenario_results.
- metric_results.

Forecast-related foreign-key columns may be introduced during Phase 04 to avoid dependencies on tables that have not yet been created.

## Phase 04 — Forecasting

Implement:

- forecasts.
- forecast_points.
- forecast_evaluations.
- Forecast associations with compatible experiments.

## Phase 05 — Decision Engine

Implement:

- recommendations.
- recommendation_evidence.
- Comparative record retrieval.
- Recommendation integrity verification.

## Phase 06 — Frontend Integration

Verify complete frontend-to-backend persistence workflows and restart behaviour.

## Phase 07 — Business Intelligence

Implement:

- financial_calculations.
- Optional authorized benchmarking tables.
- Associated persistence verification.

## Phase 08 — Final Verification

Execute:

- Complete database regression testing.
- Fresh initialization verification.
- Migration verification.
- Data integrity checks.
- Persistence recovery checks.
- Documentation consistency review.

---

# 48. Outstanding Database Decisions

The following decisions must be confirmed during Phase 00 or their authorized implementation phase:

- Exact SQLAlchemy and Alembic versions.
- UUID representation and generation method.
- Canonical dataset hashing procedure.
- Final aggregate record schema.
- Exact JSON validation structures.
- Duplicate dataset import policy.
- Request-idempotency strategy.
- Execution recovery policy.
- Decimal rounding policy.
- Numerical tolerance policy.
- Supported dataset size limits.
- Database connection configuration.
- Backup and recovery procedure.

Do not silently treat unresolved decisions as finalized implementation requirements.

Record consequential decisions in architecture decision records.

---

# 49. Database Completion Criteria

The persistence layer is accepted when:

1. Database initialization succeeds.
2. Required migrations execute successfully.
3. Required tables contain approved constraints.
4. Foreign-key enforcement is verified.
5. Accepted datasets persist correctly.
6. Dataset versions remain stable.
7. Forecast records preserve their original associations.
8. Experiments and analytical results remain retrievable.
9. Recommendations preserve supporting evidence.
10. Incomplete operations remain distinguishable.
11. Transaction rollback works correctly.
12. Historical records remain intact.
13. Test databases remain isolated.
14. Applicable privacy requirements are satisfied.
15. Required database tests pass.
16. Database documentation matches the implementation.

The presence of ORM models alone does not establish successful persistence implementation.

Actual database operations must be verified.

---

# 50. Final Database Principle

The HP ForecourtIQ database is the authoritative persistence layer for application records and analytical history.

Every significant analytical result must remain traceable to its original inputs.

Every persistent relationship must remain valid.

Every completed analytical operation must have complete supporting records.

Every historical result must preserve its original context.

Every database change must be controlled, testable and documented.

The persistence architecture must support reliable product functionality without introducing unnecessary infrastructure complexity.

**HP ForecourtIQ — Predict. Simulate. Optimize.**
