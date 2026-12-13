"""Unit and performance tests for Phase 02 data processing and descriptive analytics."""

import time
from datetime import UTC, datetime, timedelta

import pytest
from app.analytics.descriptive.summary import (
    compute_descriptive_summary,
    evaluate_forecast_suitability,
)
from app.core.constants import ValidationStatus
from app.services.data_processing import (
    compute_canonical_hash,
    generate_synthetic_records,
    parse_and_validate_csv,
)


def test_parse_valid_csv_preserves_missing_completed_as_none() -> None:
    csv_text = (
        b"period_index,period_start,demand_count,completed_count\n"
        b"0,2026-01-01T00:00:00Z,100,95\n"
        b"1,2026-01-02T00:00:00Z,110,\n"
        b"2,2026-01-03T00:00:00Z,90,88\n"
    )
    res = parse_and_validate_csv(csv_text, "aggregate-service-v1", "DAILY")
    assert res.validation_status == ValidationStatus.PASSED_WITH_WARNINGS
    assert len(res.records) == 3
    assert res.records[1].completed_count is None
    assert res.content_hash is not None


def test_parse_rejects_unexpected_columns_and_gaps() -> None:
    bad_col = b"period_index,period_start,demand_count,extra\n0,2026-01-01T00:00:00Z,10,1\n"
    res1 = parse_and_validate_csv(bad_col, "aggregate-service-v1", "DAILY")
    assert res1.validation_status == ValidationStatus.FAILED
    assert res1.issues[0].rule_id == "DV-009"

    gap_csv = (
        b"period_index,period_start,demand_count\n"
        b"0,2026-01-01T00:00:00Z,10\n"
        b"1,2026-01-03T00:00:00Z,12\n"
    )
    res2 = parse_and_validate_csv(gap_csv, "aggregate-service-v1", "DAILY")
    assert res2.validation_status == ValidationStatus.FAILED
    assert any(i.rule_id == "DV-021" for i in res2.issues)


def test_synthetic_generator_is_deterministic() -> None:
    f1, r1, s1 = generate_synthetic_records(
        "SYNTHETIC_WEEKLY_PATTERN", {"frequency": "DAILY", "period_count": 20, "seed": 123}
    )
    f2, r2, s2 = generate_synthetic_records(
        "SYNTHETIC_WEEKLY_PATTERN", {"frequency": "DAILY", "period_count": 20, "seed": 123}
    )
    assert f1 == f2 == "DAILY"
    assert s1 == s2 == "123"
    assert r1 == r2
    assert compute_canonical_hash("aggregate-service-v1", f1, r1) == compute_canonical_hash(
        "aggregate-service-v1", f2, r2
    )


def test_descriptive_summary_and_suitability() -> None:
    summary = compute_descriptive_summary([10, 20, 30, 40], [10, None, 25, 35])
    assert summary.record_count == 4
    assert summary.total_demand == 100
    assert summary.mean_demand == pytest.approx(25.0, abs=1e-8)
    assert summary.median_demand == pytest.approx(25.0, abs=1e-8)
    assert summary.min_demand == 10
    assert summary.max_demand == 40
    assert summary.missing_completed_count == 1
    assert summary.total_completed == 70

    ok_14, _ = evaluate_forecast_suitability(14, "DAILY", "AUTO")
    assert ok_14 is True
    bad_10, reasons = evaluate_forecast_suitability(10, "DAILY", "AUTO")
    assert bad_10 is False
    assert any(r["code"] == "INSUFFICIENT_HISTORY" for r in reasons)


def test_reference_10000_record_parse_within_5_seconds() -> None:
    start = datetime(2020, 1, 1, tzinfo=UTC)
    lines = ["period_index,period_start,demand_count,completed_count"]
    for i in range(10_000):
        ts = (start + timedelta(days=i)).isoformat().replace("+00:00", "Z")
        lines.append(f"{i},{ts},{100 + (i % 25)},{95 + (i % 20)}")
    payload = "\n".join(lines).encode("utf-8")

    t0 = time.perf_counter()
    res = parse_and_validate_csv(payload, "aggregate-service-v1", "DAILY")
    elapsed = time.perf_counter() - t0

    assert res.validation_status == ValidationStatus.PASSED
    assert len(res.records) == 10_000
    assert elapsed <= 5.0
