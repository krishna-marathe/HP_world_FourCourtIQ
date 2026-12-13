"""Phase 04: create forecasts, forecast_points, forecast_evaluations.

Revision ID: 20261213_0004
Revises: 20261213_0003
Create Date: 2026-12-13
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "20261213_0004"
down_revision: str | Sequence[str] | None = "20261213_0003"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.create_table(
        "forecasts",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("dataset_version_id", sa.String(length=36), nullable=False),
        sa.Column("name", sa.String(length=200), nullable=False),
        sa.Column("method_code", sa.String(length=32), nullable=False),
        sa.Column("methodology_version", sa.String(length=32), nullable=False),
        sa.Column("configuration_json", sa.Text(), nullable=False),
        sa.Column("forecast_period_count", sa.Integer(), nullable=False),
        sa.Column("status", sa.String(length=32), nullable=False),
        sa.Column("created_at", sa.String(length=64), nullable=False),
        sa.Column("completed_at", sa.String(length=64), nullable=True),
        sa.Column("error_code", sa.String(length=64), nullable=True),
        sa.Column("assumptions_json", sa.Text(), nullable=False),
        sa.Column("application_version", sa.String(length=32), nullable=False),
        sa.CheckConstraint(
            "forecast_period_count > 0",
            name=op.f("ck_forecasts_forecast_period_count_positive"),
        ),
        sa.CheckConstraint(
            "status IN ('CONFIGURED', 'RUNNING', 'COMPLETED', 'FAILED')",
            name=op.f("ck_forecasts_status"),
        ),
        sa.ForeignKeyConstraint(
            ["dataset_version_id"],
            ["dataset_versions.id"],
            name=op.f("fk_forecasts_dataset_version_id_dataset_versions"),
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_forecasts")),
    )
    op.create_index(op.f("ix_forecasts_created_at"), "forecasts", ["created_at"], unique=False)
    op.create_index(
        op.f("ix_forecasts_dataset_version_id"),
        "forecasts",
        ["dataset_version_id"],
        unique=False,
    )
    op.create_index(op.f("ix_forecasts_status"), "forecasts", ["status"], unique=False)

    op.create_table(
        "forecast_points",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("forecast_id", sa.String(length=36), nullable=False),
        sa.Column("period_index", sa.Integer(), nullable=False),
        sa.Column("period_start", sa.String(length=64), nullable=False),
        sa.Column("predicted_value", sa.Float(), nullable=False),
        sa.Column("lower_bound", sa.Float(), nullable=True),
        sa.Column("upper_bound", sa.Float(), nullable=True),
        sa.CheckConstraint(
            "period_index >= 0", name=op.f("ck_forecast_points_period_index_non_negative")
        ),
        sa.ForeignKeyConstraint(
            ["forecast_id"],
            ["forecasts.id"],
            name=op.f("fk_forecast_points_forecast_id_forecasts"),
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_forecast_points")),
        sa.UniqueConstraint("forecast_id", "period_index", name="uq_forecast_points_fc_period"),
    )
    op.create_index(
        op.f("ix_forecast_points_forecast_id"),
        "forecast_points",
        ["forecast_id"],
        unique=False,
    )

    op.create_table(
        "forecast_evaluations",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("forecast_id", sa.String(length=36), nullable=False),
        sa.Column("method_code", sa.String(length=32), nullable=False),
        sa.Column("evaluation_start", sa.String(length=64), nullable=False),
        sa.Column("evaluation_end", sa.String(length=64), nullable=False),
        sa.Column("evaluation_count", sa.Integer(), nullable=False),
        sa.Column("mae", sa.Float(), nullable=False),
        sa.Column("additional_metrics_json", sa.Text(), nullable=True),
        sa.Column("evaluation_metadata_json", sa.Text(), nullable=False),
        sa.Column("is_selected", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.String(length=64), nullable=False),
        sa.CheckConstraint(
            "evaluation_count > 0",
            name=op.f("ck_forecast_evaluations_evaluation_count_positive"),
        ),
        sa.CheckConstraint(
            "is_selected IN (0, 1)", name=op.f("ck_forecast_evaluations_is_selected_bool")
        ),
        sa.CheckConstraint("mae >= 0", name=op.f("ck_forecast_evaluations_mae_non_negative")),
        sa.ForeignKeyConstraint(
            ["forecast_id"],
            ["forecasts.id"],
            name=op.f("fk_forecast_evaluations_forecast_id_forecasts"),
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_forecast_evaluations")),
    )
    op.create_index(
        op.f("ix_forecast_evaluations_forecast_id"),
        "forecast_evaluations",
        ["forecast_id"],
        unique=False,
    )


def downgrade() -> None:
    op.drop_index(op.f("ix_forecast_evaluations_forecast_id"), table_name="forecast_evaluations")
    op.drop_table("forecast_evaluations")
    op.drop_index(op.f("ix_forecast_points_forecast_id"), table_name="forecast_points")
    op.drop_table("forecast_points")
    op.drop_index(op.f("ix_forecasts_status"), table_name="forecasts")
    op.drop_index(op.f("ix_forecasts_dataset_version_id"), table_name="forecasts")
    op.drop_index(op.f("ix_forecasts_created_at"), table_name="forecasts")
    op.drop_table("forecasts")
