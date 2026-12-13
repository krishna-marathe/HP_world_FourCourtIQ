# ADR-001: Governance, Advance Authorization, and Technology Stack

- **Status:** Accepted (Phase 00 Reconciliation)
- **Date:** 2026-12-13

## 1. Advance Implementation Authorization vs. Human Acceptance
Per the Master End-to-End Development Execution instruction:
- Phases `01` through `08` have **advance implementation authorization** and must execute **sequentially**.
- Technical gates `G01`–`G07` must pass before advancing to the next phase.
- `G08` (Human Approval) remains `PENDING_APPROVAL` for intermediate phases (`advance_authorization: true`, `human_acceptance: "PENDING"`), and final product release acceptance requires explicit human approval. Phases must never be marked `APPROVED` without explicit human acceptance.

## 2. Approved Technology Stack (Modular Monolith)
- **Backend:** Python 3.11.0, FastAPI, Uvicorn, Pydantic v2, Pydantic Settings, SQLAlchemy 2.x, Alembic, SQLite (with `PRAGMA foreign_keys=ON`).
- **Analytical:** NumPy, Pandas, SimPy (Phase 03), and `scipy` (or pure-Python Student's *t* / exact statistical table in Phase 05 when justified). `scikit-learn` / `XGBoost` are excluded from core P0 scope.
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, shadcn/ui conventions, Lucide React, Recharts, React Router, TanStack Query, React Hook Form + Zod.
- **QA & Tooling:** Pytest, pytest-cov, HTTPX, Ruff, Mypy, Vitest, React Testing Library, Playwright, ESLint, TypeScript (`tsc`), `axe-core` / `@axe-core/playwright`.
