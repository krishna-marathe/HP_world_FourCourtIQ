"""Simulation Lab API endpoints (API-SIM-001 through API-SIM-008)."""

import json

from app.analytics.simulation.engine import parse_scenario_config, run_scenario_simulation
from app.api.dependencies import build_meta, ok
from app.core.errors import AppError
from app.db.session import get_db
from app.models.experiment import Experiment, ExperimentRun
from app.schemas.common import SuccessEnvelope
from app.schemas.experiment import (
    ExperimentCreateRequest,
    ExperimentDetail,
    ExperimentListData,
    ExperimentRunDetail,
    ExperimentRunResultsData,
)
from app.services.experiment_service import (
    create_experiment,
    execute_experiment,
    get_experiment_detail,
    get_experiment_options,
    get_experiment_run,
    get_experiment_run_results,
    get_experiment_runs,
    list_experiments,
)
from app.services.idempotency_service import (
    check_idempotency,
    hash_request_payload,
    store_idempotency,
)
from fastapi import APIRouter, Depends, Header, Query, Request, status
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session

router = APIRouter(tags=["Simulation Lab"])


@router.get("/experiment-options")
def api_get_experiment_options(request: Request) -> SuccessEnvelope[object]:
    return ok(request, get_experiment_options())


@router.post(
    "/experiments",
    response_model=SuccessEnvelope[ExperimentDetail],
    status_code=status.HTTP_201_CREATED,
)
def api_create_experiment(
    request: Request,
    body: ExperimentCreateRequest,
    idempotency_key: str | None = Header(default=None, alias="Idempotency-Key"),
    db: Session = Depends(get_db),  # noqa: B008
) -> JSONResponse:
    endpoint = "/api/v1/experiments"
    req_hash = hash_request_payload(body.model_dump())
    cached = check_idempotency(db, idempotency_key, endpoint, req_hash)
    if cached is not None:
        return JSONResponse(status_code=cached[0], content=cached[1])

    detail = create_experiment(db, body)
    envelope: SuccessEnvelope[ExperimentDetail] = SuccessEnvelope(
        success=True, data=detail, meta=build_meta(request)
    )
    if idempotency_key:
        store_idempotency(
            db, idempotency_key, endpoint, req_hash, status.HTTP_201_CREATED, envelope.model_dump()
        )
        db.commit()
    return JSONResponse(status_code=status.HTTP_201_CREATED, content=envelope.model_dump())


@router.get("/experiments", response_model=SuccessEnvelope[ExperimentListData])
def api_list_experiments(
    request: Request,
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    dataset_version_id: str | None = Query(default=None),
    status_filter: str | None = Query(default=None, alias="status"),
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(
        request,
        list_experiments(
            db,
            page=page,
            page_size=page_size,
            dataset_version_id=dataset_version_id,
            status_filter=status_filter,
        ),
    )


@router.get("/experiments/{experiment_id}", response_model=SuccessEnvelope[ExperimentDetail])
def api_get_experiment(
    request: Request,
    experiment_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_experiment_detail(db, experiment_id))


@router.post(
    "/experiments/{experiment_id}/execute",
    response_model=SuccessEnvelope[ExperimentRunDetail],
    status_code=status.HTTP_201_CREATED,
)
def api_execute_experiment(
    request: Request,
    experiment_id: str,
    idempotency_key: str | None = Header(default=None, alias="Idempotency-Key"),
    db: Session = Depends(get_db),  # noqa: B008
) -> JSONResponse:
    endpoint = f"/api/v1/experiments/{experiment_id}/execute"
    req_hash = hash_request_payload({"experiment_id": experiment_id})
    cached = check_idempotency(db, idempotency_key, endpoint, req_hash)
    if cached is not None:
        return JSONResponse(status_code=cached[0], content=cached[1])

    run_detail = execute_experiment(db, experiment_id)
    envelope: SuccessEnvelope[ExperimentRunDetail] = SuccessEnvelope(
        success=True, data=run_detail, meta=build_meta(request)
    )
    if idempotency_key:
        store_idempotency(
            db, idempotency_key, endpoint, req_hash, status.HTTP_201_CREATED, envelope.model_dump()
        )
        db.commit()
    return JSONResponse(status_code=status.HTTP_201_CREATED, content=envelope.model_dump())


@router.get(
    "/experiments/{experiment_id}/runs",
    response_model=SuccessEnvelope[list[ExperimentRunDetail]],
)
def api_get_experiment_runs(
    request: Request,
    experiment_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_experiment_runs(db, experiment_id))


@router.get("/experiment-runs/{run_id}", response_model=SuccessEnvelope[ExperimentRunDetail])
def api_get_experiment_run(
    request: Request,
    run_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_experiment_run(db, run_id))


@router.get(
    "/experiment-runs/{run_id}/results",
    response_model=SuccessEnvelope[ExperimentRunResultsData],
)
def api_get_experiment_run_results(
    request: Request,
    run_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    return ok(request, get_experiment_run_results(db, run_id))


@router.post("/experiment-runs/{run_id}/sensitivity")
def api_run_sensitivity_evaluation(
    request: Request,
    run_id: str,
    db: Session = Depends(get_db),  # noqa: B008
) -> SuccessEnvelope[object]:
    """Ephemeral arrival-rate sensitivity check (+/-20%) without mutating persisted records."""
    run = db.get(ExperimentRun, run_id)
    if run is None:
        raise AppError(
            code="RECORD_NOT_FOUND", message="Experiment run not found.", status_code=404
        )
    exp = db.get(Experiment, run.experiment_id)
    assert exp is not None

    factors = [0.8, 1.0, 1.2]
    series: list[dict[str, object]] = []
    for sc in exp.scenarios:
        base_cfg = json.loads(sc.configuration_json)
        base_arrival = float(base_cfg.get("arrival_rate_per_period", 10.0))
        for factor in factors:
            perturbed = dict(base_cfg)
            perturbed["arrival_rate_per_period"] = round(base_arrival * factor, 4)
            perturbed["replications"] = min(int(base_cfg.get("replications", 10)), 10)
            cfg = parse_scenario_config(perturbed)
            metrics = {m.metric_code: m.value for m in run_scenario_simulation(cfg)}
            series.append(
                {
                    "scenario_id": sc.id,
                    "scenario_name": sc.name,
                    "role": sc.scenario_role,
                    "arrival_factor": factor,
                    "arrival_rate_per_period": perturbed["arrival_rate_per_period"],
                    "wait_p90": metrics.get("WAIT_P90"),
                    "throughput": metrics.get("THROUGHPUT"),
                    "resource_utilization": metrics.get("RESOURCE_UTILIZATION"),
                }
            )
    return ok(
        request,
        {
            "run_id": run_id,
            "ephemeral": True,
            "factors": factors,
            "results": series,
            "note": "Ephemeral sensitivity evaluation; original persisted results unchanged.",
        },
    )
