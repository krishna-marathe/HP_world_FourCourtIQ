# HP ForecourtIQ — API Contracts and Interface Specification

## Document Information

| Attribute | Value |
|---|---|
| Product | HP ForecourtIQ |
| Document | API Contracts and Interface Specification |
| Version | 2.0 |
| API Version | v1 |
| Architecture | REST API |
| Backend Framework | FastAPI |
| Validation Framework | Pydantic |
| Frontend Consumer | React and TypeScript |
| Data Exchange Format | JSON |
| Status | Proposed Implementation Contract |

---

# 1. Document Purpose

This document defines the application communication contracts between the frontend, backend application services, analytical services and persistence layer.

The development agent must use this specification when implementing:

- API routers.
- Request schemas.
- Response schemas.
- Frontend API clients.
- Data validation.
- Error responses.
- Application service integration.
- Analytical execution requests.
- Record retrieval.
- Pagination.
- API contract tests.
- OpenAPI documentation.

Every implemented endpoint must perform its documented responsibility.

API responses must originate from actual application records or computational services.

Hardcoded analytical responses are prohibited in normal application execution.

---

# 2. API Design Objectives

## API-OBJ-001 — Contract Consistency

Maintain consistent communication structures across application modules.

## API-OBJ-002 — Typed Communication

Use explicit request and response schemas.

## API-OBJ-003 — Backend Authority

Maintain backend authority over validation, persistence and significant analytical computations.

## API-OBJ-004 — Predictable Errors

Return meaningful and consistently structured errors.

## API-OBJ-005 — Application Integration

Support the complete analytical workflow through documented interfaces.

## API-OBJ-006 — Version Compatibility

Prevent avoidable incompatibilities between frontend consumers and backend services.

## API-OBJ-007 — Analytical Traceability

Preserve identifiers, source classifications and methodology information in relevant responses.

## API-OBJ-008 — Privacy Preservation

Exchange only approved application information.

---

# 3. API Base Configuration

## 3.1 Local Development Base URL

Proposed backend address:

    http://127.0.0.1:8000

Proposed frontend development address:

    http://localhost:5173

These values must remain configurable.

## 3.2 API Version Prefix

    /api/v1

All application resource endpoints must use the approved version prefix.

## 3.3 Example Resource URL

    http://127.0.0.1:8000/api/v1/datasets

## 3.4 API Documentation

FastAPI should provide:

    /docs
    /redoc
    /openapi.json

These interfaces must describe the actual implemented API.

Documentation must not expose confidential configuration or unsupported functionality.

## 3.5 Network Boundary

The backend must operate locally by default.

External network exposure requires separate authorization and security review.

---

# 4. HTTP Method Conventions

| Method | Responsibility |
|---|---|
| GET | Retrieve existing application information |
| POST | Create records or request computational operations |
| PATCH | Modify explicitly supported mutable fields |
| DELETE | Remove records only where separately authorized |

GET requests must not perform destructive actions or initiate new analytical computations.

Completed analytical records must not support unrestricted modification.

---

# 5. Content-Type Conventions

## JSON Requests

    Content-Type: application/json

## JSON Responses

    Content-Type: application/json

## File Imports

Use multipart/form-data for supported CSV upload operations.

## File Exports

Use the appropriate documented content type for each supported export format.

The API must reject unsupported content formats where applicable.

---

# 6. Standard Successful Response

All normal JSON application responses should follow a consistent envelope.

    {
      "success": true,
      "data": {},
      "meta": {
        "request_id": "generated-request-identifier",
        "timestamp": "2026-01-01T10:00:00Z",
        "api_version": "v1"
      }
    }

## Response Fields

| Field | Type | Description |
|---|---|---|
| success | Boolean | Indicates successful request handling |
| data | Object, array or null | Actual response content |
| meta | Object | Request-related metadata |
| request_id | String | Request correlation identifier |
| timestamp | String | UTC response timestamp |
| api_version | String | API contract version |

The timestamp and identifiers shown in examples are illustrative contract values.

The actual application must generate its own values.

Successful request handling does not necessarily indicate that a referenced analytical experiment has completed.

A successfully retrieved experiment may have a FAILED execution status.

---

# 7. Standard Error Response

All supported application errors should follow a consistent response structure.

    {
      "success": false,
      "error": {
        "code": "VALIDATION_ERROR",
        "message": "The supplied input is invalid.",
        "details": [
          {
            "field": "dataset_version_id",
            "issue": "A valid dataset version is required."
          }
        ],
        "retryable": false
      },
      "meta": {
        "request_id": "generated-request-identifier",
        "timestamp": "2026-01-01T10:00:00Z",
        "api_version": "v1"
      }
    }

## Error Contract

| Field | Type | Required |
|---|---|---|
| code | String | Yes |
| message | String | Yes |
| details | Array | Yes |
| retryable | Boolean | Yes |

Error details may be empty when no field-level information applies.

Unexpected application errors must return sanitized messages.

Do not expose raw stack traces, internal filesystem paths, database connection information or sensitive record contents.

---

# 8. HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 OK | Successful retrieval or completed supported operation |
| 201 Created | New application record created |
| 202 Accepted | Computational execution accepted but not completed |
| 400 Bad Request | Malformed or unsupported request |
| 404 Not Found | Requested resource does not exist |
| 409 Conflict | Conflicting operation or incompatible resource state |
| 413 Content Too Large | Submitted file exceeds supported limits |
| 415 Unsupported Media Type | Unsupported request format |
| 422 Unprocessable Content | Input fails supported validation |
| 429 Too Many Requests | Application workload limit temporarily reached |
| 500 Internal Server Error | Unexpected application failure |
| 503 Service Unavailable | Required application service is unavailable |

Do not return HTTP 200 for failed request validation merely to simplify frontend implementation.

The API error envelope must remain consistent across supported error responses.

---

# 9. Standard Application Error Codes

