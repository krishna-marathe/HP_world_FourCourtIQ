"""Persistent idempotency service (ADR-002)."""

import hashlib
import json
import uuid
from typing import Any

from app.core.errors import AppError
from app.models.idempotency import IdempotencyKey
from sqlalchemy import select
from sqlalchemy.orm import Session


def hash_request_payload(payload: Any) -> str:
    """Return deterministic SHA-256 hash of a canonical JSON payload."""
    canonical = json.dumps(payload, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
    return hashlib.sha256(canonical.encode("utf-8")).hexdigest()


def check_idempotency(
    db: Session,
    idempotency_key: str | None,
    endpoint: str,
    request_hash: str,
) -> tuple[int, dict[str, Any]] | None:
    """Return stored (status_code, response_dict) if key matches, or raise 409 on conflict."""
    if not idempotency_key:
        return None

    existing = db.execute(
        select(IdempotencyKey).where(
            IdempotencyKey.idempotency_key == idempotency_key,
            IdempotencyKey.endpoint == endpoint,
        )
    ).scalar_one_or_none()

    if existing is None:
        return None

    if existing.request_hash != request_hash:
        raise AppError(
            code="IDEMPOTENCY_CONFLICT",
            message="Idempotency-Key was reused with a different request payload.",
            status_code=409,
            retryable=False,
        )

    return existing.response_status, json.loads(existing.response_body_json)


def store_idempotency(
    db: Session,
    idempotency_key: str | None,
    endpoint: str,
    request_hash: str,
    response_status: int,
    response_body: dict[str, Any],
) -> None:
    """Persist idempotency record for future replay."""
    if not idempotency_key:
        return

    record = IdempotencyKey(
        id=str(uuid.uuid4()),
        idempotency_key=idempotency_key,
        endpoint=endpoint,
        request_hash=request_hash,
        response_status=response_status,
        response_body_json=json.dumps(response_body, separators=(",", ":"), ensure_ascii=False),
    )
    db.add(record)
    db.flush()
