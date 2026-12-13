"""Experiment, Scenario, ExperimentRun, ScenarioResult, and MetricResult ORM models."""

from datetime import UTC, datetime

from sqlalchemy import (
    CheckConstraint,
    Float,
    ForeignKey,
    Index,
    Integer,
    String,
    Text,
    UniqueConstraint,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base


def _utc_now_iso() -> str:
    return datetime.now(UTC).isoformat()


class Experiment(Base):
    """Fictional computational experiment configuration."""

    __tablename__ = "experiments"
    __table_args__ = (
        CheckConstraint("source_type IN ('SYNTHETIC', 'APPROVED_AGGREGATE')", name="source_type"),
        CheckConstraint(
            "status IN ('CONFIGURED', 'RUNNING', 'COMPLETED', 'FAILED')",
            name="status",
        ),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    dataset_version_id: Mapped[str | None] = mapped_column(
        String(36),
        ForeignKey("dataset_versions.id", ondelete="RESTRICT"),
        nullable=True,
        index=True,
    )
    forecast_id: Mapped[str | None] = mapped_column(String(36), nullable=True)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    source_type: Mapped[str] = mapped_column(String(32), nullable=False)
    methodology_version: Mapped[str] = mapped_column(String(32), nullable=False)
    configuration_json: Mapped[str] = mapped_column(Text, nullable=False)
    assumptions_json: Mapped[str] = mapped_column(Text, nullable=False)
    configuration_hash: Mapped[str] = mapped_column(String(64), nullable=False)
    status: Mapped[str] = mapped_column(
        String(32), nullable=False, default="CONFIGURED", index=True
    )
    created_at: Mapped[str] = mapped_column(
        String(64), nullable=False, default=_utc_now_iso, index=True
    )
    updated_at: Mapped[str] = mapped_column(String(64), nullable=False, default=_utc_now_iso)
    application_version: Mapped[str] = mapped_column(String(32), nullable=False)

    scenarios: Mapped[list["Scenario"]] = relationship(
        back_populates="experiment",
        cascade="none",
        order_by="Scenario.display_order.asc()",
    )
    runs: Mapped[list["ExperimentRun"]] = relationship(
        back_populates="experiment",
        cascade="none",
        order_by="ExperimentRun.attempt_number.desc()",
    )


class Scenario(Base):
    """Baseline or alternative scenario within an experiment."""

    __tablename__ = "scenarios"
    __table_args__ = (
        UniqueConstraint("experiment_id", "name", name="uq_scenarios_exp_name"),
        CheckConstraint("scenario_role IN ('BASELINE', 'ALTERNATIVE')", name="scenario_role"),
        CheckConstraint("display_order >= 0", name="display_order_non_negative"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    experiment_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("experiments.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    scenario_role: Mapped[str] = mapped_column(String(16), nullable=False)
    configuration_json: Mapped[str] = mapped_column(Text, nullable=False)
    configuration_hash: Mapped[str] = mapped_column(String(64), nullable=False)
    display_order: Mapped[int] = mapped_column(Integer, nullable=False)
    created_at: Mapped[str] = mapped_column(String(64), nullable=False, default=_utc_now_iso)

    experiment: Mapped[Experiment] = relationship(back_populates="scenarios")


class ExperimentRun(Base):
    """Execution attempt for an experiment."""

    __tablename__ = "experiment_runs"
    __table_args__ = (
        UniqueConstraint("experiment_id", "attempt_number", name="uq_experiment_runs_exp_attempt"),
        CheckConstraint(
            "execution_status IN ('CONFIGURED', 'RUNNING', 'COMPLETED', 'FAILED')",
            name="execution_status",
        ),
        CheckConstraint("attempt_number > 0", name="attempt_number_positive"),
        CheckConstraint("requested_evaluation_count > 0", name="requested_eval_positive"),
        CheckConstraint(
            "completed_evaluation_count >= 0 "
            "AND completed_evaluation_count <= requested_evaluation_count",
            name="completed_eval_bounds",
        ),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    experiment_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("experiments.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    attempt_number: Mapped[int] = mapped_column(Integer, nullable=False)
    execution_status: Mapped[str] = mapped_column(String(32), nullable=False)
    methodology_version: Mapped[str] = mapped_column(String(32), nullable=False)
    reproducibility_json: Mapped[str] = mapped_column(Text, nullable=False)
    requested_evaluation_count: Mapped[int] = mapped_column(Integer, nullable=False)
    completed_evaluation_count: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    execution_duration_ms: Mapped[int | None] = mapped_column(Integer, nullable=True)
    started_at: Mapped[str | None] = mapped_column(String(64), nullable=True)
    completed_at: Mapped[str | None] = mapped_column(String(64), nullable=True)
    error_code: Mapped[str | None] = mapped_column(String(64), nullable=True)
    error_message: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[str] = mapped_column(String(64), nullable=False, default=_utc_now_iso)

    experiment: Mapped[Experiment] = relationship(back_populates="runs")
    scenario_results: Mapped[list["ScenarioResult"]] = relationship(
        back_populates="experiment_run",
        cascade="none",
    )


class ScenarioResult(Base):
    """Per-scenario aggregated simulation result for an execution run."""

    __tablename__ = "scenario_results"
    __table_args__ = (
        UniqueConstraint("experiment_run_id", "scenario_id", name="uq_scenario_results_run_scen"),
        CheckConstraint("result_status IN ('COMPLETE', 'INCOMPLETE')", name="result_status"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    experiment_run_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("experiment_runs.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    scenario_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("scenarios.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    result_status: Mapped[str] = mapped_column(String(16), nullable=False)
    methodology_version: Mapped[str] = mapped_column(String(32), nullable=False)
    completed_evaluation_count: Mapped[int] = mapped_column(Integer, nullable=False)
    result_metadata_json: Mapped[str] = mapped_column(Text, nullable=False)
    uncertainty_metadata_json: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[str] = mapped_column(String(64), nullable=False, default=_utc_now_iso)

    experiment_run: Mapped[ExperimentRun] = relationship(back_populates="scenario_results")
    scenario: Mapped[Scenario] = relationship()
    metric_results: Mapped[list["MetricResult"]] = relationship(
        back_populates="scenario_result",
        cascade="none",
    )


class MetricResult(Base):
    """Individual calculated analytical metric for a scenario result."""

    __tablename__ = "metric_results"
    __table_args__ = (
        UniqueConstraint("scenario_result_id", "metric_code", name="uq_metric_results_scen_metric"),
        Index("ix_metric_results_code", "metric_code"),
        CheckConstraint(
            "availability_status IN ('AVAILABLE', 'UNAVAILABLE', 'UNDEFINED', 'NOT_APPLICABLE')",
            name="availability_status",
        ),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    scenario_result_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("scenario_results.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    metric_code: Mapped[str] = mapped_column(String(64), nullable=False)
    metric_definition_version: Mapped[str] = mapped_column(String(32), nullable=False)
    value: Mapped[float | None] = mapped_column(Float, nullable=True)
    unit: Mapped[str] = mapped_column(String(32), nullable=False)
    availability_status: Mapped[str] = mapped_column(String(24), nullable=False)
    lower_bound: Mapped[float | None] = mapped_column(Float, nullable=True)
    upper_bound: Mapped[float | None] = mapped_column(Float, nullable=True)
    uncertainty_method: Mapped[str | None] = mapped_column(String(64), nullable=True)
    metadata_json: Mapped[str | None] = mapped_column(Text, nullable=True)

    scenario_result: Mapped[ScenarioResult] = relationship(back_populates="metric_results")
