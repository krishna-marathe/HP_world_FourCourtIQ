"""Experiment service: configuration validation, SimPy execution, persistence, and retrieval."""

import json
import math
import time
import uuid
from datetime import UTC, datetime
from typing import Any

import simpy
from app.analytics.metrics.registry import METRIC_REGISTRY
from app.analytics.simulation.engine import parse_scenario_config, run_scenario_simulation
from app.core.config import get_settings
from app.core.constants import (
    METHODOLOGY_VERSIONS,
    ExecutionStatus,
    ResultStatus,
    ScenarioRole,
)
from app.core.errors import AppError, ErrorDetail
from app.models.dataset import AggregateRecord, DatasetVersion
from app.models.experiment import (
    Experiment,
    ExperimentRun,
    MetricResult,
    Scenario,
    ScenarioResult,
)
from app.schemas.common import PaginationMeta
from app.schemas.experiment import (
    ExperimentCreateRequest,
    ExperimentDetail,
    ExperimentListData,
    ExperimentRunDetail,
    ExperimentRunResultsData,
    ExperimentSummary,
    MetricUncertainty,
    ScenarioDetail,
    ScenarioResultDetail,
    StandardMetricSchema,
)
from app.services.idempotency_service import hash_request_payload
from sqlalchemy import func, select
from sqlalchemy.orm import Session


def _utc_now() -> str:
    return datetime.now(UTC).isoformat()


def get_experiment_options() -> dict[str, Any]:
    """Return supported simulation model contract, bounds, and metric registry."""
    return {
        "model_code": "GENERIC_MULTI_CHANNEL_QUEUE",
        "model_version": METHODOLOGY_VERSIONS["simulation"],
        "parameters": {
            "service_channels": {"type": "integer", "min": 1, "max": 20, "default": 2},
            "arrival_rate_per_period": {
                "type": "number",
                "min": 0.0,
                "max": 10000.0,
                "default": 10.0,
            },
            "mean_service_time": {"type": "number", "min": 0.001, "max": 100.0, "default": 0.15},
            "horizon_periods": {"type": "integer", "min": 1, "max": 100, "default": 24},
            "replications": {"type": "integer", "min": 1, "max": 100, "default": 30},
            "seed": {"type": "integer", "default": 42},
        },
        "metrics": [
            {
                "metric_code": m.code,
                "label": m.label,
                "unit": m.unit,
                "definition_version": m.definition_version,
                "direction": m.direction,
            }
            for m in METRIC_REGISTRY.values()
        ],
    }


