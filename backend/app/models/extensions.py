"""Phase 07 ORM models: FinancialCalculation, BenchmarkEntity, BenchmarkSummary, Preferences."""

from datetime import UTC, datetime

from sqlalchemy import CheckConstraint, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base


def _utc_now_iso() -> str:
    return datetime.now(UTC).isoformat()


class FinancialCalculation(Base):
    """RevenueGuard illustrative financial calculation persisted in minor currency units."""

    __tablename__ = "financial_calculations"
    __table_args__ = (
        CheckConstraint(
            "calculation_type IN ('ILLUSTRATIVE_REVENUE_DIFFERENCE', "
            "'ILLUSTRATIVE_CONTRIBUTION_DIFFERENCE')",
            name="calculation_type",
        ),
        CheckConstraint(
            "source_classification IN ('SYNTHETIC', 'APPROVED_AGGREGATE')",
            name="source_classification",
        ),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    experiment_run_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("experiment_runs.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    baseline_scenario_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("scenarios.id", ondelete="RESTRICT"),
        nullable=False,
    )
    comparison_scenario_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("scenarios.id", ondelete="RESTRICT"),
        nullable=False,
    )
    calculation_type: Mapped[str] = mapped_column(String(64), nullable=False)
    currency_code: Mapped[str] = mapped_column(String(8), nullable=False)
    assumptions_json: Mapped[str] = mapped_column(Text, nullable=False)
    result_amount_minor: Mapped[int] = mapped_column(Integer, nullable=False)
    methodology_version: Mapped[str] = mapped_column(String(32), nullable=False)
    source_classification: Mapped[str] = mapped_column(String(32), nullable=False)
    explanation_json: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[str] = mapped_column(
        String(64), nullable=False, default=_utc_now_iso, index=True
    )


class BenchmarkEntity(Base):
    """Anonymous aggregate benchmark entity for NetworkFlow Lite."""

    __tablename__ = "benchmark_entities"
    __table_args__ = (
        CheckConstraint(
            "source_type IN ('SYNTHETIC', 'APPROVED_AGGREGATE')",
            name="source_type",
        ),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    anonymous_code: Mapped[str] = mapped_column(String(64), nullable=False, unique=True)
    display_name: Mapped[str] = mapped_column(String(200), nullable=False)
    source_type: Mapped[str] = mapped_column(String(32), nullable=False)
    metadata_json: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[str] = mapped_column(String(64), nullable=False, default=_utc_now_iso)

    summaries: Mapped[list["BenchmarkSummary"]] = relationship(
        back_populates="entity",
        cascade="none",
    )


class BenchmarkSummary(Base):
    """Anonymous aggregate performance summary for a benchmark entity."""

    __tablename__ = "benchmark_summaries"
    __table_args__ = (
        CheckConstraint(
            "source_type IN ('SYNTHETIC', 'APPROVED_AGGREGATE')",
            name="source_type",
        ),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    benchmark_entity_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("benchmark_entities.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    source_type: Mapped[str] = mapped_column(String(32), nullable=False)
    coverage_start: Mapped[str] = mapped_column(String(64), nullable=False)
    coverage_end: Mapped[str] = mapped_column(String(64), nullable=False)
    methodology_version: Mapped[str] = mapped_column(String(32), nullable=False)
    metrics_json: Mapped[str] = mapped_column(Text, nullable=False)
    provenance_json: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[str] = mapped_column(String(64), nullable=False, default=_utc_now_iso)

    entity: Mapped[BenchmarkEntity] = relationship(back_populates="summaries")


class ApplicationPreference(Base):
    """Local application preference key-value store."""

    __tablename__ = "application_preferences"

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    preference_key: Mapped[str] = mapped_column(String(128), nullable=False, unique=True)
    preference_value_json: Mapped[str] = mapped_column(Text, nullable=False)
    updated_at: Mapped[str] = mapped_column(String(64), nullable=False, default=_utc_now_iso)
