# HP ForecourtIQ — Data Specification and Data Management Architecture

## Document Information

| Attribute | Value |
|---|---|
| Product | HP ForecourtIQ |
| Document | Data Specification |
| Version | 2.0 |
| Initial Data Schema | 1.0.0 |
| Supported Import Format | CSV |
| Internal Exchange Format | JSON |
| Persistence | SQLite |
| Processing Environment | Python and Pandas |
| Status | Proposed Engineering Specification |

---

# 1. Document Purpose

This document establishes the data architecture, supported data structures, data dictionary, validation policies, synthetic data generation requirements, dataset provenance, versioning and analytical suitability requirements for HP ForecourtIQ.

All analytical services must consume validated and consistently structured information.

The development agent must use this specification when implementing:

- Dataset generation.
- Dataset acquisition.
- CSV import.
- Data parsing.
- Data validation.
- Data quality assessment.
- Dataset persistence.
- Historical analytics.
- Forecast input preparation.
- Abstract computational experimentation.
- Analytical provenance.
- Dataset versioning.
- Data-related API contracts.
- Data verification.

The data-processing architecture must provide genuine functionality and preserve the distinction between generated information, approved observations and calculated analytical outputs.

---

# 2. Data Management Objectives

## DATA-OBJ-001 — Consistency

Maintain consistent data definitions throughout the application.

## DATA-OBJ-002 — Integrity

Prevent malformed, incompatible and incomplete records from becoming accepted analytical inputs.

## DATA-OBJ-003 — Provenance

Preserve the origin and classification of every accepted dataset.

## DATA-OBJ-004 — Reproducibility

Ensure that supported synthetic datasets can be regenerated using documented configuration and methodology.

## DATA-OBJ-005 — Analytical Suitability

Distinguish structural data validity from suitability for a specific analytical method.

## DATA-OBJ-006 — Privacy

Process only approved anonymous aggregate information.

## DATA-OBJ-007 — Historical Stability

Preserve the original data associated with completed analytical records.

## DATA-OBJ-008 — Extensibility

Support future approved schema versions without silently changing existing analytical definitions.

## DATA-OBJ-009 — Operational Independence

Enable the complete core application workflow without requiring unauthorized enterprise datasets.

## DATA-OBJ-010 — Data Transparency

Make relevant data assumptions, quality limitations and measurement definitions accessible to users.

---

# 3. Data Architecture

The application shall follow a controlled data-processing pipeline.

Input Source

→ Acquisition

→ Structural Validation

→ Record Validation

→ Dataset Consistency Validation

→ Source Classification

→ Canonicalization

→ Metadata Generation

→ Transactional Persistence

→ Analytical Suitability Assessment

→ Analytical Consumption

Every accepted dataset must pass the required validation stages before becoming available to analytical services.

Downstream analytical modules must not independently reinterpret unsupported input structures.

---

# 4. Supported Data Source Classifications

## 4.1 SYNTHETIC

Reproducibly generated fictional aggregate information.

Permitted uses:

- Application development.
- Software verification.
- Forecast methodology evaluation.
- Generic computational experimentation.
- Controlled comparative analysis.

Synthetic data must remain accurately classified throughout the application.

It must not be presented as actual HPCL operational information.

## 4.2 APPROVED_AGGREGATE

Anonymous aggregate information obtained through an appropriately authorized source.

Requirements:

- Appropriate authorization.
- Approved data structure.
- No identifying information.
- Documented source declaration.
- Successful application validation.

A user declaration of authorization does not independently certify source authenticity or data quality.

Approved observed data may be used for supported descriptive and forecasting services.

Computational service experimentation must remain within the authorized fictional and generic analytical scope.

## 4.3 Unsupported Data Sources

The application must not accept:

- Unauthorized enterprise database extracts.
- Personally identifiable customer information.
- Unapproved confidential business records.
- Surveillance recordings.
- Physical equipment configurations.
- Sensitive facility records.
- Live operational feeds requiring unauthorized access.

---

# 5. Data Classification Model

The application must distinguish between input data and analytical outputs.

| Classification | Meaning |
|---|---|
| Synthetic Dataset | Generated fictional aggregate information |
| Approved Aggregate Dataset | Authorized anonymous aggregate observations |
| Historical Summary | Calculation derived from accepted historical records |
| Forecast Estimate | Calculated prediction |
| Simulation Result | Result of a fictional computational experiment |
| Recommendation Outcome | Advisory analytical conclusion |
| Illustrative Financial Estimate | Calculation based on explicit economic assumptions |

These classifications must remain distinguishable in the frontend, API responses and exported records.

A forecast must not be represented as an observed value.

A computational experiment result must not be represented as verified real-world performance.

---

# 6. Canonical Data Schema

## 6.1 Schema Identification

Initial schema identifier:

    aggregate-service-v1

Initial schema version:

    1.0.0

The initial schema is deliberately restricted to anonymous aggregate service observations.

It does not represent a physical retail facility.

## 6.2 Required CSV Columns

| Column | Required | Data Type |
|---|---|---|
| period_index | Yes | Integer |
| period_start | Yes | ISO 8601 timestamp |
| demand_count | Yes | Integer |

## 6.3 Optional CSV Columns

| Column | Required | Data Type |
|---|---|---|
| completed_count | No | Nullable integer |

Additional fields require an explicitly approved schema revision.

The initial schema must not accept arbitrary additional columns.

## 6.4 Dataset Metadata

The following information is supplied through the import interface or dataset generator rather than repeated in every CSV record:

- Dataset name.
- Description.
- Source classification.
- Schema version.
- Period frequency.
- Dataset assumptions.
- Source declaration.
- Relevant generation metadata.

## 6.5 Schema Design Rationale

