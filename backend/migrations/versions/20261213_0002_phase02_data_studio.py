"""Phase 02: create datasets, dataset_versions, aggregate_records, validation_reports.

Revision ID: 20261213_0002
Revises: 20261213_0001
Create Date: 2026-12-13
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "20261213_0002"
down_revision: str | Sequence[str] | None = "20261213_0001"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.create_table(
        "datasets",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("name", sa.String(length=200), nullable=False),
        sa.Column("description", sa.Text(), nullable=True),
        sa.Column("source_type", sa.String(length=32), nullable=False),
        sa.Column("status", sa.String(length=32), nullable=False),
        sa.Column("created_at", sa.String(length=64), nullable=False),
        sa.Column("updated_at", sa.String(length=64), nullable=False),
        sa.Column("archived_at", sa.String(length=64), nullable=True),
        sa.CheckConstraint(
            "source_type IN ('SYNTHETIC', 'APPROVED_AGGREGATE')",
            name=op.f("ck_datasets_source_type"),
        ),
        sa.CheckConstraint("status IN ('ACTIVE', 'ARCHIVED')", name=op.f("ck_datasets_status")),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_datasets")),
    )
    op.create_index(op.f("ix_datasets_created_at"), "datasets", ["created_at"], unique=False)
    op.create_index(op.f("ix_datasets_source_type"), "datasets", ["source_type"], unique=False)
    op.create_index(op.f("ix_datasets_status"), "datasets", ["status"], unique=False)

    op.create_table(
        "dataset_versions",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("dataset_id", sa.String(length=36), nullable=False),
        sa.Column("version_number", sa.Integer(), nullable=False),
        sa.Column("schema_version", sa.String(length=64), nullable=False),
        sa.Column("frequency", sa.String(length=16), nullable=False),
        sa.Column("content_hash", sa.String(length=64), nullable=False),
        sa.Column("record_count", sa.Integer(), nullable=False),
        sa.Column("coverage_start", sa.String(length=64), nullable=False),
        sa.Column("coverage_end", sa.String(length=64), nullable=False),
        sa.Column("source_type", sa.String(length=32), nullable=False),
        sa.Column("metadata_json", sa.Text(), nullable=False),
        sa.Column("generator_version", sa.String(length=64), nullable=True),
        sa.Column("generation_seed", sa.String(length=64), nullable=True),
        sa.Column("created_at", sa.String(length=64), nullable=False),
        sa.CheckConstraint(
            "frequency IN ('DAILY', 'WEEKLY')", name=op.f("ck_dataset_versions_frequency")
        ),
        sa.CheckConstraint(
            "record_count > 0", name=op.f("ck_dataset_versions_record_count_positive")
        ),
        sa.CheckConstraint(
            "source_type IN ('SYNTHETIC', 'APPROVED_AGGREGATE')",
            name=op.f("ck_dataset_versions_source_type"),
        ),
        sa.CheckConstraint(
            "version_number > 0", name=op.f("ck_dataset_versions_version_number_positive")
        ),
        sa.ForeignKeyConstraint(
            ["dataset_id"],
            ["datasets.id"],
            name=op.f("fk_dataset_versions_dataset_id_datasets"),
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_dataset_versions")),
        sa.UniqueConstraint("dataset_id", "version_number", name="uq_dataset_versions_ds_ver"),
    )
    op.create_index(
        op.f("ix_dataset_versions_content_hash"), "dataset_versions", ["content_hash"], unique=False
    )
    op.create_index(
        op.f("ix_dataset_versions_dataset_id"), "dataset_versions", ["dataset_id"], unique=False
    )

    op.create_table(
        "aggregate_records",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("dataset_version_id", sa.String(length=36), nullable=False),
        sa.Column("period_index", sa.Integer(), nullable=False),
        sa.Column("period_start", sa.String(length=64), nullable=False),
        sa.Column("demand_count", sa.Integer(), nullable=False),
        sa.Column("completed_count", sa.Integer(), nullable=True),
        sa.Column("summary_json", sa.Text(), nullable=True),
        sa.CheckConstraint(
            "completed_count IS NULL OR completed_count >= 0",
            name=op.f("ck_aggregate_records_completed_count_non_negative"),
        ),
        sa.CheckConstraint(
            "demand_count >= 0", name=op.f("ck_aggregate_records_demand_count_non_negative")
        ),
        sa.CheckConstraint(
            "period_index >= 0", name=op.f("ck_aggregate_records_period_index_non_negative")
        ),
        sa.ForeignKeyConstraint(
            ["dataset_version_id"],
            ["dataset_versions.id"],
            name=op.f("fk_aggregate_records_dataset_version_id_dataset_versions"),
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_aggregate_records")),
        sa.UniqueConstraint(
            "dataset_version_id", "period_index", name="uq_aggregate_records_ver_period"
        ),
    )
    op.create_index(
        op.f("ix_aggregate_records_dataset_version_id"),
        "aggregate_records",
        ["dataset_version_id"],
        unique=False,
    )
    op.create_index(
        "ix_aggregate_records_ver_start",
        "aggregate_records",
        ["dataset_version_id", "period_start"],
        unique=False,
    )

    op.create_table(
        "validation_reports",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("dataset_version_id", sa.String(length=36), nullable=True),
        sa.Column("validation_status", sa.String(length=32), nullable=False),
        sa.Column("examined_record_count", sa.Integer(), nullable=False),
        sa.Column("error_count", sa.Integer(), nullable=False),
        sa.Column("warning_count", sa.Integer(), nullable=False),
        sa.Column("report_json", sa.Text(), nullable=False),
        sa.Column("validator_version", sa.String(length=32), nullable=False),
        sa.Column("created_at", sa.String(length=64), nullable=False),
        sa.CheckConstraint(
            "error_count >= 0", name=op.f("ck_validation_reports_error_non_negative")
        ),
        sa.CheckConstraint(
            "examined_record_count >= 0", name=op.f("ck_validation_reports_examined_non_negative")
        ),
        sa.CheckConstraint(
            "validation_status IN ('PASSED', 'PASSED_WITH_WARNINGS', 'FAILED')",
            name=op.f("ck_validation_reports_validation_status"),
        ),
        sa.CheckConstraint(
            "warning_count >= 0", name=op.f("ck_validation_reports_warning_non_negative")
        ),
        sa.ForeignKeyConstraint(
            ["dataset_version_id"],
            ["dataset_versions.id"],
            name=op.f("fk_validation_reports_dataset_version_id_dataset_versions"),
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_validation_reports")),
    )
    op.create_index(
        op.f("ix_validation_reports_dataset_version_id"),
        "validation_reports",
        ["dataset_version_id"],
        unique=False,
    )


def downgrade() -> None:
    op.drop_index(op.f("ix_validation_reports_dataset_version_id"), table_name="validation_reports")
    op.drop_table("validation_reports")
    op.drop_index("ix_aggregate_records_ver_start", table_name="aggregate_records")
    op.drop_index(op.f("ix_aggregate_records_dataset_version_id"), table_name="aggregate_records")
    op.drop_table("aggregate_records")
    op.drop_index(op.f("ix_dataset_versions_dataset_id"), table_name="dataset_versions")
    op.drop_index(op.f("ix_dataset_versions_content_hash"), table_name="dataset_versions")
    op.drop_table("dataset_versions")
    op.drop_index(op.f("ix_datasets_status"), table_name="datasets")
    op.drop_index(op.f("ix_datasets_source_type"), table_name="datasets")
    op.drop_index(op.f("ix_datasets_created_at"), table_name="datasets")
    op.drop_table("datasets")