| Error Code | HTTP Status | Description |
|---|---|---|
| INVALID_REQUEST | 400 | Malformed request |
| VALIDATION_ERROR | 422 | Invalid request fields |
| RECORD_NOT_FOUND | 404 | Requested record does not exist |
| DATASET_NOT_FOUND | 404 | Dataset is unavailable |
| DATASET_VERSION_NOT_FOUND | 404 | Requested dataset version is unavailable |
| DATASET_INVALID | 422 | Dataset does not satisfy the schema |
| UNSUPPORTED_FILE_TYPE | 415 | File type is unsupported |
| FILE_TOO_LARGE | 413 | File exceeds configured limits |
| UNSUPPORTED_SCHEMA | 422 | Dataset schema version is unsupported |
| INSUFFICIENT_HISTORY | 422 | Dataset cannot support forecasting |
| UNSUPPORTED_METHOD | 422 | Analytical method is unavailable |
| INCOMPATIBLE_RECORD | 409 | Selected records are incompatible |
| INVALID_EXPERIMENT | 422 | Experiment configuration is invalid |
| EXPERIMENT_NOT_FOUND | 404 | Experiment does not exist |
| EXPERIMENT_ALREADY_RUNNING | 409 | Execution is already active |
| EXPERIMENT_NOT_COMPLETED | 409 | Completed analytical evidence is unavailable |
| INCOMPLETE_RESULT | 409 | Required analytical results are missing |
| INVALID_OBJECTIVE | 422 | Decision objective is unsupported |
| INVALID_CONSTRAINT | 422 | Decision configuration is invalid |
| MISSING_FINANCIAL_ASSUMPTION | 422 | Required economic assumption is unavailable |
| DATABASE_UNAVAILABLE | 503 | Persistence service is unavailable |
| DATABASE_BUSY | 503 | Database operation cannot currently complete |
| TRANSACTION_FAILED | 500 | Persistent operation failed |
| WORKLOAD_LIMIT_EXCEEDED | 429 | Supported software workload limit exceeded |
| IDEMPOTENCY_CONFLICT | 409 | Request identifier reused with different content |
| INTERNAL_ERROR | 500 | Unexpected application failure |

An inconclusive analytical recommendation is not an API error.

A successful decision evaluation returning INCONCLUSIVE must use a successful HTTP response.

---

# 10. Standard Identifier Contract

Application resource identifiers must use backend-generated UUID strings.

Identifiers must remain stable throughout supported record operations.

Examples of identifier fields:

- dataset_id
- dataset_version_id
- forecast_id
- experiment_id
- scenario_id
- experiment_run_id
- recommendation_id
- calculation_id

Malformed identifiers must produce validation errors.

Well-formed identifiers that do not correspond to existing records must produce appropriate not-found errors.

Do not confuse the logical dataset identifier with an immutable dataset version identifier.

---

# 11. Timestamp Contract

Application timestamps must use UTC ISO 8601 representations.

Example:

    2026-01-01T10:00:00Z

Relevant fields include:

- created_at
- updated_at
- started_at
- completed_at
- coverage_start
- coverage_end

The frontend may format timestamps for local presentation.

It must not modify their underlying stored meaning.

---

# 12. Numeric Value Contract

All numeric fields must follow documented measurement definitions.

Requirements:

- Reject unsupported non-finite values.
- Preserve meaningful numerical precision.
- Do not silently replace null with zero.
- Do not serialize NaN or Infinity as valid analytical numbers.
- Use appropriate units.
- Apply rounding only according to approved presentation or calculation rules.

Monetary values must follow the Decimal and minor-currency-unit policies established in database_schema.md.

---

# 13. Standard Enumerations

## DatasetSourceType

- SYNTHETIC
- APPROVED_AGGREGATE

## DatasetStatus

- ACTIVE
- ARCHIVED

## ValidationStatus

- PASSED
- PASSED_WITH_WARNINGS
- FAILED

## ExecutionStatus

- CONFIGURED
- RUNNING
- COMPLETED
- FAILED

## ScenarioRole

- BASELINE
- ALTERNATIVE

## MetricAvailabilityStatus

- AVAILABLE
- UNAVAILABLE
- UNDEFINED
- NOT_APPLICABLE

## DecisionOutcome

- ALTERNATIVE_PREFERRED
- BASELINE_PREFERRED
- INCONCLUSIVE
- NO_FEASIBLE_SCENARIO

These enumerations must remain consistent across database models, backend schemas and frontend contracts.

---

# 14. API Endpoint Inventory

## Application Platform

| Method | Endpoint | Priority |
|---|---|---|
| GET | /health | P0 |
| GET | /application/info | P0 |
| GET | /workspace/summary | P0 |

## Data Studio

| Method | Endpoint | Priority |
|---|---|---|
| GET | /datasets | P0 |
| POST | /datasets/generate | P0 |
| POST | /datasets/import | P0 |
| GET | /datasets/{dataset_id} | P0 |
| GET | /datasets/{dataset_id}/versions | P0 |
| GET | /dataset-versions/{version_id} | P0 |
| GET | /dataset-versions/{version_id}/records | P0 |
| GET | /dataset-versions/{version_id}/summary | P0 |
| GET | /dataset-versions/{version_id}/validation | P0 |
| GET | /dataset-versions/{version_id}/suitability | P0 |

## Demand Intelligence

| Method | Endpoint | Priority |
|---|---|---|
| GET | /forecast-methods | P0 |
| POST | /forecasts | P0 |
| GET | /forecasts | P0 |
| GET | /forecasts/{forecast_id} | P0 |
| GET | /forecasts/{forecast_id}/points | P0 |
| GET | /forecasts/{forecast_id}/evaluation | P0 |

## Simulation Lab

| Method | Endpoint | Priority |
|---|---|---|
| GET | /experiment-options | P0 |
| POST | /experiments | P0 |
| GET | /experiments | P0 |
| GET | /experiments/{experiment_id} | P0 |
| POST | /experiments/{experiment_id}/execute | P0 |
| GET | /experiments/{experiment_id}/runs | P0 |
| GET | /experiment-runs/{run_id} | P0 |
| GET | /experiment-runs/{run_id}/results | P0 |

## Scenario Comparison

| Method | Endpoint | Priority |
|---|---|---|
| GET | /experiment-runs/{run_id}/comparison | P0 |
| GET | /experiment-runs/{run_id}/assumptions | P0 |
| GET | /experiment-runs/{run_id}/export | P1 |

## Decision Intelligence

| Method | Endpoint | Priority |
|---|---|---|
| GET | /decision-options | P0 |
| POST | /recommendations | P0 |
| GET | /recommendations | P0 |
| GET | /recommendations/{recommendation_id} | P0 |
| GET | /recommendations/{recommendation_id}/evidence | P0 |

## RevenueGuard

| Method | Endpoint | Priority |
|---|---|---|
| GET | /revenueguard/options | P1 |
| POST | /revenueguard/calculations | P1 |
| GET | /revenueguard/calculations | P1 |
| GET | /revenueguard/calculations/{calculation_id} | P1 |

## NetworkFlow

| Method | Endpoint | Priority |
|---|---|---|
| GET | /benchmarks/entities | P2 |
| GET | /benchmarks/summaries | P2 |
| POST | /benchmarks/compare | P2 |

All endpoints are relative to /api/v1.

Optional endpoints must not be exposed as working capabilities before their implementation is authorized and verified.

---

# 15. Platform API Contracts

## API-PLT-001 — Application Health

**Method:** GET

**Endpoint:** /api/v1/health

### Response Data

    {
      "status": "HEALTHY",
      "database": "AVAILABLE",
      "application_version": "0.1.0"
    }

