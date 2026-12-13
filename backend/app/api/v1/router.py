"""API v1 router registration."""

from app.api.v1 import (
    benchmarks,
    comparisons,
    datasets,
    experiments,
    forecasts,
    health,
    preferences,
    recommendations,
    revenueguard,
)
from fastapi import APIRouter

api_v1_router = APIRouter(prefix="/api/v1")
api_v1_router.include_router(health.router)
api_v1_router.include_router(datasets.router)
api_v1_router.include_router(forecasts.router)
api_v1_router.include_router(experiments.router)
api_v1_router.include_router(comparisons.router)
api_v1_router.include_router(recommendations.router)
api_v1_router.include_router(revenueguard.router)
api_v1_router.include_router(benchmarks.router)
api_v1_router.include_router(preferences.router)