def create_experiment(db: Session, req: ExperimentCreateRequest) -> ExperimentDetail:
    """Validate and persist an experiment with 1 baseline and >=2 alternatives."""
    baseline_count = sum(1 for s in req.scenarios if s.role == ScenarioRole.BASELINE)
    alt_count = sum(1 for s in req.scenarios if s.role == ScenarioRole.ALTERNATIVE)
    if baseline_count != 1 or alt_count < 2:
        raise AppError(
            code="INVALID_EXPERIMENT",
            message="Experiment requires exactly 1 BASELINE and at least 2 ALTERNATIVE scenarios.",
            status_code=422,
            details=[
                ErrorDetail(
                    field="scenarios",
                    issue=f"Found {baseline_count} baseline and {alt_count} alternatives.",
                )
            ],
        )

    names = [s.name.strip() for s in req.scenarios]
    if len(names) != len(set(names)):
        raise AppError(
            code="INVALID_EXPERIMENT",
            message="Scenario names within an experiment must be unique.",
            status_code=422,
        )

    source_type = req.source_type.value
    default_arrival: float | None = None
    if req.dataset_version_id:
        ver = db.get(DatasetVersion, req.dataset_version_id)
        if ver is None:
            raise AppError(
                code="DATASET_VERSION_NOT_FOUND",
                message="Referenced dataset_version_id not found.",
                status_code=404,
            )
        source_type = ver.source_type
        demands = (
            db.execute(
                select(AggregateRecord.demand_count).where(
                    AggregateRecord.dataset_version_id == ver.id
                )
            )
            .scalars()
            .all()
        )
        if demands:
            default_arrival = float(sum(demands)) / float(len(demands))

    default_seed = int(req.configuration.get("seed", 42))
    parsed_configs: list[dict[str, Any]] = []
    for s in req.scenarios:
        merged_cfg = dict(req.configuration)
        merged_cfg.update(s.configuration)
        if "arrival_rate_per_period" not in merged_cfg and default_arrival is not None:
            merged_cfg["arrival_rate_per_period"] = round(default_arrival, 4)
        try:
            parse_scenario_config(merged_cfg, default_seed=default_seed)
        except (ValueError, TypeError) as exc:
            raise AppError(
                code="INVALID_EXPERIMENT",
                message=f"Invalid configuration for scenario '{s.name}': {exc}",
                status_code=422,
            ) from exc
        parsed_configs.append(merged_cfg)

    now = _utc_now()
    settings = get_settings()
    exp_id = str(uuid.uuid4())
    exp_cfg_hash = hash_request_payload(
        {"configuration": req.configuration, "scenarios": parsed_configs}
    )

    exp = Experiment(
        id=exp_id,
        dataset_version_id=req.dataset_version_id,
        forecast_id=req.forecast_id,
        name=req.name.strip(),
        description=req.description,
        source_type=source_type,
        methodology_version=METHODOLOGY_VERSIONS["simulation"],
        configuration_json=json.dumps(req.configuration, separators=(",", ":")),
        assumptions_json=json.dumps(req.assumptions, separators=(",", ":")),
        configuration_hash=exp_cfg_hash,
        status=ExecutionStatus.CONFIGURED.value,
        created_at=now,
        updated_at=now,
        application_version=settings.app_version,
    )
    db.add(exp)
    db.flush()

    scenario_details: list[ScenarioDetail] = []
    for order_idx, (s_in, merged_cfg) in enumerate(zip(req.scenarios, parsed_configs, strict=True)):
        s_id = str(uuid.uuid4())
        s_model = Scenario(
            id=s_id,
            experiment_id=exp_id,
            name=s_in.name.strip(),
            description=s_in.description,
            scenario_role=s_in.role.value,
            configuration_json=json.dumps(merged_cfg, separators=(",", ":")),
            configuration_hash=hash_request_payload(merged_cfg),
            display_order=order_idx,
            created_at=now,
        )
        db.add(s_model)
        scenario_details.append(
            ScenarioDetail(
                id=s_id,
                name=s_model.name,
                description=s_model.description,
                role=s_model.scenario_role,
                configuration=merged_cfg,
                display_order=order_idx,
            )
        )

    db.commit()
    return ExperimentDetail(
        id=exp.id,
        name=exp.name,
        description=exp.description,
        dataset_version_id=exp.dataset_version_id,
        forecast_id=exp.forecast_id,
        source_type=exp.source_type,
        methodology_version=exp.methodology_version,
        status=exp.status,
        configuration=req.configuration,
        assumptions=req.assumptions,
        scenarios=scenario_details,
        created_at=exp.created_at,
    )