The initial schema provides a common foundation for:

- Historical aggregate summaries.
- Time-series analysis.
- Forecasting.
- Data validation.
- Analytical provenance.
- Dataset versioning.

More complex input requirements must not be introduced without a documented analytical need.

---

# 7. Data Dictionary

## DATA-FLD-001 — period_index

**Description:** Zero-based position of an observation within an ordered aggregate sequence.

**Type:** Integer.

**Required:** Yes.

**Minimum:** Zero.

**Null permitted:** No.

### Validation Rules

- Must be an integer.
- Must be non-negative.
- Must be unique within a dataset version.
- Must correspond to chronological record ordering.
- Must begin at zero.
- Must follow the approved sequential-index policy.

Invalid or duplicated indexes must produce validation feedback.

---

## DATA-FLD-002 — period_start

**Description:** Start timestamp associated with an aggregate observation period.

**Type:** ISO 8601 timestamp.

**Required:** Yes.

**Null permitted:** No.

### Validation Rules

- Must represent a valid timestamp.
- Must contain explicit timezone information.
- Must be convertible to the approved UTC representation.
- Must correspond to the configured dataset frequency.
- Must be unique within the accepted analytical sequence.
- Must increase consistently with period_index.

Unparseable timestamps must be rejected.

The application must not silently infer an unspecified timezone.

---

## DATA-FLD-003 — demand_count

**Description:** Aggregate count of service-demand observations associated with a documented analytical period.

**Type:** Integer.

**Required:** Yes.

**Minimum:** Zero.

**Unit:** Count.

**Null permitted:** No.

### Validation Rules

- Must be an integer.
- Must be non-negative.
- Must not contain non-finite numeric values.
- Must not contain unsupported text.
- Must comply with documented software numerical limits.

The field represents an aggregate analytical observation.

It does not identify individual customers or physical equipment.

---

## DATA-FLD-004 — completed_count

**Description:** Optional aggregate count of completed generic service observations.

**Type:** Integer.

**Required:** No.

**Minimum:** Zero when supplied.

**Unit:** Count.

**Null permitted:** Yes.

### Validation Rules

- Must be a non-negative integer when supplied.
- Empty values may represent missing observations.
- Missing values must not be interpreted as zero.
- Unsupported numeric values must be rejected.

Do not automatically require completed_count to be less than or equal to demand_count for an individual period.

Aggregate completions may reflect observations associated with earlier periods.

The application must not infer individual customer outcomes from aggregate count differences.

---

# 8. Data Frequency Policy

The initial data architecture supports regularly spaced aggregate analytical sequences.

Proposed frequency identifiers:

- DAILY
- WEEKLY

Additional frequencies require approval and corresponding validation rules.

Every accepted dataset must declare its analytical frequency.

The application must verify whether consecutive timestamps correspond to the declared frequency.

Mixed-frequency datasets are not supported in the initial schema.

The initial forecasting implementation must use compatible regularly ordered historical sequences.

Any missing-period handling must follow the documented policy rather than silently inserting generated observations.

The supported frequencies are software-level analytical choices and must not be presented as verified HPCL reporting conventions.

---

# 9. Example CSV Structure

The following records illustrate the approved file structure using a fictional aggregate sequence.

    period_index,period_start,demand_count,completed_count
    0,2026-01-01T00:00:00Z,100,96
    1,2026-01-02T00:00:00Z,108,103
    2,2026-01-03T00:00:00Z,105,
    3,2026-01-04T00:00:00Z,112,110
    4,2026-01-05T00:00:00Z,98,99

These values are documentation fixtures illustrating schema behaviour only.

They do not represent an actual HPCL outlet.

The five-record example is not necessarily sufficient for forecasting.

Structural acceptance and analytical suitability must remain separate.

---

# 10. Dataset Metadata Specification

Every accepted dataset version must preserve the following metadata.

| Field | Type | Required |
|---|---|---|
| dataset_id | UUID | Yes |
| dataset_version_id | UUID | Yes |
| dataset_name | String | Yes |
| description | String or null | No |
| source_type | Enumeration | Yes |
| schema_version | String | Yes |
| frequency | Enumeration | Yes |
| record_count | Integer | Yes |
| coverage_start | Timestamp | Yes |
| coverage_end | Timestamp | Yes |
| content_hash | String | Yes |
| validation_status | Enumeration | Yes |
| created_at | Timestamp | Yes |
| assumptions | Structured object | Yes |
| generator_version | String or null | Conditional |
| generation_seed | String or null | Conditional |

## Metadata Authority

The backend must calculate:

- Record count.
- Coverage.
- Content fingerprint.
- Validation status.
- Creation timestamp.

These values must not be accepted blindly from frontend input.

## Conditional Metadata

Synthetic datasets must preserve generation metadata when generated through the supported application generator.

Imported synthetic datasets without a known generator must explicitly identify generation provenance as unavailable.

---

# 11. CSV Import Restrictions

## DATA-IMP-001 — Supported Format

The initial import implementation supports CSV files only.

Excel workbooks, executable files, archives and arbitrary document formats are unsupported.

## DATA-IMP-002 — Encoding

Support UTF-8 encoding.

UTF-8 files containing a byte-order mark may be supported.

Unsupported encodings must produce clear validation errors.

## DATA-IMP-003 — Delimiter

The initial supported delimiter is a comma.

Automatic acceptance of arbitrary delimiter formats is not required.

## DATA-IMP-004 — File Size

Proposed maximum import file size:

    10 MB

This is a software resource-protection limit, not a business-data requirement.

The value must be reviewed during Phase 00.

## DATA-IMP-005 — Record Count

Proposed maximum accepted records per dataset:

    100,000

