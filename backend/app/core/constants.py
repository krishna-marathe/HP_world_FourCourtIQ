"""Application constants and canonical enumerations."""

from enum import StrEnum


class SourceType(StrEnum):
    """Dataset and experiment provenance classification."""

    SYNTHETIC = "SYNTHETIC"
    APPROVED_AGGREGATE = "APPROVED_AGGREGATE"


class DatasetStatus(StrEnum):
    """Lifecycle status of a logical dataset."""

    ACTIVE = "ACTIVE"
    ARCHIVED = "ARCHIVED"


class Frequency(StrEnum):
    """Supported aggregate observation frequencies."""

    DAILY = "DAILY"
    WEEKLY = "WEEKLY"


class ValidationStatus(StrEnum):
    """Dataset validation outcome."""

    PASSED = "PASSED"
    PASSED_WITH_WARNINGS = "PASSED_WITH_WARNINGS"
    FAILED = "FAILED"


class ExecutionStatus(StrEnum):
    """Forecast, experiment, and run execution lifecycle."""

    CONFIGURED = "CONFIGURED"
    RUNNING = "RUNNING"
    COMPLETED = "COMPLETED"
    FAILED = "FAILED"


class ResultStatus(StrEnum):
    """Scenario result completeness status."""

    COMPLETE = "COMPLETE"
    INCOMPLETE = "INCOMPLETE"


class AvailabilityStatus(StrEnum):
    """Analytical metric availability status."""

    AVAILABLE = "AVAILABLE"
    UNAVAILABLE = "UNAVAILABLE"
    UNDEFINED = "UNDEFINED"
    NOT_APPLICABLE = "NOT_APPLICABLE"


class ScenarioRole(StrEnum):
    """Scenario role within an experiment."""

    BASELINE = "BASELINE"
    ALTERNATIVE = "ALTERNATIVE"


class DecisionOutcome(StrEnum):
    """Supported advisory decision outcomes."""

    ALTERNATIVE_PREFERRED = "ALTERNATIVE_PREFERRED"
    BASELINE_PREFERRED = "BASELINE_PREFERRED"
    INCONCLUSIVE = "INCONCLUSIVE"
    NO_FEASIBLE_SCENARIO = "NO_FEASIBLE_SCENARIO"


SUPPORTED_SCHEMA_VERSIONS: tuple[str, ...] = ("aggregate-service-v1",)
ENABLED_MODULES: tuple[str, ...] = (
    "platform",
    "data_studio",
    "simulation",
    "forecasting",
    "comparison",
    "decision",
    "revenueguard",
    "networkflow",
    "history",
    "export",
    "sensitivity",
    "settings",
)
METHODOLOGY_VERSIONS: dict[str, str] = {
    "data_validation": "1.0.0",
    "forecasting": "1.0.0",
    "simulation": "1.0.0",
    "decision": "1.0.0",
    "revenueguard": "1.0.0",
}
