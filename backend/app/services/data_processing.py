"""CSV parsing, validation, canonicalization, SHA-256 fingerprinting, and synthetic data."""

import csv
import hashlib
import io
import json
from dataclasses import dataclass
from datetime import UTC, datetime, timedelta
from typing import Any

import numpy as np
from app.core.constants import Frequency, ValidationStatus

MAX_CSV_BYTES = 10 * 1024 * 1024  # 10 MB
MAX_RECORDS = 100_000
VALIDATOR_VERSION = "1.0.0"
GENERATOR_VERSION = "1.0.0"
REQUIRED_COLUMNS = ("period_index", "period_start", "demand_count")
ALLOWED_COLUMNS = ("period_index", "period_start", "demand_count", "completed_count")
MAX_RETURNED_ISSUES = 100


@dataclass(frozen=True)
class CanonicalRecord:
    """Validated canonical aggregate observation."""

    period_index: int
    period_start: str
    demand_count: int
    completed_count: int | None


@dataclass(frozen=True)
class ValidationIssue:
    """Structured validation issue."""

    rule_id: str
    severity: str
    row_number: int | None
    field: str | None
    message: str


@dataclass(frozen=True)
class ParsedDatasetResult:
    """Result of parsing and validating an aggregate CSV file."""

    validation_status: ValidationStatus
    examined_record_count: int
    error_count: int
    warning_count: int
    issues: list[ValidationIssue]
    issues_truncated: bool
    records: list[CanonicalRecord]
    content_hash: str | None
    coverage_start: str | None
    coverage_end: str | None


def _parse_iso_utc(raw: str) -> datetime:
    text = raw.strip()
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    dt = datetime.fromisoformat(text)
    if dt.tzinfo is None:
        raise ValueError("Timestamp must include an explicit timezone offset or 'Z'.")
    return dt.astimezone(UTC)