Reference performance testing shall use the 10,000-record workload established in the NFR specification.

## DATA-IMP-006 — Headers

Required headers must be present exactly once.

Unexpected headers must be rejected.

Duplicate headers must be rejected.

## DATA-IMP-007 — Filename Handling

Original filenames must not determine unrestricted application storage paths.

Use controlled application-generated identifiers when temporary storage is necessary.

## DATA-IMP-008 — Empty Content

Reject empty files and header-only files.

## DATA-IMP-009 — File Retention

Raw imported files should not be retained unless a documented requirement justifies retention.

Persist validated canonical records and necessary metadata.

## DATA-IMP-010 — Input Safety

Imported content must be treated exclusively as data.

The application must not execute embedded content, commands or expressions.

---

# 12. Data Validation Pipeline

Validation must occur through clearly separated stages.

## Stage 01 — File-Level Validation

Check:

- File availability.
- Supported file type.
- File size.
- Supported encoding.
- Non-empty content.

Failure prevents further processing.

## Stage 02 — Structural Validation

Check:

- Required columns.
- Duplicate headers.
- Unsupported columns.
- Consistent row structure.
- Supported schema version.

## Stage 03 — Record-Level Validation

Check:

- Required values.
- Integer parsing.
- Timestamp parsing.
- Permitted value ranges.
- Nullability.
- Finite numeric values.

## Stage 04 — Dataset-Level Validation

Check:

- Duplicate observations.
- Sequential indexes.
- Chronological ordering.
- Frequency consistency.
- Overall coverage.
- Source classification.
- Required metadata.

## Stage 05 — Canonicalization

Convert accepted values into the approved internal representations.

## Stage 06 — Provenance Generation

Prepare backend-generated metadata and content fingerprint.

## Stage 07 — Transactional Persistence

Persist accepted dataset records and validation information together.

## Stage 08 — Analytical Suitability

Evaluate method-specific requirements separately.

An analytical suitability warning must not automatically invalidate an otherwise structurally valid dataset.

---

# 13. Data Validation Rule Register

| Rule ID | Validation Rule | Classification |
|---|---|---|
| DV-001 | File must be present | Error |
| DV-002 | File format must be supported | Error |
| DV-003 | File must satisfy size restrictions | Error |
| DV-004 | Encoding must be supported | Error |
| DV-005 | Required headers must exist | Error |
| DV-006 | Duplicate headers prohibited | Error |
| DV-007 | Unsupported columns prohibited | Error |
| DV-008 | Dataset must contain records | Error |
| DV-009 | Row structure must be consistent | Error |
| DV-010 | period_index must be an integer | Error |
| DV-011 | period_index must be non-negative | Error |
| DV-012 | period_index must be unique | Error |
| DV-013 | Required timestamps must be valid | Error |
| DV-014 | Timestamp timezone must be explicit | Error |
| DV-015 | Timestamp ordering must be consistent | Error |
| DV-016 | demand_count must be present | Error |
| DV-017 | demand_count must be an integer | Error |
| DV-018 | demand_count must be non-negative | Error |
| DV-019 | completed_count must be valid when supplied | Error |
| DV-020 | Non-finite numerical values prohibited | Error |
| DV-021 | Unsupported source classification prohibited | Error |
| DV-022 | Unsupported schema version prohibited | Error |
| DV-023 | Dataset must satisfy record-count limits | Error |
| DV-024 | Frequency must be supported | Error |
| DV-025 | Required provenance metadata must exist | Error |
| DV-026 | Missing optional completion observations | Warning |
| DV-027 | Missing expected analytical periods | Warning |
| DV-028 | Insufficient forecasting history | Suitability warning |
| DV-029 | Constant historical demand sequence | Informational |
| DV-030 | Missing synthetic generation provenance | Warning |

Rule identifiers must remain stable.

Any revision to rule meaning or classification must be documented and approved.

---

# 14. Validation Severity Model

## ERROR

A blocking violation of the accepted data contract.

Datasets containing unresolved errors must not be accepted.

## WARNING

A condition that does not necessarily invalidate the dataset but may affect interpretation or analytical suitability.

Warnings must remain accessible after import.

## INFORMATION

A relevant dataset characteristic that does not indicate a validation failure.

## SUITABILITY_WARNING

A method-specific limitation preventing or restricting a particular analytical operation.

A suitability warning must not be confused with a structural validation error.

---

# 15. Validation Status Model

Supported statuses:

- PASSED
- PASSED_WITH_WARNINGS
- FAILED

## PASSED

No blocking errors or relevant warnings.

## PASSED_WITH_WARNINGS

No blocking errors, but one or more documented warnings exist.

## FAILED

At least one blocking validation error exists.

Only PASSED and PASSED_WITH_WARNINGS datasets may become accepted application datasets.

Analytical methods must still perform independent suitability checks.

---

# 16. Validation Issue Contract

Each validation issue should follow a consistent structure.

    {
      "rule_id": "DV-017",
      "severity": "ERROR",
      "field": "demand_count",
      "row_number": 4,
      "message": "Demand count must be a non-negative integer."
    }

Row numbers must correspond to a documented file-reading convention.

The recommended convention is one-based physical CSV line numbering, including the header.

For file-level errors, row_number may be null.

Do not include unrestricted raw field contents in validation responses.

## Validation Report Contract

    {
      "status": "FAILED",
      "examined_record_count": 10,
      "error_count": 1,
      "warning_count": 0,
      "issues": [],
      "issues_truncated": false,
      "validator_version": "1.0.0"
    }

Actual issue records must populate the issues collection.

The application must limit excessively large error-response payloads while preserving accurate total counts.

Proposed maximum returned issue details:

    100

---

# 17. Missing-Value Policy