### Supported Health States

- HEALTHY
- DEGRADED
- UNAVAILABLE

### Behaviour

The health service must perform actual readiness checks.

Return HTTP 503 when a mandatory application dependency is unavailable.

Do not return a permanently hardcoded healthy response.

### Related Requirements

PR-PLT-007, NFR-AVL-001, NFR-OBS-007.

---

## API-PLT-002 — Application Information

**Method:** GET

**Endpoint:** /api/v1/application/info

### Response Data Fields

| Field | Type |
|---|---|
| application_name | String |
| application_version | String |
| api_version | String |
| enabled_modules | Array of strings |
| supported_schema_versions | Array of strings |
| methodology_versions | Object |

Return actual application configuration.

Unimplemented modules must not appear as enabled.

---

## API-PLT-003 — Workspace Summary

**Method:** GET

**Endpoint:** /api/v1/workspace/summary

### Optional Query Parameters

- dataset_version_id

### Response Data Fields

| Field | Type |
|---|---|
| dataset_count | Integer |
| selected_dataset | Object or null |
| recent_forecasts | Array |
| recent_experiments | Array |
| available_recommendations | Integer |

All quantities must originate from application records.

When no records exist, return appropriate empty collections and null values.

Do not substitute fabricated metrics.

---

# 16. Data Studio API Contracts

## API-DAT-001 — List Datasets

**Method:** GET

**Endpoint:** /api/v1/datasets

### Supported Query Parameters

| Parameter | Type | Default |
|---|---|---|
| page | Integer | 1 |
| page_size | Integer | 20 |
| source_type | Enumeration | Optional |
| status | Enumeration | ACTIVE |
| search | String | Optional |

### Dataset Summary Schema

    {
      "id": "uuid",
      "name": "Aggregate Service Dataset",
      "source_type": "SYNTHETIC",
      "status": "ACTIVE",
      "latest_version_id": "uuid",
      "created_at": "UTC timestamp"
    }

### Behaviour

Return paginated actual dataset records.

An empty catalogue is a successful response containing an empty items array.

---

## API-DAT-002 — Generate Synthetic Dataset

**Method:** POST

**Endpoint:** /api/v1/datasets/generate

### Request Fields

| Field | Type | Required |
|---|---|---|
| name | String | Yes |
| generator_code | String | Yes |
| generation_config | Validated object | Yes |

The generation configuration must conform to a versioned schema.

Supported generator options must be documented in data_specification.md.

Generation must use generic fictional aggregate records, not actual facility configurations or sensitive operating information.

### Response Data

- Dataset identifier.
- Dataset version identifier.
- Source classification.
- Record count.
- Generator version.
- Validation status.
- Relevant generation metadata.

### Success Status

201 Created.

### Validation

Reject unsupported generators and invalid configuration values.

---

## API-DAT-003 — Import Aggregate Dataset

**Method:** POST

**Endpoint:** /api/v1/datasets/import

**Content Type:** multipart/form-data

### Request Fields

| Field | Type | Required |
|---|---|---|
| file | CSV upload | Yes |
| name | String | Yes |
| source_type | Enumeration | Yes |
| schema_version | String | Yes |
| description | String | No |

### Processing Responsibilities

- Verify supported file format.
- Enforce documented file-size limits.
- Parse the CSV.
- Validate required fields.
- Validate supported records.
- Validate dataset consistency.
- Prepare provenance metadata.
- Persist accepted records transactionally.

### Successful Response

    {
      "dataset_id": "uuid",
      "dataset_version_id": "uuid",
      "source_type": "SYNTHETIC",
      "validation_status": "PASSED",
      "record_count": 100,
      "validation_report_id": "uuid"
    }

The numerical value in this example illustrates the response shape only.

### Failure Conditions

- Missing file.
- Unsupported encoding.
- Empty content.
- Invalid headers.
- Invalid values.
- Unexpected sensitive columns.
- Unsupported schema.
- Persistence failure.

Failed imports must not create partially accepted datasets.

---

## API-DAT-004 — Retrieve Dataset

**Method:** GET

**Endpoint:** /api/v1/datasets/{dataset_id}

### Response Data

- Logical dataset identity.
- Dataset name.
- Description.
- Source classification.
- Lifecycle status.
- Latest accepted version identifier.
- Creation and update timestamps.

Return 404 when the requested dataset does not exist.

---

## API-DAT-005 — Retrieve Dataset Versions

**Method:** GET

**Endpoint:** /api/v1/datasets/{dataset_id}/versions

Return accepted immutable dataset versions associated with the specified logical dataset.

Each version must include:

- Version identifier.
- Version number.
- Schema version.
- Record count.
- Coverage.
- Content fingerprint.
- Source classification.
- Creation timestamp.

Historical dataset versions must remain independently retrievable.

---

## API-DAT-006 — Retrieve Dataset Version

**Method:** GET

**Endpoint:** /api/v1/dataset-versions/{version_id}

### Response Data Fields

| Field | Type |
|---|---|
| id | UUID |
| dataset_id | UUID |
| version_number | Integer |
| schema_version | String |
| content_hash | String |
| source_type | Enumeration |
| record_count | Integer |
| coverage_start | UTC timestamp |
| coverage_end | UTC timestamp |
| metadata | Object |
| created_at | UTC timestamp |

The response must match the persisted immutable version.

---

## API-DAT-007 — Retrieve Aggregate Records

**Method:** GET

**Endpoint:** /api/v1/dataset-versions/{version_id}/records

### Query Parameters

- page
- page_size

Return approved aggregate records in chronological order.

Record structures must follow data_specification.md.

Large datasets must not be returned as unrestricted collections.

---

## API-DAT-008 — Retrieve Dataset Summary

**Method:** GET

**Endpoint:** /api/v1/dataset-versions/{version_id}/summary

### Response Responsibilities

Return calculated descriptive statistics using approved aggregate data definitions.

Include:

- Dataset version reference.
- Coverage.
- Record count.
- Supported aggregate summaries.
- Units.
- Source classification.
- Relevant limitations.

Do not calculate unrelated or unsupported metrics merely to populate dashboard components.

---

## API-DAT-009 — Retrieve Validation Report

**Method:** GET

**Endpoint:** /api/v1/dataset-versions/{version_id}/validation

### Response Data

- Validation status.
- Examined record count.
- Error count.
- Warning count.
- Sanitized validation issues.
- Validator version.
- Validation timestamp.

Do not expose unnecessary raw imported content.

---

## API-DAT-010 — Analytical Suitability

**Method:** GET

**Endpoint:** /api/v1/dataset-versions/{version_id}/suitability

### Query Parameter

- method_code

