"""Platform API contract tests (Phase 01)."""

from fastapi.testclient import TestClient


def test_health_endpoint_returns_healthy(client: TestClient) -> None:
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    assert body["data"]["status"] == "HEALTHY"
    assert body["data"]["database"] == "AVAILABLE"
    assert body["data"]["foreign_keys_enabled"] is True
    assert body["meta"]["api_version"] == "v1"
    assert "X-Request-Id" in response.headers


def test_application_info_endpoint(client: TestClient) -> None:
    response = client.get("/api/v1/application/info")
    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    assert body["data"]["application_name"] == "HP ForecourtIQ"
    assert "aggregate-service-v1" in body["data"]["supported_schema_versions"]


def test_workspace_summary_zero_state(client: TestClient) -> None:
    response = client.get("/api/v1/workspace/summary")
    assert response.status_code == 200
    body = response.json()
    assert body["success"] is True
    assert body["data"]["dataset_count"] == 0
    assert body["data"]["selected_dataset"] is None


def test_not_found_returns_standard_error_envelope(client: TestClient) -> None:
    response = client.get("/api/v1/nonexistent-endpoint")
    assert response.status_code == 404
    body = response.json()
    assert body["success"] is False
    assert body["error"]["code"] == "RECORD_NOT_FOUND"
    assert body["meta"]["api_version"] == "v1"
