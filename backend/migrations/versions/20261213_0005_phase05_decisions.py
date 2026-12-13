"""Phase 05: create recommendations and recommendation_evidence.

Revision ID: 20261213_0005
Revises: 20261213_0004
Create Date: 2026-12-13
"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

revision: str = "20261213_0005"
down_revision: str | Sequence[str] | None = "20261213_0004"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    op.create_table(
        "recommendations",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("experiment_id", sa.String(length=36), nullable=False),
        sa.Column("experiment_run_id", sa.String(length=36), nullable=False),
        sa.Column("selected_scenario_id", sa.String(length=36), nullable=True),
        sa.Column("decision_outcome", sa.String(length=32), nullable=False),
        sa.Column("objective_code", sa.String(length=64), nullable=False),
        sa.Column("constraints_json", sa.Text(), nullable=False),
        sa.Column("methodology_version", sa.String(length=32), nullable=False),
        sa.Column("explanation_json", sa.Text(), nullable=False),
        sa.Column("limitations_json", sa.Text(), nullable=False),
        sa.Column("created_at", sa.String(length=64), nullable=False),
        sa.Column("application_version", sa.String(length=32), nullable=False),
        sa.CheckConstraint(
            "decision_outcome IN ('ALTERNATIVE_PREFERRED', 'BASELINE_PREFERRED', "
            "'INCONCLUSIVE', 'NO_FEASIBLE_SCENARIO')",
            name=op.f("ck_recommendations_decision_outcome"),
        ),
        sa.ForeignKeyConstraint(
            ["experiment_id"],
            ["experiments.id"],
            name=op.f("fk_recommendations_experiment_id_experiments"),
            ondelete="RESTRICT",
        ),
        sa.ForeignKeyConstraint(
            ["experiment_run_id"],
            ["experiment_runs.id"],
            name=op.f("fk_recommendations_experiment_run_id_experiment_runs"),
            ondelete="RESTRICT",
        ),
        sa.ForeignKeyConstraint(
            ["selected_scenario_id"],
            ["scenarios.id"],
            name=op.f("fk_recommendations_selected_scenario_id_scenarios"),
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_recommendations")),
    )
    op.create_index(
        op.f("ix_recommendations_created_at"), "recommendations", ["created_at"], unique=False
    )
    op.create_index(
        op.f("ix_recommendations_decision_outcome"),
        "recommendations",
        ["decision_outcome"],
        unique=False,
    )
    op.create_index(
        op.f("ix_recommendations_experiment_id"),
        "recommendations",
        ["experiment_id"],
        unique=False,
    )
    op.create_index(
        op.f("ix_recommendations_experiment_run_id"),
        "recommendations",
        ["experiment_run_id"],
        unique=False,
    )

    op.create_table(
        "recommendation_evidence",
        sa.Column("id", sa.String(length=36), nullable=False),
        sa.Column("recommendation_id", sa.String(length=36), nullable=False),
        sa.Column("scenario_id", sa.String(length=36), nullable=True),
        sa.Column("metric_result_id", sa.String(length=36), nullable=True),
        sa.Column("evidence_type", sa.String(length=32), nullable=False),
        sa.Column("evidence_json", sa.Text(), nullable=False),
        sa.Column("display_order", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.String(length=64), nullable=False),
        sa.CheckConstraint(
            "display_order >= 0",
            name=op.f("ck_recommendation_evidence_display_order_non_negative"),
        ),
        sa.CheckConstraint(
            "evidence_type IN ('OBJECTIVE', 'METRIC_COMPARISON', 'CONSTRAINT_EVALUATION', "
            "'UNCERTAINTY', 'ELIGIBILITY', 'ASSUMPTION', 'LIMITATION')",
            name=op.f("ck_recommendation_evidence_evidence_type"),
        ),
        sa.ForeignKeyConstraint(
            ["metric_result_id"],
            ["metric_results.id"],
            name=op.f("fk_recommendation_evidence_metric_result_id_metric_results"),
            ondelete="RESTRICT",
        ),
        sa.ForeignKeyConstraint(
            ["recommendation_id"],
            ["recommendations.id"],
            name=op.f("fk_recommendation_evidence_recommendation_id_recommendations"),
            ondelete="RESTRICT",
        ),
        sa.ForeignKeyConstraint(
            ["scenario_id"],
            ["scenarios.id"],
            name=op.f("fk_recommendation_evidence_scenario_id_scenarios"),
            ondelete="RESTRICT",
        ),
        sa.PrimaryKeyConstraint("id", name=op.f("pk_recommendation_evidence")),
    )
    op.create_index(
        op.f("ix_recommendation_evidence_recommendation_id"),
        "recommendation_evidence",
        ["recommendation_id"],
        unique=False,
    )


def downgrade() -> None:
    op.drop_index(
        op.f("ix_recommendation_evidence_recommendation_id"),
        table_name="recommendation_evidence",
    )
    op.drop_table("recommendation_evidence")
    op.drop_index(op.f("ix_recommendations_experiment_run_id"), table_name="recommendations")
    op.drop_index(op.f("ix_recommendations_experiment_id"), table_name="recommendations")
    op.drop_index(op.f("ix_recommendations_decision_outcome"), table_name="recommendations")
    op.drop_index(op.f("ix_recommendations_created_at"), table_name="recommendations")
    op.drop_table("recommendations")