### Response Data

    {
      "dataset_version_id": "uuid",
      "method_code": "supported-method-code",
      "suitable": false,
      "reasons": [
        {
          "code": "INSUFFICIENT_HISTORY",
          "message": "The selected dataset does not meet the method requirements."
        }
      ]
    }

A valid suitability check may return suitable=false using HTTP 200.

The response communicates a successfully evaluated suitability condition.

---

# 17. Demand Intelligence API Contracts

## API-FCT-001 — Supported Forecasting Methods

**Method:** GET

**Endpoint:** /api/v1/forecast-methods

### Response Data

Return implemented forecasting methods.

Each method must identify:

- Method code.
- Display name.
- Description.
- Methodology version.
- Supported configuration fields.
- Relevant dataset prerequisites.
- Whether the method is a baseline.

Only actual supported methods may be returned.

---

## API-FCT-002 — Create Forecast

**Method:** POST

**Endpoint:** /api/v1/forecasts

### Request Schema

    {
      "dataset_version_id": "uuid",
      "name": "Demand Analysis",
      "method_code": "AUTO",
      "forecast_period_count": 7,
      "configuration": {}
    }

### Request Field Definitions

| Field | Type | Required |
|---|---|---|
| dataset_version_id | UUID | Yes |
| name | String | Yes |
| method_code | Supported string | Yes |
| forecast_period_count | Integer | Yes |
| configuration | Validated object | Yes |

AUTO may be supported as a method-selection mode when the implementation can evaluate eligible methods.

The forecast period shown is an illustrative software contract value, not an operating recommendation.

### Processing Responsibilities

- Retrieve the accepted dataset version.
- Validate analytical suitability.
- Validate method configuration.
- Execute the supported forecasting methodology.
- Evaluate the baseline and candidate methods where required.
- Select the supported forecasting result.
- Persist required predictions and evaluation records.

### Success Response

Return the created forecast resource.

Use HTTP 201 when the operation completes synchronously.

If an approved asynchronous implementation is selected, return HTTP 202 with an accurate execution status.

### Failure Conditions

- Invalid dataset reference.
- Insufficient historical information.
- Unsupported method.
- Invalid forecast configuration.
- Computational failure.
- Persistence failure.

---

## API-FCT-003 — List Forecasts

**Method:** GET

**Endpoint:** /api/v1/forecasts

### Query Parameters

- page
- page_size
- dataset_version_id
- status

Return actual persisted forecast records.

---

## API-FCT-004 — Retrieve Forecast

**Method:** GET

**Endpoint:** /api/v1/forecasts/{forecast_id}

### Response Data Fields

| Field | Type |
|---|---|
| id | UUID |
| dataset_version_id | UUID |
| name | String |
| selected_method | String or null |
| methodology_version | String |
| status | ExecutionStatus |
| forecast_period_count | Integer |
| configuration | Object |
| assumptions | Object |
| created_at | Timestamp |
| completed_at | Timestamp or null |
| limitations | Array |

Failed or incomplete forecasts must remain identifiable.

---

## API-FCT-005 — Retrieve Forecast Points

**Method:** GET

**Endpoint:** /api/v1/forecasts/{forecast_id}/points

### Forecast Point Schema

    {
      "period_index": 0,
      "period_start": "UTC timestamp",
      "predicted_value": 0,
      "lower_bound": null,
      "upper_bound": null
    }

Return actual stored prediction records.

Bounds must remain null unless produced by an approved uncertainty methodology.

Return an appropriate conflict response when required forecast results are incomplete.

---

## API-FCT-006 — Retrieve Forecast Evaluation

**Method:** GET

**Endpoint:** /api/v1/forecasts/{forecast_id}/evaluation

### Response Data Fields

- Evaluation methodology.
- Baseline method.
- Evaluated candidate methods.
- Evaluation coverage.
- Evaluation count.
- Calculated error metrics.
- Selected method.
- Selection explanation.
- Limitations.

All evaluation metrics must originate from actual calculations.

The API must not automatically describe a candidate forecasting method as superior.

---

# 18. Simulation Lab API Contracts

The experiment API represents approved generic computational service processes.

It must not expose interfaces for actual fuel equipment, physical facility configurations, sensitive operating arrangements or autonomous physical interventions.

Detailed model-specific request fields must be defined in analytics_engine.md.

## API-SIM-001 — Retrieve Experiment Options

**Method:** GET

**Endpoint:** /api/v1/experiment-options

### Response Responsibilities

Return supported abstract analytical model options, configuration schemas and software workload restrictions.

Only approved fictional analytical configurations may be offered.

Do not expose unsupported configuration fields.

---

## API-SIM-002 — Create Experiment

**Method:** POST

**Endpoint:** /api/v1/experiments

### Request Schema

    {
      "name": "Comparative Service Analysis",
      "description": "Generic analytical experiment",
      "dataset_version_id": "uuid",
      "forecast_id": "uuid",
      "configuration": {},
      "scenarios": [
        {
          "name": "Reference Scenario",
          "role": "BASELINE",
          "configuration": {}
        },
        {
          "name": "Alternative A",
          "role": "ALTERNATIVE",
          "configuration": {}
        },
        {
          "name": "Alternative B",
          "role": "ALTERNATIVE",
          "configuration": {}
        }
      ]
    }

### Contract Requirements

- Dataset and forecast associations must remain compatible.
- Exactly one baseline is required.
- At least two alternatives are required for the comparative workflow.
- Scenario names must be unique within the experiment.
- Configuration fields must satisfy the approved generic analytical schema.
- Unsupported configuration fields must be rejected.

Empty configuration objects in this example are structural placeholders for the subsequent approved analytical contract. They are not valid executable configurations by default.

### Success Response

Return the created experiment identifier, scenario identifiers and CONFIGURED status.

### Success Status

201 Created.

Experiment creation does not independently indicate successful computational execution.

---

## API-SIM-003 — List Experiments

**Method:** GET

**Endpoint:** /api/v1/experiments

### Query Parameters

- page
- page_size
- dataset_version_id
- status

Return paginated persisted experiment records.

---

## API-SIM-004 — Retrieve Experiment

**Method:** GET

**Endpoint:** /api/v1/experiments/{experiment_id}

### Response Data Fields

- Experiment identifier.
- Name.
- Description.
- Dataset version reference.
- Forecast reference where applicable.
- Source classification.
- Status.
- Scenario summaries.
- Configuration.
- Assumptions.
- Methodology version.
- Creation timestamp.
- Available execution references.

The response must preserve historical analytical associations.

---

## API-SIM-005 — Execute Experiment

**Method:** POST

**Endpoint:** /api/v1/experiments/{experiment_id}/execute

### Request Contract

Accept only the approved execution configuration defined by the analytical specification.

The backend must:

- Verify experiment availability.
- Verify configuration validity.
- Verify software workload limits.
- Reject conflicting active executions.
- Create an identifiable execution attempt.
- Preserve reproducibility metadata.
- Execute the approved abstract analytical computation.
- Persist completed results atomically.

### Synchronous Success

Return HTTP 201 with the completed run resource when the approved execution strategy is synchronous.

### Asynchronous Acceptance

If the approved implementation uses managed local asynchronous execution:

    {
      "experiment_id": "uuid",
      "run_id": "uuid",
      "status": "RUNNING"
    }

Return HTTP 202.

The client retrieves actual execution status from the run resource.

Do not return fictional progress percentages.

The final execution strategy must be selected and documented before implementation.

---

## API-SIM-006 — Retrieve Execution Attempts

**Method:** GET

**Endpoint:** /api/v1/experiments/{experiment_id}/runs

Return execution attempts associated with the specified experiment.

Each run must identify:

- Run identifier.
- Attempt number.
- Execution status.
- Execution timestamps.
- Relevant methodology version.

Previous unsuccessful attempts must remain distinguishable.

---

## API-SIM-007 — Retrieve Execution Status

**Method:** GET

**Endpoint:** /api/v1/experiment-runs/{run_id}

### Response Data

    {
      "id": "uuid",
      "experiment_id": "uuid",
      "status": "COMPLETED",
      "requested_evaluation_count": 30,
      "completed_evaluation_count": 30,
      "started_at": "UTC timestamp",
      "completed_at": "UTC timestamp",
      "error": null
    }

The evaluation counts illustrate software execution metadata.

Actual counts must originate from the execution service.

If precise progress information cannot be established, the frontend must use an indeterminate status indicator.

---

## API-SIM-008 — Retrieve Experiment Results

**Method:** GET

**Endpoint:** /api/v1/experiment-runs/{run_id}/results

### Response Responsibilities

Return complete calculated results associated with the selected execution run.

Include:

- Execution run identifier.
- Scenario identifiers.
- Scenario summaries.
- Calculated metrics.
- Metric definitions and units.
- Availability information.
- Reproducibility metadata.
- Relevant uncertainty information.
- Assumptions and limitations.

Incomplete executions must not be represented as complete analytical results.

---

# 19. Standard Analytical Metric Schema

A shared metric contract must be used across comparison and analytical result interfaces.

    {
      "metric_code": "approved-metric-code",
      "label": "Metric Display Name",
      "value": null,
      "unit": "documented-unit",
      "availability_status": "UNAVAILABLE",
      "definition_version": "1.0",
      "uncertainty": null
    }

### Field Rules

- AVAILABLE requires a finite numeric value.
- UNAVAILABLE requires appropriate missing-value behaviour.
- UNDEFINED must not be replaced with zero.
- NOT_APPLICABLE indicates that the metric does not apply.
- Units must correspond to the approved metric definition.
- Uncertainty information must originate from the implemented methodology.

Exact metric codes are maintained in analytics_engine.md.

Frontend consumers must not independently invent metric definitions.

---

# 20. Scenario Comparison API Contracts

## API-CMP-001 — Retrieve Comparison

**Method:** GET

**Endpoint:** /api/v1/experiment-runs/{run_id}/comparison

### Required Preconditions

- Execution run exists.
- Execution run is complete.
- Required scenario results exist.
- Compared metrics are compatible.

### Response Data Fields

- Experiment identifier.
- Execution run identifier.
- Baseline scenario.
- Alternative scenarios.
- Metric definitions.
- Calculated comparative differences.
- Relevant uncertainty.
- Source classification.
- Methodology version.
- Limitations.

### Comparison Difference Schema

    {
      "metric_code": "approved-metric-code",
      "baseline_value": null,
      "alternative_value": null,
      "absolute_difference": null,
      "relative_difference_percent": null,
      "availability_status": "UNAVAILABLE"
    }

Values must originate from actual compatible analytical records.

Undefined relative differences must remain null.

This endpoint must not arbitrarily identify a recommended scenario.

Recommendation generation belongs to Decision Intelligence.

---

## API-CMP-002 — Retrieve Experiment Assumptions

**Method:** GET

**Endpoint:** /api/v1/experiment-runs/{run_id}/assumptions

Return the original assumptions and methodology references associated with the specified execution.

Include the differences between approved hypothetical scenario configurations.

Do not replace historical assumptions with current application defaults.

---

## API-CMP-003 — Export Comparative Results

**Method:** GET

**Endpoint:** /api/v1/experiment-runs/{run_id}/export

**Priority:** P1

### Query Parameter

- format

Supported formats must be explicitly documented.

Potential formats include JSON and CSV.

Exported values must match stored analytical records.

Include provenance, units and relevant methodology information.

Do not generate misleading business-impact statements in exports.

---

# 21. Decision Intelligence API Contracts

## API-DEC-001 — Retrieve Decision Options

**Method:** GET

**Endpoint:** /api/v1/decision-options

Return supported fictional analytical objectives and approved decision configuration schemas.

The backend must expose only implemented decision capabilities.

Decision options must not be represented as official HPCL operational requirements.

---

## API-DEC-002 — Generate Recommendation

**Method:** POST

**Endpoint:** /api/v1/recommendations

### Request Schema

    {
      "experiment_run_id": "uuid",
      "objective_code": "supported-objective-code",
      "constraints": {}
    }

### Request Fields

| Field | Type | Required |
|---|---|---|
| experiment_run_id | UUID | Yes |
| objective_code | Supported string | Yes |
| constraints | Validated object | Yes |

The exact generic decision methodology and supported configuration values belong in analytics_engine.md.

### Processing Responsibilities

- Validate the completed execution reference.
- Retrieve actual comparative analytical evidence.
- Validate the requested objective.
- Validate applicable constraints.
- Evaluate eligible fictional scenarios.
- Determine the supported advisory outcome.
- Generate structured supporting evidence.
- Persist the recommendation.

### Successful Response

    {
      "id": "uuid",
      "experiment_run_id": "uuid",
      "decision_outcome": "INCONCLUSIVE",
      "selected_scenario_id": null,
      "objective_code": "supported-objective-code",
      "methodology_version": "1.0",
      "explanation": {},
      "limitations": []
    }

Return HTTP 201 when a recommendation record is created.

All four documented decision outcomes must be supported.

The response example is not a predetermined recommendation.

---

## API-DEC-003 — List Recommendations

**Method:** GET

**Endpoint:** /api/v1/recommendations

### Query Parameters

- page
- page_size
- experiment_run_id
- decision_outcome

Return actual persisted recommendation records.

---

## API-DEC-004 — Retrieve Recommendation

**Method:** GET

**Endpoint:** /api/v1/recommendations/{recommendation_id}

### Response Responsibilities