## 17.1 Required Values

Missing values in required fields produce blocking validation errors.

Required fields:

- period_index
- period_start
- demand_count

## 17.2 Optional Values

Missing completed_count values are permitted.

They must remain null in persistent records and API responses.

## 17.3 Zero Values

Zero is a valid observed count.

Zero must not be interpreted as missing data.

## 17.4 Missing Analytical Periods

A dataset containing gaps in its declared analytical frequency may remain structurally acceptable with appropriate warnings.

Forecasting methods requiring uninterrupted sequences must reject unsuitable coverage or require an explicitly approved data-preparation policy.

## 17.5 Imputation Restrictions

Automatic statistical imputation is not part of the initial data-processing implementation.

Do not silently:

- Fill missing observations with zero.
- Insert generated demand observations.
- Interpolate absent periods.
- Replace missing values with averages.

Any future imputation functionality must be separately specified and tested.

---

# 18. Duplicate Record Policy

## 18.1 Duplicate Period Index

Reject repeated period_index values within the same dataset version.

## 18.2 Duplicate Timestamp

Reject repeated analytical timestamps within the same dataset version.

## 18.3 Equivalent Dataset Content

Equivalent canonical dataset contents may be identified using the content fingerprint.

Proposed policy:

If a newly submitted dataset has equivalent accepted content, compatible frequency and the same source classification as an existing dataset, return the existing accepted version with an explicit duplicate-content indication.

Do not create unnecessary duplicate persistent records.

## 18.4 Intentional Separate Dataset

If maintaining separate logical datasets with identical contents becomes a requirement, introduce an explicit approved operation.

Do not silently combine unrelated source classifications or provenance declarations.

## 18.5 Conflicting Records

Reject ambiguous duplicate records rather than selecting one arbitrarily.

---

# 19. Chronological Ordering Policy

Accepted aggregate records must follow a consistent chronological sequence.

The application shall validate the relationship between period_index and period_start.

The canonical internal representation must be ordered by period_index.

The record sequence must not contain contradictory chronological information.

Data preparation must not reorder observations in a manner that changes their original analytical interpretation.

Forecast evaluation must preserve chronological boundaries.

Randomly shuffling time-series observations before evaluation is prohibited.

---

# 20. Canonicalization Specification

Canonicalization prepares validated records for consistent persistence and integrity verification.

## Canonical Field Order

1. period_index
2. period_start
3. demand_count
4. completed_count

## Canonical Record Order

Ascending period_index.

## Timestamp Representation

UTC ISO 8601 with a consistent representation.

## Integer Representation

Canonical base-10 integer values.

## Null Representation

JSON null.

## Character Encoding

UTF-8.

## Serialization

Use a deterministic JSON serialization convention.

Exclude mutable display metadata from the canonical observation-content fingerprint.

Include:

- Schema version.
- Analytical frequency.
- Ordered canonical observation records.

The canonical representation must be documented and independently verified.

---

# 21. Content Fingerprint

Use SHA-256 to calculate the fingerprint of canonical dataset contents.

The fingerprint supports:

- Duplicate-content detection.
- Dataset integrity checking.
- Historical analytical traceability.
- Reproducibility verification.

Equivalent canonical contents must produce an equivalent fingerprint.

Changing a canonical observation must produce a different fingerprint.

A content fingerprint does not independently verify:

- Source authorization.
- Real-world accuracy.
- Authenticity of observed information.
- Statistical representativeness.

Do not present hashing as proof that a dataset is genuine HPCL data.

---

# 22. Dataset Versioning

The application must separate logical dataset identity from immutable dataset versions.

Example:

    Aggregate Dataset A
    ├── Version 1
    ├── Version 2
    └── Version 3

Each accepted version preserves:

- Canonical contents.
- Content fingerprint.
- Schema version.
- Coverage.
- Provenance.
- Validation information.
- Creation timestamp.

Forecasts and other dependent analytical records must reference specific immutable versions.

Replacing the active dataset must not overwrite historical analytical inputs.

---

# 23. Synthetic Data Generation Architecture

The application must provide reproducibly generated fictional aggregate datasets.

Synthetic datasets are necessary to enable independent software development and verification while representative authorized enterprise information remains unavailable.

The generator must not attempt to reconstruct real HPCL facilities or reproduce confidential operational conditions.

## Generator Objectives

- Produce valid aggregate sequences.
- Provide varied fictional numerical patterns.
- Support controlled software evaluation.
- Preserve generation provenance.
- Enable reproducibility testing.
- Support expected success and failure conditions.

## Generator Output

Every generated dataset must satisfy the same accepted schema as imported datasets.

Generated records must pass the normal validation pipeline.

The generator must not bypass validation merely because the application created the data internally.

---

# 24. Synthetic Dataset Catalogue

The initial application should provide a small catalogue of fictional aggregate analytical profiles.

## SYN-PROFILE-001 — Stable Sequence

Purpose:

Evaluate application behaviour with relatively consistent historical numerical observations.

## SYN-PROFILE-002 — Trending Sequence

Purpose:

Evaluate whether supported forecasting methods handle gradual changes in fictional aggregate observations.

## SYN-PROFILE-003 — Periodic Sequence

Purpose:

Evaluate forecasting and visualization behaviour with recurring mathematical patterns.

## SYN-PROFILE-004 — Variable Sequence

Purpose:

Evaluate application behaviour when a fictional aggregate sequence contains substantial variation.

## SYN-PROFILE-005 — Sparse Sequence

Purpose:

Evaluate suitability checks for limited historical information.

## SYN-PROFILE-006 — Constant Sequence

Purpose:

Evaluate zero-variation conditions and numerical stability.

## SYN-PROFILE-007 — Zero-Value Sequence

