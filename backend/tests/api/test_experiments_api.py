"""API integration tests for Simulation Lab endpoints (Phase 03)."""

from fastapi.testclient import TestClient


def test_create_execute_and_retrieve_experiment(client: TestClient) -> None:
    opts = client.get("/api/v1/experiment-options")
    assert opts.status_code == 200
    assert opts.json()["data"]["model_code"] == "GENERIC_MULTI_CHANNEL_QUEUE"

    # Create dataset first to verify dataset_version_id linkage
    gen = client.post(
        "/api/v1/datasets/generate",
        json={
            "name": "Sim Source Dataset",
            "generator_code": "SYNTHETIC_DAILY_CYCLE",
            "generation_config": {"frequency": "DAILY", "period_count": 20, "seed": 11},
        },
    )
    ver_id = gen.json()["data"]["dataset_version_id"]

    exp_payload = {
        "name": "Channel Capacity Comparison",
        "dataset_version_id": ver_id,
        "source_type": "SYNTHETIC",
        "configuration": {"horizon_periods": 12, "replications": 5, "seed": 42},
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
    }
    create_resp = client.post(
        "/api/v1/experiments", json=exp_payload, headers={"Idempotency-Key": "exp-create-1"}
    )
    assert create_resp.status_code == 201
    exp_id = create_resp.json()["data"]["id"]

    # Execute experiment
    exec_resp = client.post(
        f"/api/v1/experiments/{exp_id}/execute", headers={"Idempotency-Key": "exp-exec-1"}
    )
    assert exec_resp.status_code == 201
    run_data = exec_resp.json()["data"]
    assert run_data["status"] == "COMPLETED"
    run_id = run_data["id"]

    # Retrieve results
    res_resp = client.get(f"/api/v1/experiment-runs/{run_id}/results")
    assert res_resp.status_code == 200
    scenarios = res_resp.json()["data"]["scenarios"]
    assert len(scenarios) == 3
    assert len(scenarios[0]["metrics"]) == 6


def test_experiment_rejects_fewer_than_two_alternatives(client: TestClient) -> None:
    bad_payload = {
        "name": "Invalid Experiment",
        "scenarios": [
            {"name": "Base", "role": "BASELINE", "configuration": {"service_channels": 2}},
            {"name": "Alt1", "role": "ALTERNATIVE", "configuration": {"service_channels": 3}},
            {"name": "Base2", "role": "BASELINE", "configuration": {"service_channels": 4}},
        ],
    }
    resp = client.post("/api/v1/experiments", json=bad_payload)
    assert resp.status_code == 422
    assert resp.json()["error"]["code"] == "INVALID_EXPERIMENT"