def execute_experiment(db: Session, experiment_id: str) -> ExperimentRunDetail:
    """Execute all scenarios of an experiment synchronously and persist run & metrics."""
    exp = db.get(Experiment, experiment_id)
    if exp is None:
        raise AppError(
            code="EXPERIMENT_NOT_FOUND", message="Experiment not found.", status_code=404
        )
    if exp.status == ExecutionStatus.RUNNING.value:
        raise AppError(
            code="EXPERIMENT_ALREADY_RUNNING",
            message="Experiment is currently running.",
            status_code=409,
        )

    scenarios = (
        db.execute(
            select(Scenario)
            .where(Scenario.experiment_id == experiment_id)
            .order_by(Scenario.display_order.asc())
        )
        .scalars()
        .all()
    )
    if not scenarios:
        raise AppError(
            code="INVALID_EXPERIMENT",
            message="Experiment has no scenarios to execute.",
            status_code=422,
        )

    max_attempt = db.execute(
        select(func.max(ExperimentRun.attempt_number)).where(
            ExperimentRun.experiment_id == experiment_id
        )
    ).scalar_one()
    attempt_number = (int(max_attempt) if max_attempt is not None else 0) + 1

    exp_cfg = json.loads(exp.configuration_json)
    default_seed = int(exp_cfg.get("seed", 42))
    parsed_list = [
        (sc, parse_scenario_config(json.loads(sc.configuration_json), default_seed=default_seed))
        for sc in scenarios
    ]
    total_requested = sum(cfg.replications for _, cfg in parsed_list)

    started_at = _utc_now()
    t0 = time.perf_counter()
    run_id = str(uuid.uuid4())
    repro = {
        "configuration_hash": exp.configuration_hash,
        "dataset_version_id": exp.dataset_version_id,
        "methodology_version": exp.methodology_version,
        "application_version": exp.application_version,
        "simpy_version": getattr(simpy, "__version__", "unknown"),
        "seed": default_seed,
    }

    exp.status = ExecutionStatus.RUNNING.value
    exp.updated_at = started_at
    run = ExperimentRun(
        id=run_id,
        experiment_id=experiment_id,
        attempt_number=attempt_number,
        execution_status=ExecutionStatus.RUNNING.value,
        methodology_version=exp.methodology_version,
        reproducibility_json=json.dumps(repro, separators=(",", ":")),
        requested_evaluation_count=total_requested,
        completed_evaluation_count=0,
        started_at=started_at,
        created_at=started_at,
    )
    db.add(run)
    db.flush()

    try:
        completed_total = 0
        for sc, cfg in parsed_list:
            agg_metrics = run_scenario_simulation(cfg)
            completed_total += cfg.replications
            sr_id = str(uuid.uuid4())
            sr = ScenarioResult(
                id=sr_id,
                experiment_run_id=run_id,
                scenario_id=sc.id,
                result_status=ResultStatus.COMPLETE.value,
                methodology_version=exp.methodology_version,
                completed_evaluation_count=cfg.replications,
                result_metadata_json=json.dumps(
                    {"replications": cfg.replications, "seed": cfg.seed}, separators=(",", ":")
                ),
                uncertainty_metadata_json=json.dumps(
                    {"method": "STUDENT_T_95_CI" if cfg.replications >= 2 else "NONE"},
                    separators=(",", ":"),
                ),
                created_at=_utc_now(),
            )
            db.add(sr)
            db.flush()

            for am in agg_metrics:
                db.add(
                    MetricResult(
                        id=str(uuid.uuid4()),
                        scenario_result_id=sr_id,
                        metric_code=am.metric_code,
                        metric_definition_version=am.definition_version,
                        value=am.value,
                        unit=am.unit,
                        availability_status=am.availability_status,
                        lower_bound=am.lower_bound,
                        upper_bound=am.upper_bound,
                        uncertainty_method=am.uncertainty_method,
                    )
                )

        duration_ms = int(round((time.perf_counter() - t0) * 1000))
        completed_at = _utc_now()
        run.execution_status = ExecutionStatus.COMPLETED.value
        run.completed_evaluation_count = completed_total
        run.execution_duration_ms = duration_ms
        run.completed_at = completed_at
        exp.status = ExecutionStatus.COMPLETED.value
        exp.updated_at = completed_at
        db.commit()
    except Exception as exc:
        run.execution_status = ExecutionStatus.FAILED.value
        run.error_code = "EXECUTION_ERROR"
        run.error_message = str(exc)
        run.completed_at = _utc_now()
        exp.status = ExecutionStatus.FAILED.value
        exp.updated_at = _utc_now()
        db.commit()
        raise AppError(
            code="INTERNAL_ERROR",
            message="Experiment execution failed.",
            status_code=500,
        ) from exc

    return _to_run_detail(run)


def _to_run_detail(run: ExperimentRun) -> ExperimentRunDetail:
    return ExperimentRunDetail(
        id=run.id,
        experiment_id=run.experiment_id,
        attempt_number=run.attempt_number,
        status=run.execution_status,
        requested_evaluation_count=run.requested_evaluation_count,
        completed_evaluation_count=run.completed_evaluation_count,
        execution_duration_ms=run.execution_duration_ms,
        started_at=run.started_at,
        completed_at=run.completed_at,
        error=run.error_message,
        reproducibility=json.loads(run.reproducibility_json),
    )