Return the persisted advisory decision, including:

- Recommendation identity.
- Associated experiment and execution.
- Decision outcome.
- Selected scenario where applicable.
- Objective.
- Constraints.
- Structured explanation.
- Limitations.
- Methodology version.
- Creation timestamp.

An inconclusive recommendation must not include a selected preferred scenario.

---

## API-DEC-005 — Retrieve Recommendation Evidence

**Method:** GET

**Endpoint:** /api/v1/recommendations/{recommendation_id}/evidence

### Evidence Schema

    {
      "id": "uuid",
      "evidence_type": "METRIC_COMPARISON",
      "scenario_id": "uuid",
      "metric_result_id": "uuid",
      "evidence": {},
      "display_order": 0
    }

Evidence categories must correspond to database_schema.md.

Evidence must remain traceable to calculated results or declared assumptions.

The endpoint must not generate unsupported explanations through external conversational AI services.

---

# 22. RevenueGuard API Contracts

RevenueGuard remains a P1 extension.

Implement these interfaces only during the authorized business intelligence phase.

## API-REV-001 — Retrieve Financial Options

**Method:** GET

**Endpoint:** /api/v1/revenueguard/options

Return supported illustrative calculation types, currency conventions and approved economic assumption schemas.

The response must not contain invented official HPCL financial values.

---

## API-REV-002 — Create Financial Calculation

**Method:** POST

**Endpoint:** /api/v1/revenueguard/calculations

### Request Fields

| Field | Type | Required |
|---|---|---|
| experiment_run_id | UUID | Yes |
| comparison_scenario_id | UUID | Yes |
| calculation_type | Supported string | Yes |
| currency_code | String | Yes |
| economic_assumptions | Validated object | Yes |

### Processing Responsibilities

- Verify the completed experiment reference.
- Validate the comparison scenario.
- Retrieve the required actual analytical difference.
- Validate economic assumptions.
- Execute the approved illustrative calculation.
- Preserve numerical precision.
- Persist the calculated record.

### Response Data Fields

- Calculation identifier.
- Originating experiment run.
- Comparison scenario.
- Calculation type.
- Economic assumptions.
- Currency code.
- Result amount in minor currency units.
- Illustrative classification.
- Structured explanation.
- Limitations.

Missing required economic assumptions must prevent unsupported monetary output.

Negative and zero results must remain accurately represented.

---

## API-REV-003 — List Financial Calculations

**Method:** GET

**Endpoint:** /api/v1/revenueguard/calculations

### Query Parameters

- page
- page_size
- experiment_run_id

Return actual stored illustrative calculation records.

---

## API-REV-004 — Retrieve Financial Calculation

**Method:** GET

**Endpoint:** /api/v1/revenueguard/calculations/{calculation_id}

Return the calculation, originating evidence, economic assumptions and illustrative limitations.

Do not describe the result as verified savings or realized revenue.

---

# 23. NetworkFlow API Contracts

NetworkFlow is a separately authorized P2 extension.

## API-NET-001 — Retrieve Anonymous Entities

**Method:** GET

**Endpoint:** /api/v1/benchmarks/entities

Return approved anonymous aggregate analytical entities.

No identifiable facility locations or sensitive infrastructure details may be returned.

---

## API-NET-002 — Retrieve Benchmark Summaries

**Method:** GET

**Endpoint:** /api/v1/benchmarks/summaries

### Query Parameters

- page
- page_size
- anonymous_entity_id
- approved_period_reference

Return compatible aggregate summaries with source classifications and methodology references.

---

## API-NET-003 — Compare Aggregate Summaries

**Method:** POST

**Endpoint:** /api/v1/benchmarks/compare

### Request Fields

- Selected summary identifiers.
- Supported metric identifiers.
- Approved comparison configuration.

### Processing Requirements

- Verify record availability.
- Verify metric compatibility.
- Verify measurement units.
- Verify analytical coverage.
- Return calculated aggregate comparative summaries.

Incompatible records must produce meaningful feedback.

This interface must not perform real facility mapping, vulnerability analysis or autonomous network coordination.

---

# 24. Experiment History API Strategy

Experiment History should reuse existing resource endpoints wherever practical.

Relevant interfaces include:

- GET /experiments
- GET /experiments/{experiment_id}
- GET /experiments/{experiment_id}/runs
- GET /experiment-runs/{run_id}
- GET /experiment-runs/{run_id}/results
- GET /recommendations
- GET /recommendations/{recommendation_id}

Do not introduce duplicate history services that return inconsistent versions of the same analytical records.

Additional history-specific interfaces require a documented product requirement.

---

# 25. Settings API Strategy

Settings are optional.

If application preferences are authorized, use explicit supported preference schemas.

Potential endpoints:

    GET /preferences
    PATCH /preferences/{preference_key}

Unknown preference keys must be rejected.

Presentation preferences must not silently modify stored analytical calculations.

Do not expose unrestricted internal application configuration through public preference endpoints.

---

# 26. Pagination Contract

All resource collections that may contain substantial numbers of records must use a consistent pagination structure.

    {
      "success": true,
      "data": {
        "items": [],
        "pagination": {
          "page": 1,
          "page_size": 20,
          "total_items": 0,
          "total_pages": 0
        }
      },
      "meta": {
        "request_id": "generated-request-identifier",
        "api_version": "v1",
        "timestamp": "UTC timestamp"
      }
    }

## Proposed Defaults

- Default page: 1.
- Default page size: 20.
- Maximum page size: 100.

These are proposed software-level limits subject to Phase 00 review.

Invalid pagination values must produce validation errors.

An empty result set is not an API failure.

Default collection ordering must be documented and deterministic.

---

# 27. Filtering and Sorting

Only documented filtering and sorting fields may be accepted.

Supported examples include:

- Dataset source classification.
- Record status.
- Associated dataset identifier.
- Associated experiment identifier.
- Creation timestamp.
- Decision outcome.

Sorting parameters must be validated against an explicit allowlist.

Do not directly convert arbitrary user-provided field names into database query expressions.

Unsupported filter and sort combinations must produce validation feedback.

---

# 28. Request Idempotency

Creation and execution endpoints must prevent accidental duplicate submissions.

## Proposed Header

    Idempotency-Key: client-generated-uuid

Applicable endpoints include:

- Dataset generation.
- Dataset import.
- Forecast creation.
- Experiment creation.
- Experiment execution.
- Recommendation creation.
- Financial calculation creation.

## Behaviour

When the same idempotency key is repeated with equivalent request content, return the original associated operation or resource rather than creating an unintended duplicate.

If the same key is reused with materially different request content, return:

    HTTP 409
    IDEMPOTENCY_CONFLICT

The backend must maintain sufficient persistent information to support the approved idempotency mechanism.

