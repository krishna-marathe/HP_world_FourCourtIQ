"""API integration tests for Scenario Comparison and Decision Intelligence (Phase 05)."""

from fastapi.testclient import TestClient


def test_comparison_and_recommendation_end_to_end(client: TestClient) -> None:
    opts = client.get("/api/v1/decision-options")
    assert opts.status_code == 200
    assert len(opts.json()["data"]["objectives"]) == 3

    exp = client.post(
        "/api/v1/experiments",
        json={
            "name": "Decision E2E",
            "configuration": {
                "arrival_rate_per_period": 8.0,
                "mean_service_time": 0.12,
                "horizon_periods": 20,
                "replications": 10,
                "seed": 42,
            },
            "scenarios": [
                {
                    "name": "Base (1ch)",
                    "role": "BASELINE",
                    "configuration": {"service_channels": 1},
                },
                {
                    "name": "Alt A (2ch)",
                    "role": "ALTERNATIVE",
                    "configuration": {"service_channels": 2},
                },
                {
                    "name": "Alt B (3ch)",
                    "role": "ALTERNATIVE",
                    "configuration": {"service_channels": 3},
                },
            ],
        },
    )
    assert exp.status_code == 201
    exp_id = exp.json()["data"]["id"]

    run_resp = client.post(f"/api/v1/experiments/{exp_id}/execute")
    assert run_resp.status_code == 201
    run_id = run_resp.json()["data"]["id"]

    cmp_resp = client.get(f"/api/v1/experiment-runs/{run_id}/comparison")
    assert cmp_resp.status_code == 200
    assert len(cmp_resp.json()["data"]["alternatives"]) == 2

    assump_resp = client.get(f"/api/v1/experiment-runs/{run_id}/assumptions")
    assert assump_resp.status_code == 200

    rec_resp = client.post(
        "/api/v1/recommendations",
        json={
            "experiment_run_id": run_id,
            "objective_code": "MINIMIZE_WAIT_P90",
            "constraints": {"max_utilization": 0.95},
        },
        headers={"Idempotency-Key": "rec-create-1"},
    )
    assert rec_resp.status_code == 201
    rec_data = rec_resp.json()["data"]
    assert rec_data["decision_outcome"] in (
        "ALTERNATIVE_PREFERRED",
        "BASELINE_PREFERRED",
        "INCONCLUSIVE",
        "NO_FEASIBLE_SCENARIO",
    )
    rec_id = rec_data["id"]

    ev_resp = client.get(f"/api/v1/recommendations/{rec_id}/evidence")
    assert ev_resp.status_code == 200
    assert len(ev_resp.json()["data"]) >= 4

    ws_resp = client.get("/api/v1/workspace/summary")
    assert ws_resp.status_code == 200
    latest_rec = ws_resp.json()["data"]["latest_recommendation"]
    assert latest_rec is not None
    assert latest_rec["id"] == rec_id
    assert len(latest_rec["evidence"]) >= 4
