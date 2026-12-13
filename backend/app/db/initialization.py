"""Database initialization and connectivity verification helpers."""

from sqlalchemy import text
from sqlalchemy.orm import Session


def check_database_health(db: Session) -> tuple[bool, int | None]:
    """Verify database connectivity and foreign_keys pragma state."""
    try:
        db.execute(text("SELECT 1"))
        fk_result = db.execute(text("PRAGMA foreign_keys")).scalar()
        return True, int(fk_result) if fk_result is not None else None
    except Exception:
        return False, None
