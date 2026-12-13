"""Forecast, ForecastPoint, and ForecastEvaluation ORM models."""

from datetime import UTC, datetime

from sqlalchemy import (
    CheckConstraint,
    Float,
    ForeignKey,
    Integer,
    String,
    Text,
    UniqueConstraint,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base


def _utc_now_iso() -> str:
    return datetime.now(UTC).isoformat()


class Forecast(Base):
    """Persisted demand forecast run."""

    __tablename__ = "forecasts"
    __table_args__ = (
        CheckConstraint("forecast_period_count > 0", name="forecast_period_count_positive"),
        CheckConstraint(
            "status IN ('CONFIGURED', 'RUNNING', 'COMPLETED', 'FAILED')",
            name="status",
        ),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    dataset_version_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("dataset_versions.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    method_code: Mapped[str] = mapped_column(String(32), nullable=False)
    methodology_version: Mapped[str] = mapped_column(String(32), nullable=False)
    configuration_json: Mapped[str] = mapped_column(Text, nullable=False)
    forecast_period_count: Mapped[int] = mapped_column(Integer, nullable=False)
    status: Mapped[str] = mapped_column(
        String(32), nullable=False, default="CONFIGURED", index=True
    )
    created_at: Mapped[str] = mapped_column(
        String(64), nullable=False, default=_utc_now_iso, index=True
    )
    completed_at: Mapped[str | None] = mapped_column(String(64), nullable=True)
    error_code: Mapped[str | None] = mapped_column(String(64), nullable=True)
    assumptions_json: Mapped[str] = mapped_column(Text, nullable=False)
    application_version: Mapped[str] = mapped_column(String(32), nullable=False)

    points: Mapped[list["ForecastPoint"]] = relationship(
        back_populates="forecast",
        cascade="none",
        order_by="ForecastPoint.period_index.asc()",
    )
    evaluations: Mapped[list["ForecastEvaluation"]] = relationship(
        back_populates="forecast",
        cascade="none",
    )


class ForecastPoint(Base):
    """Single predicted future period."""

    __tablename__ = "forecast_points"
    __table_args__ = (
        UniqueConstraint("forecast_id", "period_index", name="uq_forecast_points_fc_period"),
        CheckConstraint("period_index >= 0", name="period_index_non_negative"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    forecast_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("forecasts.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    period_index: Mapped[int] = mapped_column(Integer, nullable=False)
    period_start: Mapped[str] = mapped_column(String(64), nullable=False)
    predicted_value: Mapped[float] = mapped_column(Float, nullable=False)
    lower_bound: Mapped[float | None] = mapped_column(Float, nullable=True)
    upper_bound: Mapped[float | None] = mapped_column(Float, nullable=True)

    forecast: Mapped[Forecast] = relationship(back_populates="points")


class ForecastEvaluation(Base):
    """Chronological rolling-origin evaluation record for a candidate/baseline method."""

    __tablename__ = "forecast_evaluations"
    __table_args__ = (
        CheckConstraint("evaluation_count > 0", name="evaluation_count_positive"),
        CheckConstraint("mae >= 0", name="mae_non_negative"),
        CheckConstraint("is_selected IN (0, 1)", name="is_selected_bool"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    forecast_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("forecasts.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    method_code: Mapped[str] = mapped_column(String(32), nullable=False)
    evaluation_start: Mapped[str] = mapped_column(String(64), nullable=False)
    evaluation_end: Mapped[str] = mapped_column(String(64), nullable=False)
    evaluation_count: Mapped[int] = mapped_column(Integer, nullable=False)
    mae: Mapped[float] = mapped_column(Float, nullable=False)
    additional_metrics_json: Mapped[str | None] = mapped_column(Text, nullable=True)
    evaluation_metadata_json: Mapped[str] = mapped_column(Text, nullable=False)
    is_selected: Mapped[int] = mapped_column(Integer, nullable=False)
    created_at: Mapped[str] = mapped_column(String(64), nullable=False, default=_utc_now_iso)

    forecast: Mapped[Forecast] = relationship(back_populates="evaluations")
