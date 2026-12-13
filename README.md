# HP ForecourtIQ — Intelligent Retail Operations Digital Twin
**Predict. Simulate. Optimize.**

> HPCL Retail Open Innovation — HP Power Lab 3.0, Problem Statement 3.  
> Offline retail operations decision-support and fictional experimentation platform.

## 1. Project Overview & Scope
HP ForecourtIQ provides an integrated, transparent analytical workflow:
**Validated Aggregate Data → Historical Analytics → Demand Forecasting → Generic Fictional Service Simulation → Scenario Comparison → Evidence-Based Advisory Decision → Explanation → Illustrative Business Intelligence (RevenueGuard)**.

### Scope & Validation Limitations
- **Offline Advisory Tool:** Operates on synthetic or explicitly approved anonymous aggregate datasets. Does not model physical fuel equipment, station geometry, safety-critical systems, surveillance, or customer PII.
- **Missing Primary Sources (`sources/`):** The original external research files referenced in earlier starter-pack notes are not present in this workspace. `research_summary.md` is used as the authoritative internal research summary, and missing primary documents are recorded as a validation limitation—no real-world HPCL operational effectiveness is claimed.

## 2. Specification & Governance Layout (Flat Root)
- `AGENTS.md` — Binding agent workflow and engineering standards
- `MASTER_CONTEXT.MD` — Master project identity, objectives, and architecture context
- `overview.md` — Product overview, users, and scope
- `research_summary.md` — Research knowledge base and evidence boundaries
- `product_requirements.md` — Product requirements (`PR-*`, 106 items)
- `functional_requirements.md` — Functional requirements (`FR-*`, 121 items)
- `non_functional_requirements.md` — Non-functional requirements (`NFR-*`, 186 items)
- `technical_implementation.md` — Modular monolith architecture and module layout
- `database_schema.md` — SQLite schema, tables, constraints, and indexes
- `api_contracts.md` — `/api/v1` endpoints, envelopes, error codes, and idempotency
- `data_specification.md` — Canonical `aggregate-service-v1` CSV schema, SHA-256 fingerprinting, validation rules
- `analytics_engine.md` — Forecasting, SimPy simulation, comparison, uncertainty, and decision methodologies
- `ui_ux.md` — Dark navy/blue design system, 10 routes, 20 shared components, accessibility, responsiveness
- `implementation_plan.md` — 9-phase roadmap (`PH-00` through `PH-08`)
- `testing_strategy.md`, `test_cases.md`, `requirements_traceability.md` — QA strategy, 348 test cases, traceability matrix
- `phase_gate_protocol.md`, `phase_report_template.md`, `progress.json` — Phase gates (`G01`–`G08`) and state persistence

## 3. Planned Application Directory Structure
- `backend/` — Python 3.11 + FastAPI + SQLAlchemy 2.x + Alembic + SQLite + NumPy/Pandas/SimPy + Pytest/Ruff/Mypy
- `frontend/` — React + TypeScript + Vite + Tailwind CSS + shadcn/ui + Recharts + Vitest/Playwright/ESLint
- `data/` — `synthetic/`, `imports/`, `storage/` (`forecourtiq.db`), `exports/`
- `docs/decisions/` — Architecture Decision Records (`ADR-*`)
- `quality/` — `reports/` (`phase-00.md`..`phase-08.md`), `evidence/`, `defects/`, `discrepancy_register.md`

*(Startup, installation, and verification commands will be added to this README after Phase 01–08 implementation and verification.)*