Purpose:

Verify correct handling of valid zero-valued observations.

These profiles are mathematical test environments.

They do not represent actual station categories, operating schedules, infrastructure characteristics or verified retail conditions.

---

# 25. Synthetic Generation Metadata

Each generated dataset must preserve:

| Field | Description |
|---|---|
| generator_code | Identifies the supported generator |
| generator_version | Identifies the implementation version |
| profile_code | Identifies the fictional numerical pattern |
| seed | Controlled randomness identifier |
| record_count | Number of generated records |
| frequency | Declared analytical frequency |
| coverage_start | Starting analytical reference |
| configuration | Approved generator configuration |
| generated_at | Creation timestamp |

Generation configuration must follow a strict versioned schema.

Do not expose unrestricted generator configuration fields.

The precise numerical generation implementation must remain based on controlled fictional time-series patterns.

---

# 26. Reproducibility Requirements

The same supported:

- Generator version.
- Configuration.
- Randomness metadata.
- Dependency environment.

Must reproduce equivalent canonical observation contents.

Generated UUIDs and creation timestamps may differ without affecting content equivalence.

Reproducibility verification must compare canonical dataset contents or their fingerprints.

It must not compare only the number of generated records.

Different dependency versions may alter computational behaviour and must be treated according to the reproducibility policy.

---

# 27. Historical Analytics Data Preparation

Historical analytics services must consume accepted dataset versions.

Supported descriptive summaries may include:

- Number of observations.
- Total aggregate demand.
- Mean observed count.
- Median observed count.
- Minimum observed count.
- Maximum observed count.
- Standard deviation where defined.
- Number of zero-valued observations.
- Available completion observation count.
- Missing optional observation count.
- Analytical coverage.

All calculations must use documented definitions.

Statistics must not be calculated using invented replacements for missing observations.

If a metric is unavailable or mathematically undefined, preserve the appropriate availability status.

Exact calculation definitions belong in analytics_engine.md.

---

# 28. Forecast Input Preparation

Forecasting services must receive a validated ordered analytical sequence.

The primary forecasting target for schema version 1.0.0 is:

    demand_count

The forecasting input must preserve:

- Dataset version identifier.
- Ordered historical values.
- Associated analytical periods.
- Frequency.
- Source classification.
- Relevant data quality information.
- Methodology configuration.

Optional completion observations must not automatically become forecasting features.

Additional forecasting variables require documented justification and an approved methodology.

Forecasting services must not use future observations during historical evaluation.

---

# 29. Forecast Suitability Requirements

Proposed initial method-specific suitability rules:

## Baseline Forecast

- Accepted dataset version.
- Supported analytical frequency.
- Sufficient ordered observations.
- No unsupported numerical values.

## Candidate Forecast

- Accepted dataset version.
- Sufficient historical information for the selected method.
- Required chronological evaluation coverage.
- Compatible period frequency.
- No unresolved method-specific data incompatibilities.

The exact minimum observation count must be specified by the approved forecasting methodology.

Do not introduce a universal minimum that conflicts with method-specific requirements.

A dataset containing five valid records may be accepted by Data Studio while remaining unsuitable for an evaluated forecasting workflow.

---

# 30. Abstract Experiment Input Boundary

The computational experimentation engine must use approved generic fictional inputs.

The input-preparation service must maintain an explicit distinction between:

- Historical aggregate observations.
- Forecast estimates.
- Fictional experiment assumptions.

Forecasts or observed aggregate information must not automatically become detailed physical service configurations.

The experiment configuration must explicitly identify its fictional analytical assumptions.

The application must not ingest or infer:

- Physical fuel infrastructure arrangements.
- Equipment operating parameters.
- Sensitive facility conditions.
- Actual resource vulnerabilities.
- Safety-critical configurations.
- Site-specific operational weaknesses.

The experiment input schema must remain within the approved abstract analytical model established in analytics_engine.md.

---

# 31. Analytical Output Data Contract

Significant analytical outputs must preserve their originating data context.

Required output metadata categories:

- Result identifier.
- Input record identifiers.
- Source classification.
- Methodology version.
- Calculation timestamp.
- Relevant assumptions.
- Measurement definitions.
- Availability information.
- Applicable limitations.

An analytical output must not be treated as an accepted historical observation.

Forecast estimates and fictional computational results must remain separately classified.

---

# 32. Measurement Unit Policy

Use a centralized registry of approved analytical units.

Initial unit categories:

| Unit Code | Meaning |
|---|---|
| COUNT | Aggregate observation count |
| PERIOD | Number of analytical periods |
| RATIO | Dimensionless ratio |
| PERCENT | Percentage |
| MINOR_CURRENCY_UNIT | Smallest supported currency unit |

Additional abstract analytical metric units must be established in analytics_engine.md.

The frontend must use the unit supplied by the approved metric definition.

Do not infer units from chart labels or variable names.

Unit conversions must follow documented and tested rules.

---

# 33. Numerical Integrity

Data-processing operations must detect unsupported numerical conditions.

Prohibited values include:

- NaN.
- Positive infinity.
- Negative infinity.
- Invalid numeric strings.
- Values exceeding approved software numerical bounds.

Count fields must not silently accept fractional values.

Do not truncate a decimal input into an integer merely to satisfy the schema.

Boolean values must not be accepted as numeric observations.

Numerical rounding must follow the relevant calculation or display policy.

---

# 34. Financial Assumption Data

RevenueGuard accepts financial assumptions only when its implementation is authorized.

Financial assumptions must:

- Be explicitly supplied.
- Have documented units.
- Have a supported currency.
- Be associated with the relevant analytical calculation.
- Remain independently identifiable.
- Retain their illustrative classification.

