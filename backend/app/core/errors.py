"""Structured application error types and public error mapping."""

from dataclasses import dataclass, field
from typing import Any


@dataclass
class ErrorDetail:
    """Field-level or contextual error detail."""

    field: str | None
    issue: str


@dataclass
class AppError(Exception):
    """Base application exception mapped to the standard ErrorEnvelope."""

    code: str
    message: str
    status_code: int = 400
    retryable: bool = False
    details: list[ErrorDetail] = field(default_factory=list)
    extra: dict[str, Any] = field(default_factory=dict)

    def __str__(self) -> str:
        return f"{self.code}: {self.message}"
