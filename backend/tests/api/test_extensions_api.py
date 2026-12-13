"""API integration tests for Phase 07 extensions."""

from fastapi.testclient import TestClient


def test_revenueguard_export_sensitivity_networkflow_and_settings(client: TestClient) -> None:
    # Create & run an experiment
    exp = client.post(
        "/api/v1/experiments",
        json={
            "name": "Phase 07 Extension Exp",
            "configuration": {
                "arrival_rate_per_period": 8.0,
                "mean_service_time": 0.1,
                "horizon_periods": 10,
                "replications": 5,
                "seed": 42,
            },
            "scenarios": [
                {"name": "Base", "role": "BASELINE", "configuration": {"service_channels": 1}},
                {"name": "Alt A", "role": "ALTERNATIVE", "configuration": {"service_channels": 2}},
                {"name": "Alt B", "role": "ALTERNATIVE", "configuration": {"service_channels": 3}},
            ],
        },
    ).json()["data"]
    exp_id = exp["id"]
    alt_a_id = exp["scenarios"][1]["id"]
    run_id = client.post(f"/api/v1/experiments/{exp_id}/execute").json()["data"]["id"]

    # 1. RevenueGuard: missing assumption -> 422
    bad_rg = client.post(
        "/api/v1/revenueguard/calculations",
        json={
            "experiment_run_id": run_id,
            "comparison_scenario_id": alt_a_id,
            "calculation_type": "ILLUSTRATIVE_REVENUE_DIFFERENCE",
            "currency_code": "INR",
            "economic_assumptions": {},
        },
    )
    assert bad_rg.status_code == 422
    assert bad_rg.json()["error"]["code"] == "MISSING_FINANCIAL_ASSUMPTION"

    # RevenueGuard: valid calculation
    ok_rg = client.post(
        "/api/v1/revenueguard/calculations",
        json={
            "experiment_run_id": run_id,
            "comparison_scenario_id": alt_a_id,
            "calculation_type": "ILLUSTRATIVE_REVENUE_DIFFERENCE",
            "currency_code": "INR",
            "economic_assumptions": {"unit_value": "150.00"},
        },
    )
    assert ok_rg.status_code == 201
    assert ok_rg.json()["data"]["source_classification"] == "SYNTHETIC"

    # 2. Export (JSON & CSV)
    exp_json = client.get(f"/api/v1/experiment-runs/{run_id}/export?format=json")
    assert exp_json.status_code == 200
    assert "limitations" in exp_json.json()

    exp_csv = client.get(f"/api/v1/experiment-runs/{run_id}/export?format=csv")
    assert exp_csv.status_code == 200
    assert "metric_code" in exp_csv.text

    # 3. Sensitivity Evaluation
    sens = client.post(f"/api/v1/experiment-runs/{run_id}/sensitivity")
    assert sens.status_code == 200
    assert sens.json()["data"]["ephemeral"] is True
    assert len(sens.json()["data"]["results"]) == 9

    # 4. NetworkFlow Lite
    s1 = client.post(
        "/api/v1/benchmarks/summaries",
        json={
            "anonymous_code": "ANON-SYN-01",
            "display_name": "Synthetic Cluster A",
            "source_type": "SYNTHETIC",
            "metrics": {"WAIT_P90": 0.45, "THROUGHPUT": 8.0},
        },
    ).json()["data"]["id"]
    s2 = client.post(
        "/api/v1/benchmarks/summaries",
        json={
            "anonymous_code": "ANON-SYN-02",
            "display_name": "Synthetic Cluster B",
            "source_type": "SYNTHETIC",
            "metrics": {"WAIT_P90": 0.25, "THROUGHPUT": 9.5},
        },
    ).json()["data"]["id"]
    cmp_bm = client.post("/api/v1/benchmarks/compare", json={"summary_ids": [s1, s2]})
    assert cmp_bm.status_code == 200
    assert cmp_bm.json()["data"]["comparable"] is True

    # 5. Application Settings
    pref_patch = client.patch("/api/v1/preferences/decimal_places", json={"value": 4})
    assert pref_patch.status_code == 200
    pref_get = client.get("/api/v1/preferences")
    assert pref_get.status_code == 200
    assert pref_get.json()["data"]["decimal_places"]["value"] == 4
