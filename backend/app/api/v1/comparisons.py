"""Scenario Comparison and Result Export API endpoints (API-CMP-001 through API-CMP-003)."""

import csv
import io
import json

from app.api.dependencies import ok
from app.db.session import get_db
from app.schemas.common import SuccessEnvelope
from app.schemas.decision import RunComparisonData
from app.services.comparison_service import get_run_assumptions, get_run_comparison
from fastapi import APIRouter, Depends, Query, Request
from fastapi.responses import Response
from sqlalchemy.orm import Session

router = APIRouter(tags=["Scenario Comparison"])


@router.get(
    "/experiment-runs/{run_id}/comparison",
    response_model=SuccessEnvelope[RunComparisonData],
)
def api_get_run_comparison(
    request: Request,
    run_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_run_comparison(db, run_id))


@router.get("/experiment-runs/{run_id}/assumptions")
def api_get_run_assumptions(
    request: Request,
    run_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_run_assumptions(db, run_id))


@router.get("/experiment-runs/{run_id}/export")
def api_export_run_comparison(
    run_id: str,
    export_format: str = Query(default="json", alias="format"),
    db: Session = Depends(get_db),  # noqa: B008
) -> Response:
    cmp_data = get_run_comparison(db, run_id)
    assumptions = get_run_assumptions(db, run_id)
    limitations = [
        "Derived from generic fictional service-queue simulation.",
        "Not verified HPCL operational performance.",
    ]

    if export_format.lower() == "csv":
        buf = io.StringIO()
        writer = csv.writer(buf)
        writer.writerow(
            [
                "run_id",
                "source_type",
                "methodology_version",
                "baseline_scenario",
                "alternative_scenario",
                "metric_code",
                "unit",
                "baseline_value",
                "alternative_value",
                "absolute_difference",
                "relative_difference_percent",
                "availability_status",
            ]
        )
        for alt in cmp_data.alternatives:
            for m in alt.metrics:
                writer.writerow(
                    [
                        run_id,
                        assumptions["source_type"],
                        assumptions["methodology_version"],
                        cmp_data.baseline_scenario_name,
                        alt.scenario_name,
                        m.metric_code,
                        m.unit,
                        m.baseline_value,
                        m.alternative_value,
                        m.absolute_difference,
                        m.relative_difference_percent,
                        m.availability_status,
                    ]
                )
        return Response(
            content=buf.getvalue(),
            media_type="text/csv",
            headers={"Content-Disposition": f'attachment; filename="run_{run_id}_export.csv"'},
        )

    payload = {
        "comparison": cmp_data.model_dump(),
        "assumptions": assumptions,
        "limitations": limitations,
    }
    return Response(
        content=json.dumps(payload, indent=2),
        media_type="application/json",
        headers={"Content-Disposition": f'attachment; filename="run_{run_id}_export.json"'},
    )
