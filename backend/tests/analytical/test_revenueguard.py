"""Unit tests for RevenueGuard Decimal arithmetic and rounding (Phase 07)."""

from decimal import Decimal

import pytest
from app.analytics.decisions.revenueguard import compute_illustrative_financial


def test_revenueguard_decimal_precision_and_negative_zero_preservation() -> None:
    pos = compute_illustrative_financial(quantity_difference=12.345, unit_value_str="100.00")
    assert pos.amount_major == Decimal("1234.50")
    assert pos.amount_minor == 123450
    assert pos.rounding_policy == "ROUND_HALF_UP_2DP"

    # Negative differences must be preserved, never clamped to 0
    neg = compute_illustrative_financial(quantity_difference=-5.0, unit_value_str="25.50")
    assert neg.amount_major == Decimal("-127.50")
    assert neg.amount_minor == -12750

    zero = compute_illustrative_financial(quantity_difference=0.0, unit_value_str="50.00")
    assert zero.amount_minor == 0


def test_revenueguard_rejects_negative_unit_value() -> None:
    with pytest.raises(ValueError):
        compute_illustrative_financial(quantity_difference=10.0, unit_value_str="-5.00")