No official HPCL financial assumption may be fabricated.

The application must not silently substitute default monetary values when required information is unavailable.

Financial data structures must follow database_schema.md and the approved financial calculation methodology.

---

# 35. Data Privacy Architecture

The application must apply data minimization.

Accepted observation records do not require:

- Customer names.
- Contact details.
- Registration numbers.
- Transaction identifiers linked to individuals.
- Payment credentials.
- Images.
- Surveillance data.
- Physical location details.
- Sensitive equipment information.

Unexpected columns must be rejected under the approved schema policy.

Dataset names and descriptions must also follow reasonable input restrictions.

Users must be instructed not to include identifying or confidential information in free-text fields.

Structural validation cannot independently guarantee that information has been properly anonymized.

---

# 36. Data Storage Policy

Accepted canonical records shall be persisted through the approved SQLite persistence layer.

Proposed storage organization:

    data/
    ├── synthetic/
    ├── imports/
    ├── storage/
    └── exports/

Normal application data must remain separate from test data.

Temporary import files must be cleaned up through controlled application behaviour when retention is unnecessary.

The system must not automatically publish or upload datasets to external services.

Filesystem paths must remain application-managed and configurable.

---

# 37. Data Export Policy

Exports are implemented only when authorized.

Supported exports should preserve:

- Dataset or analytical result identifier.
- Relevant record identifiers.
- Source classification.
- Schema version.
- Measurement units.
- Relevant assumptions.
- Calculated values.
- Methodology version where applicable.

CSV exports must use appropriate safe serialization.

Untrusted text fields must be handled safely when exporting information intended for spreadsheet software.

Exported results must not introduce unsupported business-impact statements.

Export behaviour must be independently verified.

---

# 38. Data Quality Assessment

Data Studio must provide a meaningful data quality summary.

Supported quality dimensions include:

## Structural Validity

Whether accepted records conform to the approved schema.

## Completeness

Whether required observations and optional information are present.

## Consistency

Whether records follow the declared measurement and chronological conventions.

## Uniqueness

Whether required observation identifiers are unique.

## Provenance Availability

Whether required source and metadata information exists.

## Analytical Suitability

Whether the dataset meets a requested analytical method's requirements.

Do not calculate an arbitrary overall data quality percentage.

If a composite quality score is introduced later, its methodology and interpretation must be explicitly defined and verified.

---

# 39. Data Quality Summary Contract

The backend should provide a structured dataset quality summary containing:

    {
      "dataset_version_id": "uuid",
      "validation_status": "PASSED_WITH_WARNINGS",
      "record_count": 100,
      "required_field_errors": 0,
      "duplicate_record_count": 0,
      "missing_optional_count": 5,
      "frequency_consistent": true,
      "warnings": []
    }

Numerical values illustrate the contract structure only.

Actual values must be calculated from accepted records and validation evidence.

If warnings are present, the corresponding warning details must be accessible.

---

# 40. Data Studio Presentation Requirements

The Data Studio interface must display:

- Dataset name.
- Source classification.
- Dataset version.
- Schema version.
- Record count.
- Coverage.
- Frequency.
- Validation status.
- Relevant warnings.
- Available aggregate summaries.
- Supported analytical suitability.
- Dataset preview.

Dataset previews must use bounded pagination.

The interface must not display every record simultaneously for large datasets.

Dataset selection must update the active analytical context consistently.

A newly selected dataset must not overwrite historical analytical records.

---

# 41. Dataset Lifecycle

Supported logical dataset states:

- ACTIVE
- ARCHIVED

Dataset acceptance is determined separately through validation status.

## ACTIVE

Available for supported analytical selection.

## ARCHIVED

Excluded from default active dataset selection where appropriate but preserved for historical references.

Rejected imports are not active datasets.

Archiving must not remove the underlying records required to interpret completed analytical results.

Irreversible deletion is not mandatory within the initial product scope.

---

# 42. Dataset Processing Failure Behaviour

## Invalid File

Reject the import and provide appropriate validation feedback.

## Invalid Record

Identify the relevant field and validation rule.

## Unsupported Schema

Prevent processing and communicate supported schema requirements.

## Persistence Failure

Roll back the accepted dataset transaction.

## Duplicate Content

Follow the approved duplicate-content policy and clearly communicate the outcome.

## Insufficient Analytical History

Preserve the accepted dataset while preventing unsupported forecasting.

## Backend Unavailability

Communicate the failure and allow appropriate retry behaviour.

Do not generate fictional replacement data automatically when an import or analytical operation fails.

---

# 43. Data API Integration

The data-processing architecture must support the interfaces established in api_contracts.md.

Relevant endpoints:

- GET /api/v1/datasets
- POST /api/v1/datasets/generate
- POST /api/v1/datasets/import
- GET /api/v1/datasets/{dataset_id}
- GET /api/v1/datasets/{dataset_id}/versions
- GET /api/v1/dataset-versions/{version_id}
- GET /api/v1/dataset-versions/{version_id}/records
- GET /api/v1/dataset-versions/{version_id}/summary
- GET /api/v1/dataset-versions/{version_id}/validation
- GET /api/v1/dataset-versions/{version_id}/suitability

The API must expose validated application contracts rather than unrestricted internal database objects.

---

# 44. Proposed Backend Data Modules

The data-processing implementation may follow this organization:

    backend/app/
    ├── schemas/
    │   ├── dataset.py
    │   ├── aggregate_record.py
    │   └── validation.py
    ├── services/
    │   ├── dataset_service.py
    │   └── data_quality_service.py
    ├── repositories/
    │   └── dataset_repository.py
    ├── analytics/
    │   └── descriptive/
    └── data_processing/
        ├── csv_parser.py
        ├── validators.py
        ├── canonicalization.py
        ├── fingerprint.py
        ├── provenance.py
        └── generators/

