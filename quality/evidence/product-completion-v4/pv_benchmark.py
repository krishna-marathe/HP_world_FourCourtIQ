"""Executable PV-001 through PV-008 benchmark runner for HP ForecourtIQ V4."""

from __future__ import annotations

import json
import os
import statistics
import subprocess
import sys
import tempfile
import time
import tracemalloc
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
BACKEND = ROOT / "backend"
PYTHON = BACKEND / ".venv" / "Scripts" / "python.exe"


def measure_pv001_startup(db_path: Path) -> list[float]:
    """PV-001: 5 clean backend launches on disposable DB."""
    durations: list[float] = []
    env = os.environ.copy()
    env["DATABASE_URL"] = f"sqlite:///{db_path.as_posix()}"
    for i in range(5):
        port = 8020 + i
        t0 = time.perf_counter()
        proc = subprocess.Popen(
            [str(PYTHON), "-m", "uvicorn", "app.main:app", "--host", "127.0.0.1", "--port", str(port)],
            cwd=str(BACKEND),
            env=env,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        try:
            url = f"http://127.0.0.1:{port}/api/v1/health"
            deadline = t0 + 15.0
            while time.perf_counter() < deadline:
                try:
                    with urllib.request.urlopen(url, timeout=0.5) as resp:
                        if resp.status == 200:
                            durations.append(round(time.perf_counter() - t0, 4))
                            break
                except Exception:
                    time.sleep(0.05)
            else:
                raise RuntimeError(f"Backend failed to start within 15s on launch {i + 1}")
        finally:
            proc.terminate()
            proc.wait(timeout=5)
    return durations


def main() -> None:
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        db_path = Path(tmp) / "pv_bench.db"
        env = os.environ.copy()
        env["DATABASE_URL"] = f"sqlite:///{db_path.as_posix()}"

        # Run alembic migrations once on disposable DB
        subprocess.run(
            [str(PYTHON), "-m", "alembic", "upgrade", "head"],
            cwd=str(BACKEND),
            env=env,
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

        # PV-001
        pv001 = measure_pv001_startup(db_path)

        # In-process TestClient benchmarks for PV-003..PV-008
        os.environ["DATABASE_URL"] = f"sqlite:///{db_path.as_posix()}"
        sys.path.insert(0, str(BACKEND))
        from fastapi.testclient import TestClient  # noqa: E402
        from app.main import app  # noqa: E402

        with TestClient(app) as client:
            # PV-003: Standard API Latency (5 warm-up, 30 measured per endpoint)
            endpoints = [
                "/api/v1/health",
                "/api/v1/application/info",
                "/api/v1/datasets",
                "/api/v1/workspace/summary",
            ]
            for ep in endpoints:
                for _ in range(5):
                    client.get(ep)
            latencies_ms: list[float] = []
            for ep in endpoints:
                for _ in range(30):
                    t0 = time.perf_counter()
                    r = client.get(ep)
                    assert r.status_code == 200
                    latencies_ms.append((time.perf_counter() - t0) * 1000.0)
            latencies_ms.sort()
            p95_idx = int(0.95 * len(latencies_ms)) - 1
            pv003 = {
                "samples": len(latencies_ms),
                "p50_ms": round(statistics.median(latencies_ms), 2),
                "p95_ms": round(latencies_ms[p95_idx], 2),
                "max_ms": round(max(latencies_ms), 2),
            }

            # PV-004: 10,000-record CSV import
            from datetime import UTC, datetime, timedelta

            base_dt = datetime(2000, 1, 1, tzinfo=UTC)
            rows = ["period_index,period_start,demand_count,completed_count"]
            for i in range(10000):
                dt = (base_dt + timedelta(days=i)).strftime("%Y-%m-%dT00:00:00Z")
                rows.append(f"{i},{dt},{100 + (i % 25)},{95 + (i % 25)}")
            csv_bytes = "\n".join(rows).encode("utf-8")

            t0 = time.perf_counter()
            imp = client.post(
                "/api/v1/datasets/import",
                files={"file": ("pv10k.csv", csv_bytes, "text/csv")},
                data={
                    "name": "PV 10k Reference Workload",
                    "source_type": "SYNTHETIC",
                    "schema_version": "aggregate-service-v1",
                    "frequency": "DAILY",
                },
            )
            pv004_s = round(time.perf_counter() - t0, 4)
            assert imp.status_code == 201, imp.text
            ver_id = imp.json()["data"]["dataset_version_id"]
            assert imp.json()["data"]["record_count"] == 10000

            # PV-005: Historical Analytics on 10,000-record dataset
            t0 = time.perf_counter()
            sum_r = client.get(f"/api/v1/dataset-versions/{ver_id}/summary")
            ser_r = client.get(f"/api/v1/dataset-versions/{ver_id}/series?max_points=240")
            pv005_s = round(time.perf_counter() - t0, 4)
            assert sum_r.status_code == 200
            assert ser_r.status_code == 200
            assert ser_r.json()["data"]["series_mode"] == "BUCKET_MEAN"

            # PV-006: Forecasting on 10,000-record dataset
            t0 = time.perf_counter()
            fc_r = client.post(
                "/api/v1/forecasts",
                json={
                    "dataset_version_id": ver_id,
                    "name": "PV 10k Forecast",
                    "method_code": "AUTO",
                    "forecast_period_count": 7,
                    "configuration": {"window_size": 3},
                },
            )
            pv006_s = round(time.perf_counter() - t0, 4)
            assert fc_r.status_code == 201, fc_r.text

            # PV-007: Bounded Computational Experiment (10 replications, 24 periods)
            t0 = time.perf_counter()
            exp_r = client.post(
                "/api/v1/experiments",
                json={
                    "name": "PV Bounded SimPy Benchmark",
                    "dataset_version_id": ver_id,
                    "source_type": "SYNTHETIC",
                    "configuration": {"horizon_periods": 24, "replications": 10, "seed": 42},
                    "scenarios": [
                        {
                            "name": "Baseline (2 Channels)",
                            "role": "BASELINE",
                            "configuration": {"service_channels": 2, "mean_service_time": 0.02},
                        },
                        {
                            "name": "Alternative A (3 Channels)",
                            "role": "ALTERNATIVE",
                            "configuration": {"service_channels": 3, "mean_service_time": 0.02},
                        },
                        {
                            "name": "Alternative B (4 Channels)",
                            "role": "ALTERNATIVE",
                            "configuration": {"service_channels": 4, "mean_service_time": 0.02},
                        },
                    ],
                },
            )
            assert exp_r.status_code == 201, exp_r.text
            exp_id = exp_r.json()["data"]["id"]
            run_r = client.post(f"/api/v1/experiments/{exp_id}/execute")
            pv007_s = round(time.perf_counter() - t0, 4)
            assert run_r.status_code == 201, run_r.text

            # PV-008: Memory Behaviour across 20 repeated summary & workspace calls
            tracemalloc.start()
            snap_start = tracemalloc.take_snapshot()
            for _ in range(20):
                client.get("/api/v1/workspace/summary")
                client.get(f"/api/v1/dataset-versions/{ver_id}/summary")
            snap_end = tracemalloc.take_snapshot()
            current_b, peak_b = tracemalloc.get_traced_memory()
            tracemalloc.stop()
            diff_stats = snap_end.compare_to(snap_start, "lineno")
            net_growth_kb = round(sum(s.size_diff for s in diff_stats) / 1024.0, 2)
            pv008 = {
                "operations": 40,
                "current_traced_kb": round(current_b / 1024.0, 2),
                "peak_traced_kb": round(peak_b / 1024.0, 2),
                "net_growth_kb": net_growth_kb,
            }

        results = {
            "pv001_startup_seconds": pv001,
            "pv001_max_seconds": max(pv001),
            "pv003_api_latency": pv003,
            "pv004_10k_import_seconds": pv004_s,
            "pv005_10k_analytics_seconds": pv005_s,
            "pv006_10k_forecast_seconds": pv006_s,
            "pv007_simpy_benchmark_seconds": pv007_s,
            "pv008_memory_behaviour": pv008,
        }
        out_path = Path(__file__).parent / "pv_results.json"
        out_path.write_text(json.dumps(results, indent=2), encoding="utf-8")
        print(json.dumps(results, indent=2))


if __name__ == "__main__":
    main()
