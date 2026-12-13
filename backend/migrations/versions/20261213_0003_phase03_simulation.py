"""Phase 03: create experiments, scenarios, experiment_runs, scenario_results, metric_results.

Revision ID: 20261213_0003
Revises: 20261213_0002
Create Date: 2026-12-13
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "20261213_0003"
down_revision: str | Sequence[str] | None = "20261213_0002"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.create_table(
        "experiments",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("dataset_version_id", sa.String(length=36), nullable=True),
        sa.Column("forecast_id", sa.String(length=36), nullable=True),
        sa.Column("name", sa.String(length=200), nullable=False),
        sa.Column("description", sa.Text(), nullable=True),
        sa.Column("source_type", sa.String(length=32), nullable=False),
        sa.Column("methodology_version", sa.String(length=32), nullable=False),
        sa.Column("configuration_json", sa.Text(), nullable=False),
        sa.Column("assumptions_json", sa.Text(), nullable=False),
        sa.Column("configuration_hash", sa.String(length=64), nullable=False),
        sa.Column("status", sa.String(length=32), nullable=False),
        sa.Column("created_at", sa.String(length=64), nullable=False),
        sa.Column("updated_at", sa.String(length=64), nullable=False),
        sa.Column("application_version", sa.String(length=32), nullable=False),
        sa.CheckConstraint(
            "source_type IN ('SYNTHETIC', 'APPROVED_AGGREGATE')",
            name=op.f("ck_experiments_source_type"),
        ),
        sa.CheckConstraint(
            "status IN ('CONFIGURED', 'RUNNING', 'COMPLETED', 'FAILED')",
            name=op.f("ck_experiments_status"),
        ),
        sa.ForeignKeyConstraint(
            ["dataset_version_id"],
            ["dataset_versions.id"],
            name=op.f("fk_experiments_dataset_version_id_dataset_versions"),
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_experiments")),
    )
    op.create_index(op.f("ix_experiments_created_at"), "experiments", ["created_at"], unique=False)
    op.create_index(
        op.f("ix_experiments_dataset_version_id"),
        "experiments",
        ["dataset_version_id"],
        unique=False,
    )
    op.create_index(op.f("ix_experiments_status"), "experiments", ["status"], unique=False)

    op.create_table(
        "scenarios",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("experiment_id", sa.String(length=36), nullable=False),
        sa.Column("name", sa.String(length=200), nullable=False),
        sa.Column("description", sa.Text(), nullable=True),
        sa.Column("scenario_role", sa.String(length=16), nullable=False),
        sa.Column("configuration_json", sa.Text(), nullable=False),
        sa.Column("configuration_hash", sa.String(length=64), nullable=False),
        sa.Column("display_order", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.String(length=64), nullable=False),
        sa.CheckConstraint(
            "display_order >= 0", name=op.f("ck_scenarios_display_order_non_negative")
        ),
        sa.CheckConstraint(
            "scenario_role IN ('BASELINE', 'ALTERNATIVE')",
            name=op.f("ck_scenarios_scenario_role"),
        ),
        sa.ForeignKeyConstraint(
            ["experiment_id"],
            ["experiments.id"],
            name=op.f("fk_scenarios_experiment_id_experiments"),
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_scenarios")),
        sa.UniqueConstraint("experiment_id", "name", name="uq_scenarios_exp_name"),
    )
    op.create_index(
        op.f("ix_scenarios_experiment_id"), "scenarios", ["experiment_id"], unique=False
    )

    op.create_table(
        "experiment_runs",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("experiment_id", sa.String(length=36), nullable=False),
        sa.Column("attempt_number", sa.Integer(), nullable=False),
        sa.Column("execution_status", sa.String(length=32), nullable=False),
        sa.Column("methodology_version", sa.String(length=32), nullable=False),
        sa.Column("reproducibility_json", sa.Text(), nullable=False),
        sa.Column("requested_evaluation_count", sa.Integer(), nullable=False),
        sa.Column("completed_evaluation_count", sa.Integer(), nullable=False),
        sa.Column("execution_duration_ms", sa.Integer(), nullable=True),
        sa.Column("started_at", sa.String(length=64), nullable=True),
        sa.Column("completed_at", sa.String(length=64), nullable=True),
        sa.Column("error_code", sa.String(length=64), nullable=True),
        sa.Column("error_message", sa.Text(), nullable=True),
        sa.Column("created_at", sa.String(length=64), nullable=False),
        sa.CheckConstraint(
            "attempt_number > 0", name=op.f("ck_experiment_runs_attempt_number_positive")
        ),
        sa.CheckConstraint(
            "completed_evaluation_count >= 0 "
            "AND completed_evaluation_count <= requested_evaluation_count",
            name=op.f("ck_experiment_runs_completed_eval_bounds"),
        ),
        sa.CheckConstraint(
            "execution_status IN ('CONFIGURED', 'RUNNING', 'COMPLETED', 'FAILED')",
            name=op.f("ck_experiment_runs_execution_status"),
        ),
        sa.CheckConstraint(
            "requested_evaluation_count > 0",
            name=op.f("ck_experiment_runs_requested_eval_positive"),
        ),
        sa.ForeignKeyConstraint(
            ["experiment_id"],
            ["experiments.id"],
            name=op.f("fk_experiment_runs_experiment_id_experiments"),
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_experiment_runs")),
        sa.UniqueConstraint(
            "experiment_id", "attempt_number", name="uq_experiment_runs_exp_attempt"
        ),
    )
    op.create_index(
        op.f("ix_experiment_runs_experiment_id"),
        "experiment_runs",
        ["experiment_id"],
        unique=False,
    )

    op.create_table(
        "scenario_results",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("experiment_run_id", sa.String(length=36), nullable=False),
        sa.Column("scenario_id", sa.String(length=36), nullable=False),
        sa.Column("result_status", sa.String(length=16), nullable=False),
        sa.Column("methodology_version", sa.String(length=32), nullable=False),
        sa.Column("completed_evaluation_count", sa.Integer(), nullable=False),
        sa.Column("result_metadata_json", sa.Text(), nullable=False),
        sa.Column("uncertainty_metadata_json", sa.Text(), nullable=True),
        sa.Column("created_at", sa.String(length=64), nullable=False),
        sa.CheckConstraint(
            "result_status IN ('COMPLETE', 'INCOMPLETE')",
            name=op.f("ck_scenario_results_result_status"),
        ),
        sa.ForeignKeyConstraint(
            ["experiment_run_id"],
            ["experiment_runs.id"],
            name=op.f("fk_scenario_results_experiment_run_id_experiment_runs"),
            ondelete="RESTRICT",
        ),
        sa.ForeignKeyConstraint(
            ["scenario_id"],
            ["scenarios.id"],
            name=op.f("fk_scenario_results_scenario_id_scenarios"),
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_scenario_results")),
        sa.UniqueConstraint(
            "experiment_run_id", "scenario_id", name="uq_scenario_results_run_scen"
        ),
    )
    op.create_index(
        op.f("ix_scenario_results_experiment_run_id"),
        "scenario_results",
        ["experiment_run_id"],
        unique=False,
    )
    op.create_index(
        op.f("ix_scenario_results_scenario_id"),
        "scenario_results",
        ["scenario_id"],
        unique=False,
    )

    op.create_table(
        "metric_results",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("scenario_result_id", sa.String(length=36), nullable=False),
        sa.Column("metric_code", sa.String(length=64), nullable=False),
        sa.Column("metric_definition_version", sa.String(length=32), nullable=False),
        sa.Column("value", sa.Float(), nullable=True),
        sa.Column("unit", sa.String(length=32), nullable=False),
        sa.Column("availability_status", sa.String(length=24), nullable=False),
        sa.Column("lower_bound", sa.Float(), nullable=True),
        sa.Column("upper_bound", sa.Float(), nullable=True),
        sa.Column("uncertainty_method", sa.String(length=64), nullable=True),
        sa.Column("metadata_json", sa.Text(), nullable=True),
        sa.CheckConstraint(
            "availability_status IN ('AVAILABLE', 'UNAVAILABLE', 'UNDEFINED', 'NOT_APPLICABLE')",
            name=op.f("ck_metric_results_availability_status"),
        ),
        sa.ForeignKeyConstraint(
            ["scenario_result_id"],
            ["scenario_results.id"],
            name=op.f("fk_metric_results_scenario_result_id_scenario_results"),
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_metric_results")),
        sa.UniqueConstraint(
            "scenario_result_id", "metric_code", name="uq_metric_results_scen_metric"
        ),
    )
    op.create_index("ix_metric_results_code", "metric_results", ["metric_code"], unique=False)
    op.create_index(
        op.f("ix_metric_results_scenario_result_id"),
        "metric_results",
        ["scenario_result_id"],
        unique=False,
    )


def downgrade() -> None:
    op.drop_index(op.f("ix_metric_results_scenario_result_id"), table_name="metric_results")
    op.drop_index("ix_metric_results_code", table_name="metric_results")
    op.drop_table("metric_results")
    op.drop_index(op.f("ix_scenario_results_scenario_id"), table_name="scenario_results")
    op.drop_index(op.f("ix_scenario_results_experiment_run_id"), table_name="scenario_results")
    op.drop_table("scenario_results")
    op.drop_index(op.f("ix_experiment_runs_experiment_id"), table_name="experiment_runs")
    op.drop_table("experiment_runs")
    op.drop_index(op.f("ix_scenarios_experiment_id"), table_name="scenarios")
    op.drop_table("scenarios")
    op.drop_index(op.f("ix_experiments_status"), table_name="experiments")
    op.drop_index(op.f("ix_experiments_dataset_version_id"), table_name="experiments")
    op.drop_index(op.f("ix_experiments_created_at"), table_name="experiments")
    op.drop_table("experiments")