def list_experiments(
    db: Session,
    *,
    page: int,
    page_size: int,
    dataset_version_id: str | None = None,
    status_filter: str | None = None,
) -> ExperimentListData:
    stmt = select(Experiment)
    count_stmt = select(func.count()).select_from(Experiment)
    if dataset_version_id:
        stmt = stmt.where(Experiment.dataset_version_id == dataset_version_id)
        count_stmt = count_stmt.where(Experiment.dataset_version_id == dataset_version_id)
    if status_filter:
        stmt = stmt.where(Experiment.status == status_filter)
        count_stmt = count_stmt.where(Experiment.status == status_filter)

    total_items = int(db.execute(count_stmt).scalar_one())
    total_pages = math.ceil(total_items / page_size) if total_items > 0 else 0
    rows = (
        db.execute(
            stmt.order_by(Experiment.created_at.desc())
            .offset((page - 1) * page_size)
            .limit(page_size)
        )
        .scalars()
        .all()
    )
    items = [
        ExperimentSummary(
            id=exp.id,
            name=exp.name,
            description=exp.description,
            dataset_version_id=exp.dataset_version_id,
            source_type=exp.source_type,
            status=exp.status,
            scenario_count=len(exp.scenarios),
            latest_run_id=exp.runs[0].id if exp.runs else None,
            created_at=exp.created_at,
        )
        for exp in rows
    ]
    return ExperimentListData(
        items=items,
        pagination=PaginationMeta(
            page=page,
            page_size=page_size,
            total_items=total_items,
            total_pages=total_pages,
        ),
    )


def get_experiment_detail(db: Session, experiment_id: str) -> ExperimentDetail:
    exp = db.get(Experiment, experiment_id)
    if exp is None:
        raise AppError(
            code="EXPERIMENT_NOT_FOUND", message="Experiment not found.", status_code=404
        )
    return ExperimentDetail(
        id=exp.id,
        name=exp.name,
        description=exp.description,
        dataset_version_id=exp.dataset_version_id,
        forecast_id=exp.forecast_id,
        source_type=exp.source_type,
        methodology_version=exp.methodology_version,
        status=exp.status,
        configuration=json.loads(exp.configuration_json),
        assumptions=json.loads(exp.assumptions_json),
        scenarios=[
            ScenarioDetail(
                id=s.id,
                name=s.name,
                description=s.description,
                role=s.scenario_role,
                configuration=json.loads(s.configuration_json),
                display_order=s.display_order,
            )
            for s in exp.scenarios
        ],
        created_at=exp.created_at,
    )


def get_experiment_runs(db: Session, experiment_id: str) -> list[ExperimentRunDetail]:
    exp = db.get(Experiment, experiment_id)
    if exp is None:
        raise AppError(
            code="EXPERIMENT_NOT_FOUND", message="Experiment not found.", status_code=404
        )
    return [_to_run_detail(r) for r in exp.runs]


def get_experiment_run(db: Session, run_id: str) -> ExperimentRunDetail:
    run = db.get(ExperimentRun, run_id)
    if run is None:
        raise AppError(
            code="RECORD_NOT_FOUND", message="Experiment run not found.", status_code=404
        )
    return _to_run_detail(run)


def get_experiment_run_results(db: Session, run_id: str) -> ExperimentRunResultsData:
    run = db.get(ExperimentRun, run_id)
    if run is None:
        raise AppError(
            code="RECORD_NOT_FOUND", message="Experiment run not found.", status_code=404
        )

    scenario_results = (
        db.execute(
            select(ScenarioResult)
            .join(Scenario, ScenarioResult.scenario_id == Scenario.id)
            .where(ScenarioResult.experiment_run_id == run_id)
            .order_by(Scenario.display_order.asc())
        )
        .scalars()
        .all()
    )

    sc_items: list[ScenarioResultDetail] = []
    for sr in scenario_results:
        metrics: list[StandardMetricSchema] = []
        for mr in sr.metric_results:
            mdef = METRIC_REGISTRY.get(mr.metric_code)
            uncertainty = (
                MetricUncertainty(
                    lower_bound=mr.lower_bound,
                    upper_bound=mr.upper_bound,
                    method=mr.uncertainty_method,
                )
                if mr.lower_bound is not None
                and mr.upper_bound is not None
                and mr.uncertainty_method
                else None
            )
            metrics.append(
                StandardMetricSchema(
                    metric_code=mr.metric_code,
                    label=mdef.label if mdef else mr.metric_code,
                    value=mr.value,
                    unit=mr.unit,
                    availability_status=mr.availability_status,
                    definition_version=mr.metric_definition_version,
                    uncertainty=uncertainty,
                )
            )
        sc_items.append(
            ScenarioResultDetail(
                scenario_id=sr.scenario_id,
                scenario_name=sr.scenario.name,
                role=sr.scenario.scenario_role,
                result_status=sr.result_status,
                completed_evaluation_count=sr.completed_evaluation_count,
                metrics=metrics,
            )
        )

    return ExperimentRunResultsData(
        experiment_id=run.experiment_id,
        run_id=run.id,
        status=run.execution_status,
        methodology_version=run.methodology_version,
        scenarios=sc_items,
    )
