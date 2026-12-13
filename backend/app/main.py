"""FastAPI application factory and global middleware/error handlers."""

import uuid
from collections.abc import Awaitable, Callable

from fastapi import FastAPI, Request, Response, status
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.api.dependencies import build_meta
from app.api.v1.router import api_v1_router
from app.core.config import get_settings
from app.core.errors import AppError
from app.core.logging import configure_logging
from app.schemas.common import ErrorBody, ErrorDetailSchema, ErrorEnvelope


def create_app() -> FastAPI:
    """Construct and configure the FastAPI application."""
    settings = get_settings()
    configure_logging(settings.log_level)

    app = FastAPI(
        title=settings.app_name,
        version=settings.app_version,
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.middleware("http")
    async def attach_request_id(
        request: Request,
        call_next: Callable[[Request], Awaitable[Response]],
    ) -> Response:
        request_id = request.headers.get("X-Request-Id") or str(uuid.uuid4())
        request.state.request_id = request_id
        response = await call_next(request)
        response.headers["X-Request-Id"] = request_id
        return response

    @app.exception_handler(AppError)
    async def handle_app_error(request: Request, exc: AppError) -> JSONResponse:
        envelope = ErrorEnvelope(
            success=False,
            error=ErrorBody(
                code=exc.code,
                message=exc.message,
                details=[ErrorDetailSchema(field=d.field, issue=d.issue) for d in exc.details],
                retryable=exc.retryable,
            ),
            meta=build_meta(request),
        )
        return JSONResponse(status_code=exc.status_code, content=envelope.model_dump())

    @app.exception_handler(RequestValidationError)
    async def handle_validation_error(
        request: Request,
        exc: RequestValidationError,
    ) -> JSONResponse:
        details = [
            ErrorDetailSchema(
                field=".".join(str(loc) for loc in err.get("loc", ())),
                issue=str(err.get("msg", "Invalid value")),
            )
            for err in exc.errors()
        ]
        envelope = ErrorEnvelope(
            success=False,
            error=ErrorBody(
                code="VALIDATION_ERROR",
                message="Request validation failed.",
                details=details,
                retryable=False,
            ),
            meta=build_meta(request),
        )
        return JSONResponse(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            content=envelope.model_dump(),
        )

    @app.exception_handler(StarletteHTTPException)
    async def handle_http_exception(request: Request, exc: StarletteHTTPException) -> JSONResponse:
        code = "RECORD_NOT_FOUND" if exc.status_code == 404 else "INVALID_REQUEST"
        envelope = ErrorEnvelope(
            success=False,
            error=ErrorBody(
                code=code,
                message=str(exc.detail),
                details=[],
                retryable=False,
            ),
            meta=build_meta(request),
        )
        return JSONResponse(status_code=exc.status_code, content=envelope.model_dump())

    @app.exception_handler(Exception)
    async def handle_unexpected_error(request: Request, _exc: Exception) -> JSONResponse:
        envelope = ErrorEnvelope(
            success=False,
            error=ErrorBody(
                code="INTERNAL_ERROR",
                message="An unexpected internal error occurred.",
                details=[],
                retryable=False,
            ),
            meta=build_meta(request),
        )
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content=envelope.model_dump(),
        )

    app.include_router(api_v1_router)
    return app


app = create_app()
