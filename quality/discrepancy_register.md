# HP ForecourtIQ — Cross-Specification Discrepancy Register

| ID | Affected Documents | Discrepancy | Resolution Applied |
|---|---|---|---|
| `DISC-001` | `README (1).md` vs workspace | Misnamed file; references `docs/`, `quality/`, `prompts/`, `sources/` | Consolidated into `README.md` reflecting flat-root specs and `sources/` limitation; removed `README (1).md`. |
| `DISC-002` | `phase_report_template.md` | Lines 2033–2632 contained concatenated init prompt | Trimmed duplicate lines 2033–2632; preserved complete template (lines 1–2032). |
| `DISC-003` | `progress.json` vs `implementation_plan.md` | Lowercase `"not_started"`, old titles, missing fields | Upgraded to `progress.json` v2 with canonical statuses, 9 phases, advance authorization, gates, and tasks. |
| `DISC-004` | `data_specification.md` vs `database_schema.md` & `api_contracts.md` | `frequency` missing in `dataset_versions` and Data Studio APIs | Added `frequency` (`DAILY` \| `WEEKLY`) to DB model, schemas, and Data Studio endpoints (`ADR-002`). |
| `DISC-005` | `data_specification.md` vs `api_contracts.md` | Duplicate-content reuse response undefined | Return `200 OK` with `reused_existing: true` on canonical hash+frequency+source_type match (`ADR-002`). |
| `DISC-006` | `api_contracts.md` vs `database_schema.md` | `Idempotency-Key` has no DB table | Added `idempotency_keys` table (`ADR-002`). |
| `DISC-007` | `database_schema.md` vs `api_contracts.md` | Column names vs API field names & DB error codes | Explicit Pydantic serializer mappings and error code translation (`ADR-002`). |
| `DISC-008` | `non_functional_requirements.md` | `NFR-ENV-001..003` lack Priority; `ENV` omitted from §2 | Classified `NFR-ENV-001..003` as `P0` under `ENV` category in traceability. |
| `DISC-009` | `product_requirements.md` vs `functional_requirements.md` | `PR-FCT-011` (P2) unmapped in `FR-*` | `PR-FCT-011` remains deferred P2; tracked in `requirements_traceability.md`. |
| `DISC-010` | `requirements_traceability.md` vs `test_cases.md` | `NFR-TST-009` mapped to both `PV-009` & `PV-010`; `E2E-FLOW-*` vs `E2E-TST-*`; missing `MOD-QLT`/Export/Sensitivity | Standardize on `E2E-TST-001..010` (cross-referencing `E2E-FLOW-*`); separate `PV-009` (80% backend) and `PV-010` (90% analytical/decision); add Export/Sensitivity/QLT traceability. |
| `DISC-011` | `ui_ux.md` §37 vs `UI-TST-038` | `1280 px` overlaps Laptop (`1024–1279`) and Desktop (`>=1280`) | Verify Mobile `390px`, Tablet `768px`, Laptop `1280px` (compact/desktop boundary), Desktop `1440px` per Phase 06 responsive checklist. |
| `DISC-012` | `test_cases.md` (`FIX-FCT-002`) vs `analytics_engine.md` | "Final 5 observations" rolling-origin convention | Adopted final-5 one-step rolling-origin convention for Phase 04 evaluation and fixtures. |
