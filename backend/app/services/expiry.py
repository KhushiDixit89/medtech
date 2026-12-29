"""Expiry risk classification and batch valuation helpers."""

from datetime import date
from decimal import Decimal
from typing import Literal, Optional

ExpiryRiskTier = Literal["expired", "critical_30d", "expiring_60d", "safe"]


def days_until_expiry(expiry_date: date, as_of_date: Optional[date] = None) -> int:
    """Return signed number of days until expiry (negative if already expired)."""
    reference_date = as_of_date or date.today()
    return (expiry_date - reference_date).days


def classify_expiry_tier(expiry_date: date, as_of_date: Optional[date] = None) -> ExpiryRiskTier:
    """Classify batch expiry urgency matching SQL view v_fefo_dispensing_queue."""
    remaining = days_until_expiry(expiry_date, as_of_date=as_of_date)
    if remaining < 0:
        return "expired"
    if remaining <= 30:
        return "critical_30d"
    if remaining <= 60:
        return "expiring_60d"
    return "safe"


def calculate_batch_valuation(quantity: int, unit_cost: Decimal) -> Decimal:
    """Compute cost valuation for a batch rounded to 2 decimal places."""
    if quantity < 0:
        raise ValueError("quantity must be non-negative")
    if unit_cost < 0:
        raise ValueError("unit_cost must be non-negative")
    return (unit_cost * quantity).quantize(Decimal("0.01"))
