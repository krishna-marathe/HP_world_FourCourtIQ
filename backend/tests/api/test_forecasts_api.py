"""API integration tests for Demand Intelligence endpoints (Phase 04)."""

from fastapi.testclient import TestClient


def test_forecast_workflow_and_insufficient_history(client: TestClient) -> None:
    methods = client.get("/api/v1/forecast-methods")
    assert methods.status_code == 200
    assert len(methods.json()["data"]["methods"]) == 3

    # Short dataset (10 records < 14) should fail suitability & forecast creation
    short_gen = client.post(
        "/api/v1/datasets/generate",
        json={
            "name": "Short Series",
            "generator_code": "SYNTHETIC_WEEKLY_PATTERN",
            "generation_config": {"frequency": "DAILY", "period_count": 10, "seed": 5},
        },
    )
    short_ver = short_gen.json()["data"]["dataset_version_id"]
    bad_fc = client.post(
        "/api/v1/forecasts",
        json={
            "dataset_version_id": short_ver,
            "name": "Should Fail",
            "method_code": "AUTO",
            "forecast_period_count": 5,
        },
    )
    assert bad_fc.status_code == 422
    assert bad_fc.json()["error"]["code"] == "INSUFFICIENT_HISTORY"

    # Valid dataset (21 records)
    ok_gen = client.post(
        "/api/v1/datasets/generate",
        json={
            "name": "Forecastable Series",
            "generator_code": "SYNTHETIC_WEEKLY_PATTERN",
            "generation_config": {"frequency": "DAILY", "period_count": 21, "seed": 9},
        },
    )
    ok_ver = ok_gen.json()["data"]["dataset_version_id"]

    fc_resp = client.post(
        "/api/v1/forecasts",
        json={
            "dataset_version_id": ok_ver,
            "name": "7-Day Demand Forecast",
            "method_code": "AUTO",
            "forecast_period_count": 7,
        },
        headers={"Idempotency-Key": "fc-create-1"},
    )
    assert fc_resp.status_code == 201
    fc_data = fc_resp.json()["data"]
    assert fc_data["status"] == "COMPLETED"
    assert fc_data["selected_method"] in ("NAIVE_LAST_VALUE", "ROLLING_MEAN")
    fc_id = fc_data["id"]

    pts_resp = client.get(f"/api/v1/forecasts/{fc_id}/points")
    assert pts_resp.status_code == 200
    pts = pts_resp.json()["data"]
    assert len(pts) == 7
    assert pts[0]["lower_bound"] is None
    assert pts[0]["upper_bound"] is None

    eval_resp = client.get(f"/api/v1/forecasts/{fc_id}/evaluation")
    assert eval_resp.status_code == 200
    evals = eval_resp.json()["data"]
    assert len(evals) == 2
    assert sum(1 for e in evals if e["is_selected"]) == 1
