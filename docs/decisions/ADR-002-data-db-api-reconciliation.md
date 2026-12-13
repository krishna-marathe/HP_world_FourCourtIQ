# ADR-002: Data, Database, and API Contract Reconciliation

- **Status:** Accepted (Phase 00 Reconciliation)
- **Date:** 2026-12-13

## Decisions
1. **Dataset `frequency` Metadata (`DAILY` | `WEEKLY`):**
   - `dataset_versions` table includes `frequency TEXT NOT NULL CHECK (frequency IN ('DAILY', 'WEEKLY'))`.
   - `POST /api/v1/datasets/import`, `POST /api/v1/datasets/generate`, and all dataset version summary/detail responses explicitly include `frequency`.
2. **Duplicate Dataset Content Policy:**
   - Equivalent canonical `content_hash` + matching `frequency` + matching `source_type` reuses the existing accepted `dataset_version` and returns `200 OK` with `"reused_existing": true` (vs `201 Created` with `"reused_existing": false` for new versions). Incompatible provenance is never merged.
3. **Persistent Idempotency (`Idempotency-Key`):**
   - Add `idempotency_keys` table (`id`, `idempotency_key`, `endpoint`, `request_hash`, `response_status`, `response_body_json`, `created_at`) with unique `(idempotency_key, endpoint)`.
   - Same key + matching `request_hash` replays stored response; same key + different `request_hash` returns `409 IDEMPOTENCY_CONFLICT`.
4. **DB-to-API Schema Mapping:**
   - Pydantic schemas explicitly map DB column names to API contract fields (e.g., `method_code` → `selected_method`, `scenario_role` → `role`, `execution_status` → `status`, `source_classification` → `source_type`, `assumptions_json` → `economic_assumptions`).
   - Preserve `scenario_results.result_status` (`COMPLETE` | `INCOMPLETE`) separately from `ExecutionStatus` (`CONFIGURED` | `RUNNING` | `COMPLETED` | `FAILED`).
5. **Error Contract Mapping:**
   - Internal DB/validation/analytical errors (`DUPLICATE_RECORD`, `INVALID_REFERENCE`, `CONSTRAINT_VIOLATION`, `MIGRATION_FAILED`) map cleanly to public API error codes (`409`, `422`, `500`, `503`) without exposing stack traces or filesystem paths.