def compute_canonical_hash(
    schema_version: str,
    frequency: str,
    records: list[CanonicalRecord],
) -> str:
    """Compute deterministic SHA-256 fingerprint over canonical dataset representation."""
    ordered = sorted(records, key=lambda r: r.period_index)
    canonical_obj = {
        "schema_version": schema_version,
        "frequency": frequency,
        "records": [
            {
                "period_index": r.period_index,
                "period_start": r.period_start,
                "demand_count": r.demand_count,
                "completed_count": r.completed_count,
            }
            for r in ordered
        ],
    }
    encoded = json.dumps(canonical_obj, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    return hashlib.sha256(encoded).hexdigest()


def parse_and_validate_csv(
    raw_bytes: bytes,
    schema_version: str,
    frequency: str,
) -> ParsedDatasetResult:
    """Parse and validate CSV bytes against aggregate-service-v1."""
    issues: list[ValidationIssue] = []

    if len(raw_bytes) == 0:
        issues.append(ValidationIssue("DV-001", "ERROR", None, None, "Uploaded CSV file is empty."))
        return _build_failed_result(0, issues)

    if len(raw_bytes) > MAX_CSV_BYTES:
        issues.append(
            ValidationIssue(
                "DV-002", "ERROR", None, None, "CSV file exceeds maximum size of 10 MB."
            )
        )
        return _build_failed_result(0, issues)

    if schema_version != "aggregate-service-v1":
        issues.append(
            ValidationIssue(
                "DV-003", "ERROR", None, "schema_version", f"Unsupported schema '{schema_version}'."
            )
        )
        return _build_failed_result(0, issues)

    if frequency not in (Frequency.DAILY.value, Frequency.WEEKLY.value):
        issues.append(
            ValidationIssue(
                "DV-004", "ERROR", None, "frequency", f"Unsupported frequency '{frequency}'."
            )
        )
        return _build_failed_result(0, issues)

    try:
        text = raw_bytes.decode("utf-8-sig")
    except UnicodeDecodeError:
        issues.append(
            ValidationIssue("DV-005", "ERROR", None, None, "CSV file must be UTF-8 encoded.")
        )
        return _build_failed_result(0, issues)

    reader = csv.reader(io.StringIO(text))
    rows = list(reader)
    if not rows:
        issues.append(ValidationIssue("DV-006", "ERROR", None, None, "CSV file has no header row."))
        return _build_failed_result(0, issues)

    headers = [h.strip() for h in rows[0]]
    if len(headers) != len(set(headers)):
        issues.append(
            ValidationIssue("DV-007", "ERROR", 1, None, "Duplicate column headers are not allowed.")
        )
        return _build_failed_result(0, issues)

    missing_cols = [c for c in REQUIRED_COLUMNS if c not in headers]
    if missing_cols:
        issues.append(
            ValidationIssue(
                "DV-008",
                "ERROR",
                1,
                None,
                f"Missing required columns: {', '.join(missing_cols)}.",
            )
        )
        return _build_failed_result(0, issues)

    unexpected_cols = [c for c in headers if c not in ALLOWED_COLUMNS]
    if unexpected_cols:
        issues.append(
            ValidationIssue(
                "DV-009",
                "ERROR",
                1,
                None,
                f"Unexpected columns prohibited by aggregate-service-v1: "
                f"{', '.join(unexpected_cols)}.",
            )
        )
        return _build_failed_result(0, issues)

    data_rows = rows[1:]
    if len(data_rows) == 0:
        issues.append(
            ValidationIssue(
                "DV-010", "ERROR", None, None, "CSV contains header only and no data rows."
            )
        )
        return _build_failed_result(0, issues)

    if len(data_rows) > MAX_RECORDS:
        issues.append(
            ValidationIssue(
                "DV-011",
                "ERROR",
                None,
                None,
                f"Record count {len(data_rows)} exceeds maximum of {MAX_RECORDS}.",
            )
        )
        return _build_failed_result(len(data_rows), issues)

    col_idx = {name: idx for idx, name in enumerate(headers)}
    records: list[CanonicalRecord] = []
    seen_indices: set[int] = set()
    seen_timestamps: set[str] = set()
    parsed_dts: list[datetime] = []
    expected_delta = timedelta(days=1) if frequency == Frequency.DAILY.value else timedelta(days=7)

    for row_num, raw_row in enumerate(data_rows, start=2):
        if len(raw_row) != len(headers):
            issues.append(
                ValidationIssue(
                    "DV-012",
                    "ERROR",
                    row_num,
                    None,
                    f"Row has {len(raw_row)} columns; expected {len(headers)}.",
                )
            )
            continue

        raw_pidx = raw_row[col_idx["period_index"]].strip()
        raw_pstart = raw_row[col_idx["period_start"]].strip()
        raw_demand = raw_row[col_idx["demand_count"]].strip()
        raw_completed = (
            raw_row[col_idx["completed_count"]].strip() if "completed_count" in col_idx else ""
        )

        # Validate period_index
        pidx: int | None = None
        try:
            pidx = int(raw_pidx)
            if pidx < 0:
                issues.append(
                    ValidationIssue("DV-013", "ERROR", row_num, "period_index", "Must be >= 0.")
                )
            elif pidx in seen_indices:
                issues.append(
                    ValidationIssue(
                        "DV-014",
                        "ERROR",
                        row_num,
                        "period_index",
                        f"Duplicate period_index {pidx}.",
                    )
                )
            else:
                seen_indices.add(pidx)
        except ValueError:
            issues.append(
                ValidationIssue(
                    "DV-013", "ERROR", row_num, "period_index", "Must be a valid integer."
                )
            )

        # Validate period_start
        pstart_iso: str | None = None
        dt_utc: datetime | None = None
        try:
            dt_utc = _parse_iso_utc(raw_pstart)
            pstart_iso = dt_utc.isoformat().replace("+00:00", "Z")
            if pstart_iso in seen_timestamps:
                issues.append(
                    ValidationIssue(
                        "DV-015",
                        "ERROR",
                        row_num,
                        "period_start",
                        f"Duplicate period_start '{pstart_iso}'.",
                    )
                )
            else:
                seen_timestamps.add(pstart_iso)
        except ValueError as exc:
            issues.append(ValidationIssue("DV-016", "ERROR", row_num, "period_start", str(exc)))

        # Validate demand_count
        demand_val: int | None = None
        try:
            demand_val = int(raw_demand)
            if demand_val < 0:
                issues.append(
                    ValidationIssue("DV-017", "ERROR", row_num, "demand_count", "Must be >= 0.")
                )
        except ValueError:
            issues.append(
                ValidationIssue(
                    "DV-017", "ERROR", row_num, "demand_count", "Must be a valid integer."
                )
            )

        # Validate optional completed_count (missing stays None, never 0)
        completed_val: int | None = None
        if raw_completed != "":
            try:
                completed_val = int(raw_completed)
                if completed_val < 0:
                    issues.append(
                        ValidationIssue(
                            "DV-018", "ERROR", row_num, "completed_count", "Must be >= 0."
                        )
                    )
            except ValueError:
                issues.append(
                    ValidationIssue(
                        "DV-018", "ERROR", row_num, "completed_count", "Must be a valid integer."
                    )
                )

        if (
            pidx is not None
            and pstart_iso is not None
            and demand_val is not None
            and dt_utc is not None
        ):
            records.append(
                CanonicalRecord(
                    period_index=pidx,
                    period_start=pstart_iso,
                    demand_count=demand_val,
                    completed_count=completed_val,
                )
            )
            parsed_dts.append(dt_utc)

    # Sequence & frequency checks if row-level parsing succeeded
    if not any(i.severity == "ERROR" for i in issues) and records:
        sorted_pairs = sorted(
            zip(records, parsed_dts, strict=True), key=lambda x: x[0].period_index
        )
        for expected_idx, (rec, dt) in enumerate(sorted_pairs):
            if rec.period_index != expected_idx:
                issues.append(
                    ValidationIssue(
                        "DV-019",
                        "ERROR",
                        None,
                        "period_index",
                        (
                            f"Expected sequential period_index {expected_idx}, "
                            f"found {rec.period_index}."
                        ),
                    )
                )
                break
            if expected_idx > 0:
                prev_dt = sorted_pairs[expected_idx - 1][1]
                if dt <= prev_dt:
                    issues.append(
                        ValidationIssue(
                            "DV-020",
                            "ERROR",
                            None,
                            "period_start",
                            "Timestamps must strictly increase with period_index.",
                        )
                    )
                    break
                if (dt - prev_dt) != expected_delta:
                    issues.append(
                        ValidationIssue(
                            "DV-021",
                            "ERROR",
                            None,
                            "period_start",
                            (
                                f"Timestamp gap at period_index {rec.period_index} "
                                f"does not match {frequency} frequency."
                            ),
                        )
                    )
                    break
        records = [pair[0] for pair in sorted_pairs]

    error_count = sum(1 for i in issues if i.severity == "ERROR")
    warning_count = sum(1 for i in issues if i.severity == "WARNING")
    if error_count == 0 and len(records) < 14:
        issues.append(
            ValidationIssue(
                "DV-028",
                "SUITABILITY_WARNING",
                None,
                None,
                f"Dataset has {len(records)} records; minimum 14 recommended for forecasting.",
            )
        )
        warning_count += 1

    if error_count > 0:
        return _build_failed_result(len(data_rows), issues)

    val_status = (
        ValidationStatus.PASSED_WITH_WARNINGS if warning_count > 0 else ValidationStatus.PASSED
    )
    content_hash = compute_canonical_hash(schema_version, frequency, records)
    truncated = len(issues) > MAX_RETURNED_ISSUES
    return ParsedDatasetResult(
        validation_status=val_status,
        examined_record_count=len(data_rows),
        error_count=0,
        warning_count=warning_count,
        issues=issues[:MAX_RETURNED_ISSUES],
        issues_truncated=truncated,
        records=records,
        content_hash=content_hash,
        coverage_start=records[0].period_start,
        coverage_end=records[-1].period_start,
    )


def _build_failed_result(examined: int, issues: list[ValidationIssue]) -> ParsedDatasetResult:
    error_count = sum(1 for i in issues if i.severity == "ERROR")
    warning_count = sum(1 for i in issues if i.severity != "ERROR")
    return ParsedDatasetResult(
        validation_status=ValidationStatus.FAILED,
        examined_record_count=examined,
        error_count=error_count,
        warning_count=warning_count,
        issues=issues[:MAX_RETURNED_ISSUES],
        issues_truncated=len(issues) > MAX_RETURNED_ISSUES,
        records=[],
        content_hash=None,
        coverage_start=None,
        coverage_end=None,
    )


def generate_synthetic_records(
    generator_code: str,
    config: dict[str, Any],
) -> tuple[str, list[CanonicalRecord], str]:
    """Generate deterministic controlled synthetic aggregate sequences."""
    frequency = str(config.get("frequency", Frequency.DAILY.value))
    if frequency not in (Frequency.DAILY.value, Frequency.WEEKLY.value):
        raise ValueError(f"Unsupported frequency '{frequency}'.")

    period_count = int(config.get("period_count", 30))
    if period_count < 1 or period_count > MAX_RECORDS:
        raise ValueError(f"period_count must be between 1 and {MAX_RECORDS}.")

    seed = int(config.get("seed", 42))
    base_demand = int(config.get("base_demand", 120))
    if base_demand < 1:
        raise ValueError("base_demand must be >= 1.")

    start_raw = str(config.get("start_date", "2026-01-01T00:00:00Z"))
    start_dt = _parse_iso_utc(start_raw)
    delta = timedelta(days=1) if frequency == Frequency.DAILY.value else timedelta(days=7)

    rng = np.random.Generator(np.random.PCG64(seed))
    records: list[CanonicalRecord] = []

    for idx in range(period_count):
        dt = start_dt + idx * delta
        if generator_code == "SYNTHETIC_WEEKLY_PATTERN":
            seasonal = 18.0 * np.sin(2.0 * np.pi * idx / 7.0)
        elif generator_code == "SYNTHETIC_DAILY_CYCLE":
            seasonal = 12.0 * np.cos(2.0 * np.pi * idx / 14.0)
        else:
            raise ValueError(f"Unsupported generator_code '{generator_code}'.")

        noise = float(rng.normal(0.0, 6.0))
        demand = max(0, int(round(base_demand + seasonal + noise)))
        completed = max(0, int(round(demand * 0.94)))
        records.append(
            CanonicalRecord(
                period_index=idx,
                period_start=dt.isoformat().replace("+00:00", "Z"),
                demand_count=demand,
                completed_count=completed,
            )
        )

    return frequency, records, str(seed)
