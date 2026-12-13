"""Recommendation and RecommendationEvidence ORM models."""

from datetime import UTC, datetime

from sqlalchemy import CheckConstraint, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base


def _utc_now_iso() -> str:
    return datetime.now(UTC).isoformat()


class Recommendation(Base):
    """Advisory decision evaluation record."""

    __tablename__ = "recommendations"
    __table_args__ = (
        CheckConstraint(
            "decision_outcome IN ('ALTERNATIVE_PREFERRED', 'BASELINE_PREFERRED', "
            "'INCONCLUSIVE', 'NO_FEASIBLE_SCENARIO')",
            name="decision_outcome",
        ),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    experiment_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("experiments.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    experiment_run_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("experiment_runs.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    selected_scenario_id: Mapped[str | None] = mapped_column(
        String(36),
        ForeignKey("scenarios.id", ondelete="RESTRICT"),
        nullable=True,
    )
    decision_outcome: Mapped[str] = mapped_column(String(32), nullable=False, index=True)
    objective_code: Mapped[str] = mapped_column(String(64), nullable=False)
    constraints_json: Mapped[str] = mapped_column(Text, nullable=False)
    methodology_version: Mapped[str] = mapped_column(String(32), nullable=False)
    explanation_json: Mapped[str] = mapped_column(Text, nullable=False)
    limitations_json: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[str] = mapped_column(
        String(64), nullable=False, default=_utc_now_iso, index=True
    )
    application_version: Mapped[str] = mapped_column(String(32), nullable=False)

    evidence_items: Mapped[list["RecommendationEvidence"]] = relationship(
        back_populates="recommendation",
        cascade="none",
        order_by="RecommendationEvidence.display_order.asc()",
    )


class RecommendationEvidence(Base):
    """Structured evidence item supporting a recommendation."""

    __tablename__ = "recommendation_evidence"
    __table_args__ = (
        CheckConstraint(
            "evidence_type IN ('OBJECTIVE', 'METRIC_COMPARISON', 'CONSTRAINT_EVALUATION', "
            "'UNCERTAINTY', 'ELIGIBILITY', 'ASSUMPTION', 'LIMITATION')",
            name="evidence_type",
        ),
        CheckConstraint("display_order >= 0", name="display_order_non_negative"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    recommendation_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("recommendations.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    scenario_id: Mapped[str | None] = mapped_column(
        String(36),
        ForeignKey("scenarios.id", ondelete="RESTRICT"),
        nullable=True,
    )
    metric_result_id: Mapped[str | None] = mapped_column(
        String(36),
        ForeignKey("metric_results.id", ondelete="RESTRICT"),
        nullable=True,
    )
    evidence_type: Mapped[str] = mapped_column(String(32), nullable=False)
    evidence_json: Mapped[str] = mapped_column(Text, nullable=False)
    display_order: Mapped[int] = mapped_column(Integer, nullable=False)
    created_at: Mapped[str] = mapped_column(String(64), nullable=False, default=_utc_now_iso)

    recommendation: Mapped[Recommendation] = relationship(back_populates="evidence_items")