This structure defines proposed responsibilities.

The final organization must remain consistent with technical_implementation.md.

Do not introduce unnecessary modules that have no implemented responsibility.

---

# 45. Data Processing Module Responsibilities

## CSV Parser

Convert supported CSV content into structured records.

## Structural Validator

Verify file headers and row structure.

## Record Validator

Verify field-level data contracts.

## Dataset Validator

Verify consistency across accepted observations.

## Canonicalization Service

Convert accepted records into deterministic internal representations.

## Fingerprint Service

Calculate canonical content fingerprints.

## Provenance Service

Prepare source and version metadata.

## Synthetic Generator

Generate reproducible fictional aggregate sequences.

## Dataset Repository

Manage persistent records.

## Dataset Service

Coordinate validation, provenance, persistence and application-level operations.

## Data Quality Service

Calculate and communicate supported data quality information.

Significant responsibilities must remain independently testable.

---

# 46. Data Verification Catalogue

## DATA-TST-001 — Valid CSV Import

Verify that a supported aggregate CSV is accepted and persisted.

## DATA-TST-002 — Missing Required Header

Verify that missing required columns cause rejection.

## DATA-TST-003 — Unexpected Header

Verify that unsupported fields are rejected.

## DATA-TST-004 — Duplicate Header

Verify that duplicate CSV headers are rejected.

## DATA-TST-005 — Empty File

Verify rejection of empty file content.

## DATA-TST-006 — Header-Only File

Verify rejection when no observation records exist.

## DATA-TST-007 — Invalid Integer

Verify rejection of invalid count-field values.

## DATA-TST-008 — Fractional Count

Verify that fractional counts are not silently converted into integers.

## DATA-TST-009 — Negative Count

Verify rejection of negative observation counts.

## DATA-TST-010 — Valid Zero

Verify that zero-valued observations remain valid.

## DATA-TST-011 — Missing Required Value

Verify rejection of missing required field values.

## DATA-TST-012 — Missing Optional Value

Verify that missing optional observations remain null.

## DATA-TST-013 — Invalid Timestamp

Verify rejection of unparseable timestamps.

## DATA-TST-014 — Missing Timezone

Verify rejection of timestamps without the required timezone information.

## DATA-TST-015 — Duplicate Index

Verify rejection of repeated analytical indexes.

## DATA-TST-016 — Duplicate Timestamp

Verify rejection of repeated analytical timestamps.

## DATA-TST-017 — Chronological Inconsistency

Verify detection of incompatible record ordering.

## DATA-TST-018 — Missing Analytical Period

Verify appropriate warning and suitability behaviour.

## DATA-TST-019 — Unsupported Frequency

Verify rejection of unsupported frequency declarations.

## DATA-TST-020 — Unsupported Schema

Verify rejection of an incompatible schema version.

## DATA-TST-021 — Unsupported Encoding

Verify meaningful handling of incompatible file encoding.

## DATA-TST-022 — File Size Limit

Verify rejection of files exceeding the approved import limit.

## DATA-TST-023 — Record Count Limit

Verify enforcement of the approved dataset-size restriction.

## DATA-TST-024 — Synthetic Generation

Verify generation of schema-compliant fictional aggregate records.

## DATA-TST-025 — Synthetic Reproducibility

Verify equivalent canonical contents for equivalent supported generation inputs.

## DATA-TST-026 — Content Fingerprint

Verify stable fingerprints for equivalent canonical contents.

## DATA-TST-027 — Changed Content Fingerprint

Verify that changed canonical observations produce a different fingerprint.

## DATA-TST-028 — Source Classification

Verify preservation of source classification throughout import and retrieval.

## DATA-TST-029 — Duplicate Dataset Content

Verify the approved duplicate-content handling policy.

## DATA-TST-030 — Dataset Version Stability

Verify historical references remain associated with the original dataset version.

## DATA-TST-031 — Analytical Suitability

Verify that structural validity and forecast suitability remain separate.

## DATA-TST-032 — Historical Summary Accuracy

Verify calculated descriptive summaries against controlled fixtures.

## DATA-TST-033 — Non-Finite Numeric Rejection

Verify rejection of unsupported numeric representations.

## DATA-TST-034 — Privacy Validation

Verify rejection of unsupported identifying and sensitive fields.

## DATA-TST-035 — Import Transaction Rollback

Verify that a controlled persistence failure does not create partial accepted records.

## DATA-TST-036 — Validation Report Accuracy

Verify that reported error and warning counts correspond to actual findings.

## DATA-TST-037 — Dataset Restart Persistence

Verify accepted dataset retrieval after application restart.

## DATA-TST-038 — Pagination

Verify bounded and correctly ordered aggregate record retrieval.

## DATA-TST-039 — Validation Issue Truncation

Verify that large validation reports preserve total issue counts.

## DATA-TST-040 — Data Export Consistency

Verify that authorized exports correspond to accepted application records.

Detailed test inputs and expected outcomes must be established in test_cases.md.

---

# 47. Data Performance Verification

The reference data workload is 10,000 fictional aggregate observations.

Measure:

- CSV parsing duration.
- Validation duration.
- Canonicalization duration.
- Fingerprint calculation duration.
- Persistence duration.
- Summary calculation duration.
- Record retrieval responsiveness.

Record the execution environment and actual measured results.

Compare results against approved NFR targets.

Do not claim performance compliance based on estimated execution duration.

Larger supported workloads require separate software-level verification.

---

# 48. Requirement Traceability

