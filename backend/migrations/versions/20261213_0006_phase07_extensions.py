"""Phase 07: create financial_calculations, benchmarks, and preferences tables.

Revision ID: 20261213_0006
Revises: 20261213_0005
Create Date: 2026-12-13
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "20261213_0006"
down_revision: str | Sequence[str] | None = "20261213_0005"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.create_table(
        "financial_calculations",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("experiment_run_id", sa.String(length=36), nullable=False),
        sa.Column("baseline_scenario_id", sa.String(length=36), nullable=False),
        sa.Column("comparison_scenario_id", sa.String(length=36), nullable=False),
        sa.Column("calculation_type", sa.String(length=64), nullable=False),
        sa.Column("currency_code", sa.String(length=8), nullable=False),
        sa.Column("assumptions_json", sa.Text(), nullable=False),
        sa.Column("result_amount_minor", sa.Integer(), nullable=False),
        sa.Column("methodology_version", sa.String(length=32), nullable=False),
        sa.Column("source_classification", sa.String(length=32), nullable=False),
        sa.Column("explanation_json", sa.Text(), nullable=False),
        sa.Column("created_at", sa.String(length=64), nullable=False),
        sa.CheckConstraint(
            "calculation_type IN ('ILLUSTRATIVE_REVENUE_DIFFERENCE', "
            "'ILLUSTRATIVE_CONTRIBUTION_DIFFERENCE')",
            name=op.f("ck_financial_calculations_calculation_type"),
        ),
        sa.CheckConstraint(
            "source_classification IN ('SYNTHETIC', 'APPROVED_AGGREGATE')",
            name=op.f("ck_financial_calculations_source_classification"),
        ),
        sa.ForeignKeyConstraint(
            ["baseline_scenario_id"],
            ["scenarios.id"],
            name=op.f("fk_financial_calculations_baseline_scenario_id_scenarios"),
            ondelete="RESTRICT",
        ),
        sa.ForeignKeyConstraint(
            ["comparison_scenario_id"],
            ["scenarios.id"],
            name=op.f("fk_financial_calculations_comparison_scenario_id_scenarios"),
            ondelete="RESTRICT",
        ),
        sa.ForeignKeyConstraint(
            ["experiment_run_id"],
            ["experiment_runs.id"],
            name=op.f("fk_financial_calculations_experiment_run_id_experiment_runs"),
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_financial_calculations")),
    )
    op.create_index(
        op.f("ix_financial_calculations_created_at"),
        "financial_calculations",
        ["created_at"],
        unique=False,
    )
    op.create_index(
        op.f("ix_financial_calculations_experiment_run_id"),
        "financial_calculations",
        ["experiment_run_id"],
        unique=False,
    )

    op.create_table(
        "benchmark_entities",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("anonymous_code", sa.String(length=64), nullable=False),
        sa.Column("display_name", sa.String(length=200), nullable=False),
        sa.Column("source_type", sa.String(length=32), nullable=False),
        sa.Column("metadata_json", sa.Text(), nullable=True),
        sa.Column("created_at", sa.String(length=64), nullable=False),
        sa.CheckConstraint(
            "source_type IN ('SYNTHETIC', 'APPROVED_AGGREGATE')",
            name=op.f("ck_benchmark_entities_source_type"),
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_benchmark_entities")),
        sa.UniqueConstraint("anonymous_code", name=op.f("uq_benchmark_entities_anonymous_code")),
    )

    op.create_table(
        "benchmark_summaries",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("benchmark_entity_id", sa.String(length=36), nullable=False),
        sa.Column("source_type", sa.String(length=32), nullable=False),
        sa.Column("coverage_start", sa.String(length=64), nullable=False),
        sa.Column("coverage_end", sa.String(length=64), nullable=False),
        sa.Column("methodology_version", sa.String(length=32), nullable=False),
        sa.Column("metrics_json", sa.Text(), nullable=False),
        sa.Column("provenance_json", sa.Text(), nullable=False),
        sa.Column("created_at", sa.String(length=64), nullable=False),
        sa.CheckConstraint(
            "source_type IN ('SYNTHETIC', 'APPROVED_AGGREGATE')",
            name=op.f("ck_benchmark_summaries_source_type"),
        ),
        sa.ForeignKeyConstraint(
            ["benchmark_entity_id"],
            ["benchmark_entities.id"],
            name=op.f("fk_benchmark_summaries_benchmark_entity_id_benchmark_entities"),
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_benchmark_summaries")),
    )
    op.create_index(
        op.f("ix_benchmark_summaries_benchmark_entity_id"),
        "benchmark_summaries",
        ["benchmark_entity_id"],
        unique=False,
    )

    op.create_table(
        "application_preferences",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("preference_key", sa.String(length=128), nullable=False),
        sa.Column("preference_value_json", sa.Text(), nullable=False),
        sa.Column("updated_at", sa.String(length=64), nullable=False),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_application_preferences")),
        sa.UniqueConstraint(
            "preference_key", name=op.f("uq_application_preferences_preference_key")
        ),
    )


def downgrade() -> None:
    op.drop_table("application_preferences")
    op.drop_index(
        op.f("ix_benchmark_summaries_benchmark_entity_id"),
        table_name="benchmark_summaries",
    )
    op.drop_table("benchmark_summaries")
    op.drop_table("benchmark_entities")
    op.drop_index(
        op.f("ix_financial_calculations_experiment_run_id"),
        table_name="financial_calculations",
    )
    op.drop_index(
        op.f("ix_financial_calculations_created_at"),
        table_name="financial_calculations",
    )
    op.drop_table("financial_calculations")
