"""API integration tests for Data Studio endpoints (Phase 02)."""

from fastapi.testclient import TestClient


def test_generate_list_records_summary_validation_suitability(client: TestClient) -> None:
    gen_resp = client.post(
        "/api/v1/datasets/generate",
        json={
            "name": "Synthetic Daily Baseline",
            "generator_code": "SYNTHETIC_WEEKLY_PATTERN",
            "generation_config": {"frequency": "DAILY", "period_count": 21, "seed": 77},
        },
        headers={"Idempotency-Key": "idem-gen-1"},
    )
    assert gen_resp.status_code == 201
    gen_data = gen_resp.json()["data"]
    assert gen_data["source_type"] == "SYNTHETIC"
    assert gen_data["frequency"] == "DAILY"
    assert gen_data["record_count"] == 21
    assert gen_data["reused_existing"] is False

    ver_id = gen_data["dataset_version_id"]
    ds_id = gen_data["dataset_id"]

    # Idempotent replay returns exact same response
    replay = client.post(
        "/api/v1/datasets/generate",
        json={
            "name": "Synthetic Daily Baseline",
            "generator_code": "SYNTHETIC_WEEKLY_PATTERN",
            "generation_config": {"frequency": "DAILY", "period_count": 21, "seed": 77},
        },
        headers={"Idempotency-Key": "idem-gen-1"},
    )
    assert replay.status_code == 201
    assert replay.json()["data"]["dataset_version_id"] == ver_id

    # Idempotency conflict returns 409
    conflict = client.post(
        "/api/v1/datasets/generate",
        json={
            "name": "Different Payload",
            "generator_code": "SYNTHETIC_WEEKLY_PATTERN",
            "generation_config": {"frequency": "DAILY", "period_count": 25, "seed": 77},
        },
        headers={"Idempotency-Key": "idem-gen-1"},
    )
    assert conflict.status_code == 409
    assert conflict.json()["error"]["code"] == "IDEMPOTENCY_CONFLICT"

    # List & Detail & Records & Summary & Validation & Suitability
    list_resp = client.get("/api/v1/datasets")
    assert list_resp.status_code == 200
    assert list_resp.json()["data"]["pagination"]["total_items"] == 1

    detail_resp = client.get(f"/api/v1/datasets/{ds_id}")
    assert detail_resp.status_code == 200
    assert len(detail_resp.json()["data"]["versions"]) == 1

    rec_resp = client.get(f"/api/v1/dataset-versions/{ver_id}/records?page=1&page_size=10")
    assert rec_resp.status_code == 200
    assert len(rec_resp.json()["data"]["items"]) == 10
    assert rec_resp.json()["data"]["pagination"]["total_pages"] == 3

    sum_resp = client.get(f"/api/v1/dataset-versions/{ver_id}/summary")
    assert sum_resp.status_code == 200
    assert sum_resp.json()["data"]["record_count"] == 21

    val_resp = client.get(f"/api/v1/dataset-versions/{ver_id}/validation")
    assert val_resp.status_code == 200
    assert val_resp.json()["data"]["validation_status"] == "PASSED"

    suit_resp = client.get(f"/api/v1/dataset-versions/{ver_id}/suitability?method_code=AUTO")
    assert suit_resp.status_code == 200
    assert suit_resp.json()["data"]["suitable"] is True

    ws_resp = client.get(f"/api/v1/workspace/summary?dataset_version_id={ver_id}")
    assert ws_resp.status_code == 200
    assert ws_resp.json()["data"]["dataset_count"] == 1
    assert ws_resp.json()["data"]["selected_dataset"]["dataset_version_id"] == ver_id
    assert ws_resp.json()["data"]["historical_series"]["series_mode"] == "EXACT"
    assert ws_resp.json()["data"]["historical_series"]["total_records"] == 21

    series_exact = client.get(f"/api/v1/dataset-versions/{ver_id}/series?max_points=50")
    assert series_exact.status_code == 200
    assert series_exact.json()["data"]["series_mode"] == "EXACT"
    assert series_exact.json()["data"]["returned_points"] == 21

    series_bucketed = client.get(f"/api/v1/dataset-versions/{ver_id}/series?max_points=10")
    assert series_bucketed.status_code == 200
    assert series_bucketed.json()["data"]["series_mode"] == "BUCKET_MEAN"
    assert series_bucketed.json()["data"]["bucket_size"] == 3
    assert series_bucketed.json()["data"]["returned_points"] == 7


def test_csv_import_and_duplicate_content_reuse(client: TestClient) -> None:
    rows = ["period_index,period_start,demand_count,completed_count"]
    for i in range(15):
        rows.append(f"{i},2026-02-{i + 1:02d}T00:00:00Z,{100 + i},{95 + i}")
    csv_bytes = "\n".join(rows).encode("utf-8")

    r1 = client.post(
        "/api/v1/datasets/import",
        files={"file": ("sample.csv", csv_bytes, "text/csv")},
        data={
            "name": "Aggregate Feb",
            "source_type": "APPROVED_AGGREGATE",
            "schema_version": "aggregate-service-v1",
            "frequency": "DAILY",
        },
    )
    assert r1.status_code == 201
    d1 = r1.json()["data"]
    assert d1["reused_existing"] is False

    # Re-importing identical canonical content reuses existing version with 200
    r2 = client.post(
        "/api/v1/datasets/import",
        files={"file": ("sample_copy.csv", csv_bytes, "text/csv")},
        data={
            "name": "Aggregate Feb Copy",
            "source_type": "APPROVED_AGGREGATE",
            "schema_version": "aggregate-service-v1",
            "frequency": "DAILY",
        },
    )
    assert r2.status_code == 200
    d2 = r2.json()["data"]
    assert d2["reused_existing"] is True
    assert d2["dataset_version_id"] == d1["dataset_version_id"]


def test_csv_import_invalid_returns_422(client: TestClient) -> None:
    bad_csv = b"period_index,period_start,demand_count\n0,not-a-date,-5\n"
    resp = client.post(
        "/api/v1/datasets/import",
        files={"file": ("bad.csv", bad_csv, "text/csv")},
        data={
            "name": "Bad Dataset",
            "source_type": "SYNTHETIC",
            "schema_version": "aggregate-service-v1",
            "frequency": "DAILY",
        },
    )
    assert resp.status_code == 422
    assert resp.json()["error"]["code"] == "DATASET_INVALID"
