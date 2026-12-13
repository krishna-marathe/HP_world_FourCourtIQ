# HP ForecourtIQ — Intelligent Retail Operations Digital Twin
**Predict. Simulate. Optimize.**

> HPCL Retail Open Innovation — HP Power Lab 3.0, Problem Statement 3.  
> Offline retail operations decision-support and fictional experimentation platform.

## 1. Prerequisites
- **Operating System:** Windows 10/11 (`AMD64`) or compatible desktop environment
- **Python:** `3.11.0` (with `venv` and `pip`)
- **Node.js & npm:** `Node.js v24.7.0` / `npm 11.6.1`
- **Browser (for E2E):** Google Chrome (used by Playwright `channel: "chrome"`)

## 2. Installation & Database Initialization
### Backend
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\pip.exe install -e ".[dev]"
.\.venv\Scripts\python.exe -m alembic upgrade head
```

### Frontend
```powershell
cd frontend
npm install
```

## 3. Running Locally
### Start Backend API (`http://127.0.0.1:8000`)
```powershell
cd backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```
API docs are available at `http://127.0.0.1:8000/docs`.

### Start Frontend (`http://localhost:5173`)
```powershell
cd frontend
npm run dev
```

### Production Frontend Build
```powershell
cd frontend
npm run build
```

## 4. Verification & Testing
### Backend (`backend/`)
```powershell
.\.venv\Scripts\python.exe -m pytest --cov=app --cov-report=term-missing
.\.venv\Scripts\python.exe -m ruff check .
.\.venv\Scripts\python.exe -m ruff format --check .
.\.venv\Scripts\python.exe -m mypy app
```

### Frontend (`frontend/`)
```powershell
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

## 5. Implemented Modules
- **Core (P0):** Overview (`/`), Data Studio (`/data-studio`), Demand Intelligence (`/demand-intelligence`), Simulation Lab (`/simulation-lab`), Scenario Comparison (`/scenario-comparison`), Decision Intelligence (`/decision-intelligence`).
- **Extensions (P1/P2):** RevenueGuard (`/revenueguard`), NetworkFlow Lite (`/networkflow`), Experiment History (`/experiments`), Result Export (`/api/v1/experiment-runs/{id}/export`), Sensitivity Evaluation (`/api/v1/experiment-runs/{id}/sensitivity`), Settings (`/settings`).

## 6. Data Handling & Product Limitations
- **Offline Advisory Tool:** Operates strictly on synthetic or explicitly approved anonymous aggregate datasets (`aggregate-service-v1`). Does not model physical fuel equipment, station layouts, safety systems, or customer PII.
- **Missing Primary Sources (`sources/`):** Original external research files were not present in the starter workspace; `research_summary.md` is used as the internal research summary.
- **Forecast Uncertainty:** Forecast uncertainty bounds (`lower_bound`, `upper_bound`) remain `null` and are disclosed as unavailable rather than fabricated.
- **Illustrative Financials:** RevenueGuard calculations require explicit user-supplied economic assumptions and represent illustrative estimates only—not verified HPCL financial outcomes.
