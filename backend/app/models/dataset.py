"""Dataset, DatasetVersion, AggregateRecord, and ValidationReport ORM models."""

from datetime import UTC, datetime

from sqlalchemy import (
    CheckConstraint,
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


class Dataset(Base):
    """Logical dataset entity."""

    __tablename__ = "datasets"
    __table_args__ = (
        CheckConstraint("source_type IN ('SYNTHETIC', 'APPROVED_AGGREGATE')", name="source_type"),
        CheckConstraint("status IN ('ACTIVE', 'ARCHIVED')", name="status"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    source_type: Mapped[str] = mapped_column(String(32), nullable=False, index=True)
    status: Mapped[str] = mapped_column(String(32), nullable=False, default="ACTIVE", index=True)
    created_at: Mapped[str] = mapped_column(
        String(64), nullable=False, default=_utc_now_iso, index=True
    )
    updated_at: Mapped[str] = mapped_column(String(64), nullable=False, default=_utc_now_iso)
    archived_at: Mapped[str | None] = mapped_column(String(64), nullable=True)

    versions: Mapped[list["DatasetVersion"]] = relationship(
        back_populates="dataset",
        cascade="none",
        order_by="DatasetVersion.version_number.desc()",
    )


class DatasetVersion(Base):
    """Immutable version of an accepted dataset."""

    __tablename__ = "dataset_versions"
    __table_args__ = (
        UniqueConstraint("dataset_id", "version_number", name="uq_dataset_versions_ds_ver"),
        CheckConstraint("version_number > 0", name="version_number_positive"),
        CheckConstraint("record_count > 0", name="record_count_positive"),
        CheckConstraint("frequency IN ('DAILY', 'WEEKLY')", name="frequency"),
        CheckConstraint("source_type IN ('SYNTHETIC', 'APPROVED_AGGREGATE')", name="source_type"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    dataset_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("datasets.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    version_number: Mapped[int] = mapped_column(Integer, nullable=False)
    schema_version: Mapped[str] = mapped_column(String(64), nullable=False)
    frequency: Mapped[str] = mapped_column(String(16), nullable=False)
    content_hash: Mapped[str] = mapped_column(String(64), nullable=False, index=True)
    record_count: Mapped[int] = mapped_column(Integer, nullable=False)
    coverage_start: Mapped[str] = mapped_column(String(64), nullable=False)
    coverage_end: Mapped[str] = mapped_column(String(64), nullable=False)
    source_type: Mapped[str] = mapped_column(String(32), nullable=False)
    metadata_json: Mapped[str] = mapped_column(Text, nullable=False)
    generator_version: Mapped[str | None] = mapped_column(String(64), nullable=True)
    generation_seed: Mapped[str | None] = mapped_column(String(64), nullable=True)
    created_at: Mapped[str] = mapped_column(String(64), nullable=False, default=_utc_now_iso)

    dataset: Mapped[Dataset] = relationship(back_populates="versions")
    records: Mapped[list["AggregateRecord"]] = relationship(
        back_populates="dataset_version",
        cascade="none",
        order_by="AggregateRecord.period_index.asc()",
    )
    validation_reports: Mapped[list["ValidationReport"]] = relationship(
        back_populates="dataset_version",
        cascade="none",
    )


class AggregateRecord(Base):
    """Canonical aggregate observation record."""

    __tablename__ = "aggregate_records"
    __table_args__ = (
        UniqueConstraint(
            "dataset_version_id",
            "period_index",
            name="uq_aggregate_records_ver_period",
        ),
        Index("ix_aggregate_records_ver_start", "dataset_version_id", "period_start"),
        CheckConstraint("period_index >= 0", name="period_index_non_negative"),
        CheckConstraint("demand_count >= 0", name="demand_count_non_negative"),
        CheckConstraint(
            "completed_count IS NULL OR completed_count >= 0",
            name="completed_count_non_negative",
        ),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    dataset_version_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("dataset_versions.id", ondelete="RESTRICT"),
        nullable=False,
        index=True,
    )
    period_index: Mapped[int] = mapped_column(Integer, nullable=False)
    period_start: Mapped[str] = mapped_column(String(64), nullable=False)
    demand_count: Mapped[int] = mapped_column(Integer, nullable=False)
    completed_count: Mapped[int | None] = mapped_column(Integer, nullable=True)
    summary_json: Mapped[str | None] = mapped_column(Text, nullable=True)

    dataset_version: Mapped[DatasetVersion] = relationship(back_populates="records")


class ValidationReport(Base):
    """Structured dataset validation report."""

    __tablename__ = "validation_reports"
    __table_args__ = (
        CheckConstraint(
            "validation_status IN ('PASSED', 'PASSED_WITH_WARNINGS', 'FAILED')",
            name="validation_status",
        ),
        CheckConstraint("examined_record_count >= 0", name="examined_non_negative"),
        CheckConstraint("error_count >= 0", name="error_non_negative"),
        CheckConstraint("warning_count >= 0", name="warning_non_negative"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    dataset_version_id: Mapped[str | None] = mapped_column(
        String(36),
        ForeignKey("dataset_versions.id", ondelete="RESTRICT"),
        nullable=True,
        index=True,
    )
    validation_status: Mapped[str] = mapped_column(String(32), nullable=False)
    examined_record_count: Mapped[int] = mapped_column(Integer, nullable=False)
    error_count: Mapped[int] = mapped_column(Integer, nullable=False)
    warning_count: Mapped[int] = mapped_column(Integer, nullable=False)
    report_json: Mapped[str] = mapped_column(Text, nullable=False)
    validator_version: Mapped[str] = mapped_column(String(32), nullable=False)
    created_at: Mapped[str] = mapped_column(String(64), nullable=False, default=_utc_now_iso)

    dataset_version: Mapped[DatasetVersion | None] = relationship(
        back_populates="validation_reports"
    )