If a dedicated persistence table is required, record the schema change in database_schema.md through approved change control.

The key scope, retention policy, request fingerprint strategy and concurrency behaviour must be finalized during Phase 00.

Intentional re-evaluation uses a new operation identifier.

---

# 29. Execution Lifecycle Contract

Computational records must follow valid lifecycle transitions.

## Supported Transitions

    CONFIGURED → RUNNING

    RUNNING → COMPLETED

    RUNNING → FAILED

A failed attempt must remain historically identifiable.

Retrying a failed experiment creates a new execution attempt rather than silently overwriting the previous failure.

Completed analytical records must remain protected against unsupported modification.

The API must reject invalid lifecycle transitions.

## Interrupted Operations

If application execution is interrupted, the recovery procedure must identify unfinished analytical records and reconcile their status accurately.

An interrupted computation must not be represented as completed.

---

# 30. Asynchronous Execution Policy

Asynchronous execution is an optional architectural implementation decision rather than a mandatory dependency.

The simplest execution strategy satisfying performance and reliability requirements should be preferred.

If asynchronous execution is approved:

- Return HTTP 202 when an operation is accepted.
- Provide an identifiable execution resource.
- Support retrieval of actual execution status.
- Preserve accurate completed and failed states.
- Enforce bounded local computational workloads.
- Prevent duplicate active operations.
- Recover interrupted execution records appropriately.

Do not introduce external distributed job infrastructure without separate approval.

The API must never imply that an accepted execution request has already completed.

---

# 31. Frontend API Client Requirements

The frontend shall use a centralized typed API client.

Proposed implementation location:

    frontend/src/api/client.ts

## Responsibilities

- Resolve the configured API base URL.
- Construct supported requests.
- Apply appropriate request headers.
- Serialize supported request bodies.
- Parse documented response envelopes.
- Normalize API errors.
- Handle connection failures.
- Support cancellation where applicable.
- Preserve request correlation identifiers.
- Enforce configured timeout behaviour.

Feature-specific API functions should be organized within the corresponding feature modules.

Do not duplicate low-level HTTP request handling across application pages.

---

# 32. Frontend Request Lifecycle

The frontend must distinguish:

- IDLE
- LOADING
- SUCCESS
- VALIDATION_ERROR
- EXECUTION_ERROR
- UNAVAILABLE

An accepted asynchronous execution may additionally have a domain execution status of RUNNING.

Interface request state and persisted analytical execution state must not be confused.

The frontend must not create a success notification solely because the user clicked a button.

Success feedback requires an actual successful response.

---

# 33. Frontend Retry Policy

Automatic retries must be limited and justified.

## Read Operations

Read-only requests may use controlled retry behaviour for temporary connectivity failures.

## Write Operations

Do not automatically repeat record creation or computational execution unless the approved idempotency mechanism prevents unintended duplication.

## Validation Errors

Do not automatically retry an unchanged invalid request.

## Persistent Failures

Provide understandable error information and a supported recovery action.

Retry behaviour must remain consistent with actual application state.

---

# 34. API Input Validation Policy

Every request schema must validate:

- Required fields.
- Supported data types.
- Identifier format.
- String length restrictions.
- Supported enumerations.
- Numeric constraints.
- Nested configuration structure.
- Record compatibility.
- Domain prerequisites.
- Software workload restrictions.

Unknown fields should be rejected in analytical configuration objects unless the versioned contract explicitly supports extensions.

Frontend validation is not a substitute for backend validation.

Domain-level checks must occur in the appropriate application service even after Pydantic structural validation succeeds.

---

# 35. API Response Validation

FastAPI response models must be used for supported application endpoints.

Response validation must prevent:

- Undocumented fields becoming required frontend dependencies.
- Incorrect data types.
- Invalid enumerations.
- Unsupported non-finite numbers.
- Unintended internal database fields.
- Exposure of confidential configuration.

The API must distinguish nullable fields from optional or absent fields.

Changes to response schemas require corresponding frontend contract review.

---

# 36. API Security Requirements

The API must implement applicable security controls for the local application.

Requirements include:

- Local-only default service exposure.
- Restricted cross-origin configuration.
- Independent request validation.
- Safe file handling.
- Parameterized persistence access.
- Controlled computational workloads.
- Sanitized error responses.
- Safe application-managed storage.
- Privacy-preserving logging.

The API must not provide unauthorized enterprise integration, physical equipment control or automatic operational intervention endpoints.

The initial local application does not establish enterprise authentication or external deployment readiness.

---

# 37. Cross-Origin Configuration

During local frontend development, the backend may allow explicitly configured frontend origins.

Proposed development origin:

    http://localhost:5173

The approved configuration may also include another explicit loopback origin where required.

Avoid unrestricted wildcard origins.

Cross-origin policies must reflect the actual approved application architecture.

CORS configuration does not replace authentication or authorization.

---

# 38. API Logging and Observability

Relevant API operations should produce structured diagnostic records.

Suggested logging fields:

- request_id
- HTTP method
- endpoint identifier
- response status
- execution duration
- relevant resource identifier
- sanitized error code

Do not routinely log complete imported datasets or unrestricted request bodies.

Application logs must not unnecessarily expose sensitive information.

---

# 39. API Versioning Strategy

The initial API version is v1.

## Compatible Changes

Potential compatible changes include adding optional response fields that do not change existing semantics.

## Breaking Changes

Breaking changes include:

- Removing required response fields.
- Changing field data types.
- Changing existing enumeration meanings.
- Changing measurement units without versioning.
- Changing record identity semantics.
- Altering established analytical behaviour.

Breaking changes require documented review and coordinated frontend, backend and test updates.

A separate API version should be introduced when backward compatibility cannot reasonably be preserved.

---

# 40. OpenAPI Contract Synchronization

The backend must expose an accurate OpenAPI specification.

Frontend contract synchronization may use:

1. Generated TypeScript types from OpenAPI.
2. Explicit TypeScript contracts with compatibility verification.

The implementation approach must be approved during Phase 00.

The synchronization process must preserve:

- Required fields.
- Optional fields.
- Nullable fields.
- Enumerations.
- Nested schemas.
- Request structures.
- Response structures.
- Error contracts.

Generated types do not independently establish runtime correctness.

Integration tests remain mandatory.

---

# 41. API Contract Testing Catalogue

## API-TST-001 — Health Response

Verify actual healthy application dependencies produce a valid health response.

## API-TST-002 — Unavailable Dependency

Verify required dependency failure produces an appropriate error status.

## API-TST-003 — Dataset Catalogue

Verify returned dataset summaries match persisted records.

## API-TST-004 — Empty Dataset Catalogue

Verify an empty database produces an empty successful response.

## API-TST-005 — Valid Dataset Import

Verify a valid fictional aggregate CSV produces accepted persistent records.

