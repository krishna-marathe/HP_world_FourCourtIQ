"""Database integration tests (SQLite foreign keys and idempotency model)."""

from app.models.idempotency import IdempotencyKey
from sqlalchemy import inspect, text
from sqlalchemy.orm import Session


def test_sqlite_foreign_keys_pragma_enabled(db_session: Session) -> None:
    fk_status = db_session.execute(text("PRAGMA foreign_keys")).scalar()
    assert fk_status == 1


def test_idempotency_table_exists_and_persists(db_session: Session) -> None:
    inspector = inspect(db_session.bind)
    assert "idempotency_keys" in inspector.get_table_names()

    record = IdempotencyKey(
        id="00000000-0000-0000-0000-000000000001",
        idempotency_key="req-key-1",
        endpoint="/api/v1/datasets/import",
        request_hash="abc123",
        response_status=201,
        response_body_json='{"success":true}',
    )
    db_session.add(record)
    db_session.commit()

    fetched = db_session.get(IdempotencyKey, "00000000-0000-0000-0000-000000000001")
    assert fetched is not None
    assert fetched.idempotency_key == "req-key-1"
