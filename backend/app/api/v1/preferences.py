"""Application Settings / Preferences API."""

import json
import uuid
from datetime import UTC, datetime
from typing import Any

from app.api.dependencies import ok
from app.db.session import get_db
from app.models.extensions import ApplicationPreference
from app.schemas.common import SuccessEnvelope
from fastapi import APIRouter, Depends, Request
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.orm import Session

router = APIRouter(tags=["Settings"])


class PreferenceUpdateRequest(BaseModel):
    """Update a local application preference."""

    value: Any


@router.get("/preferences")
def api_list_preferences(
    request: Request,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    rows = db.execute(select(ApplicationPreference)).scalars().all()
    return ok(
        request,
        {
            r.preference_key: {
                "value": json.loads(r.preference_value_json),
                "updated_at": r.updated_at,
            }
            for r in rows
        },
    )


@router.patch("/preferences/{preference_key}")
def api_upsert_preference(
    request: Request,
    preference_key: str,
    body: PreferenceUpdateRequest,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    now = datetime.now(UTC).isoformat()
    pref = db.execute(
        select(ApplicationPreference).where(ApplicationPreference.preference_key == preference_key)
    ).scalar_one_or_none()
    if pref is None:
        pref = ApplicationPreference(
            id=str(uuid.uuid4()),
            preference_key=preference_key,
            preference_value_json=json.dumps(body.value),
            updated_at=now,
        )
        db.add(pref)
    else:
        pref.preference_value_json = json.dumps(body.value)
        pref.updated_at = now
    db.commit()
    return ok(
        request,
        {
            "preference_key": pref.preference_key,
            "value": json.loads(pref.preference_value_json),
            "updated_at": pref.updated_at,
        },
    )
