"""API dependencies and response envelope builders."""

from app.schemas.common import ResponseMeta, SuccessEnvelope
from fastapi import Request


def build_meta(request: Request) -> ResponseMeta:
    """Build standard ResponseMeta using request_id from middleware."""
    request_id = getattr(request.state, "request_id", "unknown")
    return ResponseMeta(request_id=request_id)


def ok(request: Request, data: object) -> SuccessEnvelope[object]:
    """Wrap response data in SuccessEnvelope."""
    return SuccessEnvelope(success=True, data=data, meta=build_meta(request))