| Requirement | Data Responsibility |
|---|---|
| PR-DAT-001 | Dataset selection |
| PR-DAT-002 | Synthetic dataset availability |
| PR-DAT-003 | CSV import |
| PR-DAT-004 | Schema validation |
| PR-DAT-005 | Data quality and suitability |
| PR-DAT-006 | Dataset metadata |
| PR-DAT-007 | Dataset inspection |
| PR-DAT-008 | Historical summaries |
| PR-DAT-009 | Dataset persistence |
| PR-DAT-010 | Dataset version consistency |
| PR-DAT-011 | Privacy validation |
| PR-DAT-012 | Import recovery |
| PR-FCT-004 | Chronological evaluation integrity |
| PR-SIM-007 | Analytical provenance and reproducibility |
| NFR-DAT | Data integrity |
| NFR-PRV | Privacy preservation |
| NFR-REP | Reproducibility |

The complete mapping between product requirements, functional requirements, data rules and test cases must be maintained in requirements_traceability.md.

---

# 49. Cross-Specification Reconciliation

The initial data schema introduces the following explicit engineering decisions.

## DEC-DATA-001 — Aggregate Schema

The initial canonical observation structure contains three required fields and one optional field.

## DEC-DATA-002 — Analytical Frequency

The initial supported frequencies are DAILY and WEEKLY.

The API import contract must include the required frequency declaration.

The database metadata must preserve the frequency.

## DEC-DATA-003 — Optional Completion Information

completed_count remains nullable.

Missing completion observations must not become zero.

## DEC-DATA-004 — Missing Periods

Missing expected analytical periods produce warnings.

Methods requiring uninterrupted sequences must reject unsuitable inputs.

## DEC-DATA-005 — Duplicate Content

Equivalent canonical dataset contents may reuse an existing accepted version only when provenance and source classifications are compatible.

## DEC-DATA-006 — Import Limits

The proposed initial restrictions are 10 MB and 100,000 observation records.

## DEC-DATA-007 — Canonical Fingerprinting

Use deterministic canonical serialization and SHA-256.

## Required Reconciliation

Before Phase 02 implementation, confirm that:

- database_schema.md supports all required observation fields.
- api_contracts.md includes the required frequency metadata.
- analytics_engine.md uses the approved demand target.
- Dataset metadata and versioning rules are consistent.
- Data validation rules match frontend input requirements.
- Testing specifications reflect the accepted data contracts.

Record and approve consequential amendments.

Do not silently implement contradictory data contracts.

---

# 50. Data Implementation Phase Mapping

## Phase 00 — Workspace and Requirements Audit

Review:

- Supported data structures.
- Proposed import limits.
- Canonicalization policy.
- Metadata requirements.
- Data processing dependencies.
- Cross-specification consistency.

## Phase 01 — Project Foundation

Establish:

- Storage configuration.
- Database infrastructure.
- Validation infrastructure.
- Isolated test environments.

## Phase 02 — Data Studio

Implement:

- Canonical aggregate schema.
- CSV parsing.
- Record validation.
- Dataset consistency validation.
- Synthetic dataset generation.
- Data provenance.
- Content fingerprinting.
- Dataset persistence.
- Historical aggregate summaries.
- Data quality reporting.
- Relevant API interfaces.
- Automated verification.

## Phase 03 — Core Simulation

Implement approved fictional experiment input contracts and associated provenance.

## Phase 04 — Forecasting

Implement chronological forecast input preparation and method-specific suitability requirements.

## Phase 05 — Decision Engine

Preserve compatible analytical references and result provenance.

## Phase 06 — Frontend Integration

Verify complete Data Studio interaction and downstream application context.

## Phase 07 — Business Intelligence

Implement authorized financial assumption and optional anonymous benchmarking data contracts.

## Phase 08 — Final Verification

Execute full data-processing, integrity, privacy, performance and regression verification.

---

# 51. Outstanding Data Decisions

The following items require confirmation before their applicable implementation phases:

- Exact backend dependency versions.
- Canonical serialization implementation.
- Dataset generator configuration schema.
- Forecast method-specific minimum history.
- Final import size restrictions.
- Final maximum record count.
- Duplicate-content response behaviour.
- Exact validation report persistence strategy.
- Dataset frequency support.
- Authorized optional export formats.
- Numerical precision requirements.
- Analytical metric definitions.

The proposed decisions in this document must be reviewed alongside the other specifications during Phase 00.

---

# 52. Data Layer Completion Criteria

The data layer is accepted when:

1. Supported CSV files can be imported.
2. Invalid files are rejected correctly.
3. Required fields and types are enforced.
4. Missing and zero values remain distinguishable.
5. Dataset provenance is preserved.
6. Synthetic datasets are reproducible.
7. Canonical fingerprints behave consistently.
8. Accepted datasets persist transactionally.
9. Historical dataset versions remain stable.
10. Data quality reports reflect actual validation findings.
11. Historical summaries originate from accepted records.
12. Analytical suitability is evaluated independently.
13. Unsupported sensitive information is rejected.
14. Supported reference workloads are measured.
15. Required automated tests pass.
16. Relevant integration tests pass.
17. Documentation matches actual behaviour.

The existence of CSV files or database records does not establish a completed data-processing implementation.

Actual application behaviour must be verified.

---

# 53. Final Data Engineering Principle

Data integrity is the foundation of HP ForecourtIQ.

Every accepted observation must conform to an approved contract.

Every dataset must retain its origin.

Every historical result must preserve its originating data context.

Every analytical input must satisfy method-specific requirements.

Every generated dataset must remain accurately classified.

Every significant data-processing operation must be verifiable.

Professional analytical software must prioritize trustworthy data, transparent assumptions and reproducible computation.

**HP ForecourtIQ — Predict. Simulate. Optimize.**
