"""RevenueGuard illustrative financial calculation using Decimal arithmetic."""

from dataclasses import dataclass
from decimal import ROUND_HALF_UP, Decimal, InvalidOperation


@dataclass(frozen=True)
class FinancialEstimateResult:
    """Result of an illustrative monetary calculation."""

    quantity_difference: Decimal
    unit_value: Decimal
    amount_major: Decimal
    amount_minor: int
    rounding_policy: str
    limitations: list[str]


def compute_illustrative_financial(
    *,
    quantity_difference: float,
    unit_value_str: str,
) -> FinancialEstimateResult:
    """Compute D * V using Decimal and ROUND_HALF_UP to minor currency units (1/100)."""
    try:
        d_val = Decimal(str(quantity_difference))
        v_val = Decimal(unit_value_str.strip())
    except (InvalidOperation, ValueError) as exc:
        raise ValueError("Invalid numeric economic assumption.") from exc

    if not d_val.is_finite() or not v_val.is_finite():
        raise ValueError("Financial inputs must be finite.")
    if v_val < Decimal("0"):
        raise ValueError("unit_value must be non-negative.")

    raw_major = d_val * v_val
    # Round to 2 decimal places (minor units = 100 per major unit) using ROUND_HALF_UP
    rounded_major = raw_major.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
    amount_minor = int((rounded_major * Decimal("100")).to_integral_value(rounding=ROUND_HALF_UP))

    return FinancialEstimateResult(
        quantity_difference=d_val,
        unit_value=v_val,
        amount_major=rounded_major,
        amount_minor=amount_minor,
        rounding_policy="ROUND_HALF_UP_2DP",
        limitations=[
            "Illustrative calculation only: derived from fictional simulation differences.",
            "Economic assumptions are user-supplied and not official HPCL financial figures.",
        ],
    )