## API-TST-006 — Invalid Dataset Import

Verify unsupported input produces a structured validation error.

## API-TST-007 — Unsupported File Format

Verify unsupported file content is rejected appropriately.

## API-TST-008 — Dataset Version Retrieval

Verify requested immutable dataset versions remain correctly associated.

## API-TST-009 — Invalid Resource Identifier

Verify malformed identifiers are rejected.

## API-TST-010 — Missing Resource

Verify valid but nonexistent identifiers produce HTTP 404.

## API-TST-011 — Valid Forecast Request

Verify supported input produces actual calculated forecasting records.

## API-TST-012 — Insufficient Forecast Information

Verify unsupported historical coverage produces a meaningful error.

## API-TST-013 — Forecast Evaluation Retrieval

Verify returned evaluation results match stored calculations.

## API-TST-014 — Experiment Creation

Verify supported fictional configurations create valid configured records.

## API-TST-015 — Invalid Experiment Configuration

Verify unsupported configurations cannot proceed to execution.

## API-TST-016 — Execution Status Integrity

Verify execution status reflects actual processing outcomes.

## API-TST-017 — Duplicate Execution Prevention

Verify repeated requests do not unintentionally create duplicate active executions.

## API-TST-018 — Completed Result Retrieval

Verify completed analytical results correspond to the requested execution.

## API-TST-019 — Incomplete Result Rejection

Verify incomplete results cannot be represented as completed comparisons.

## API-TST-020 — Comparison Compatibility

Verify incompatible analytical results are rejected.

## API-TST-021 — Recommendation Creation

Verify a supported evaluation produces an actual advisory decision record.

## API-TST-022 — Inconclusive Recommendation

Verify an inconclusive analytical outcome is returned as a successful evaluation.

## API-TST-023 — Recommendation Evidence Integrity

Verify supporting evidence references the correct analytical records.

## API-TST-024 — Financial Assumption Validation

Verify missing economic assumptions prevent unsupported monetary calculations.

## API-TST-025 — Financial Result Retrieval

Verify persisted financial results retain their original assumptions.

## API-TST-026 — Pagination

Verify page boundaries, record counts and empty result handling.

## API-TST-027 — Invalid Filter

Verify unsupported filtering parameters are rejected.

## API-TST-028 — Idempotent Request

Verify repeated equivalent requests do not create unintended duplicates.

## API-TST-029 — Idempotency Conflict

Verify reuse of an operation identifier with different content produces HTTP 409.

## API-TST-030 — Database Failure

Verify controlled persistence failure produces an appropriate sanitized error.

## API-TST-031 — Response Schema Compatibility

Verify actual responses conform to approved response schemas.

## API-TST-032 — Sensitive Information Protection

Verify error responses and successful payloads do not expose prohibited information.

## API-TST-033 — Frontend Contract Compatibility

Verify frontend request and response types remain compatible with implemented backend schemas.

## API-TST-034 — Historical Record Consistency

Verify changing current application selections does not modify historical resource responses.

## API-TST-035 — Application Restart

Verify required API resources remain accessible after application restart.

## API-TST-036 — Optional Module Isolation

Verify the core API remains operational when optional modules are not enabled.

Detailed test fixtures, procedures and expected outcomes belong in test_cases.md.

---

# 42. API Implementation Phase Mapping

| Phase | API Responsibility |
|---|---|
| Phase 00 | Contract review and outstanding architecture decisions |
| Phase 01 | Application health and foundational API infrastructure |
| Phase 02 | Dataset generation, import, validation and retrieval |
| Phase 03 | Approved abstract experiment interfaces |
| Phase 04 | Forecasting interfaces and evaluation retrieval |
| Phase 05 | Comparison and recommendation interfaces |
| Phase 06 | Complete frontend API integration |
| Phase 07 | RevenueGuard and authorized optional interfaces |
| Phase 08 | Full API contract and regression verification |

Workspace summary functionality may be introduced incrementally as its dependent records become available.

Do not return fictional downstream information during earlier development phases.

---

# 43. API Requirement Traceability

| API Group | Product Requirements |
|---|---|
| Platform | PR-PLT, PR-OVR |
| Data Studio | PR-DAT |
| Demand Intelligence | PR-FCT |
| Simulation Lab | PR-SIM |
| Scenario Comparison | PR-CMP |
| Decision Intelligence | PR-DEC |
| RevenueGuard | PR-REV |
| NetworkFlow | PR-NET |
| History | PR-HIS |
| Preferences | PR-SET |
| Cross-cutting contracts | PR-QLT |

Detailed endpoint-to-functional-requirement and endpoint-to-test mapping must be maintained in requirements_traceability.md.

Existing product and functional requirement identifiers must remain unchanged.

---

# 44. Outstanding API Decisions

The following decisions require confirmation before implementation:

- Exact package versions.
- Final dataset schema.
- Supported file-size limits.
- Exact forecasting configuration schemas.
- Approved abstract analytical configuration schemas.
- Metric code registry.
- Decision configuration schema.
- Financial assumption schema.
- Execution strategy.
- Request timeout values.
- Polling behaviour if asynchronous execution is approved.
- Persistent idempotency mechanism.
- Idempotency retention policy.
- API type-generation approach.
- Pagination limits.
- Supported export formats.

These decisions must be resolved using the relevant technical specifications and Phase 00 audit.

Do not silently treat structural examples as approved executable analytical configurations.

---

# 45. API Completion Criteria

The API implementation is accepted when:

1. Required endpoints are implemented.
2. Request validation behaves correctly.
3. Response models match actual behaviour.
4. Successful operations use actual application services.
5. Error responses follow the approved contract.
6. Persistent resource relationships remain valid.
7. Analytical outputs preserve provenance.
8. Incomplete operations remain distinguishable.
9. Duplicate submission safeguards work.
10. Pagination and filtering behave consistently.
11. Applicable privacy requirements are satisfied.
12. API documentation matches implemented interfaces.
13. Frontend contracts remain compatible.
14. Mandatory API tests pass.
15. Relevant integration and regression tests pass.
16. No critical unresolved API defects remain.

The existence of endpoint definitions does not establish completed functionality.

Each required API operation must be executed and verified.

---

# 46. Final API Principle

The HP ForecourtIQ API is the authoritative communication boundary between user-facing workflows and backend application functionality.

Every endpoint must perform its documented responsibility.

Every input must be appropriately validated.

Every significant output must originate from actual application records or computation.

Every failure must be represented accurately.

Every analytical result must preserve relevant provenance.

Every completed API capability must be supported by verification evidence.

The API architecture must support a coherent and maintainable analytical application without unnecessary complexity or misleading functionality.

**HP ForecourtIQ — Predict. Simulate. Optimize.**
