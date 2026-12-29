"""Unit tests for FEFO allocation and expiry risk classification services."""

from datetime import date, timedelta
from decimal import Decimal
import sys
from pathlib import Path
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from app.services.expiry import (  # noqa: E402
    calculate_batch_valuation,
    classify_expiry_tier,
    days_until_expiry,
)
from app.services.fefo import BatchCandidate, allocate_fefo  # noqa: E402


class TestFefoAllocation(unittest.TestCase):
    def setUp(self) -> None:
        self.today = date(2026, 12, 29)

    def test_skips_expired_and_zero_qty_batches(self) -> None:
        batches = [
            BatchCandidate("b1", "EXP-01", 50, self.today - timedelta(days=5)),
            BatchCandidate("b2", "ZERO-01", 0, self.today + timedelta(days=10)),
            BatchCandidate("b3", "LIVE-01", 30, self.today + timedelta(days=20)),
        ]
        plan = allocate_fefo(batches, 15, as_of_date=self.today)
        self.assertTrue(plan.is_fulfilled)
        self.assertEqual(plan.total_allocated, 15)
        self.assertEqual([a.batch_number for a in plan.allocations], ["LIVE-01"])
        self.assertEqual(plan.allocations[0].remaining_in_batch, 15)

    def test_splits_across_earliest_expiring_batches(self) -> None:
        batches = [
            BatchCandidate("b2", "LATE-01", 40, self.today + timedelta(days=120)),
            BatchCandidate("b1", "SOON-01", 10, self.today + timedelta(days=12)),
        ]
        plan = allocate_fefo(batches, 25, as_of_date=self.today)
        self.assertTrue(plan.is_fulfilled)
        self.assertEqual(
            [(a.batch_number, a.allocated_quantity) for a in plan.allocations],
            [("SOON-01", 10), ("LATE-01", 15)],
        )

    def test_reports_shortfall_when_stock_insufficient(self) -> None:
        batches = [
            BatchCandidate("b1", "ONLY-01", 8, self.today + timedelta(days=30)),
        ]
        plan = allocate_fefo(batches, 20, as_of_date=self.today)
        self.assertFalse(plan.is_fulfilled)
        self.assertEqual(plan.total_allocated, 8)
        self.assertEqual(plan.shortfall, 12)

    def test_rejects_negative_request(self) -> None:
        with self.assertRaises(ValueError):
            allocate_fefo([], -5, as_of_date=self.today)


class TestExpiryHelpers(unittest.TestCase):
    def setUp(self) -> None:
        self.today = date(2026, 12, 29)

    def test_classify_expiry_tiers(self) -> None:
        self.assertEqual(classify_expiry_tier(self.today - timedelta(days=1), self.today), "expired")
        self.assertEqual(classify_expiry_tier(self.today, self.today), "critical_30d")
        self.assertEqual(classify_expiry_tier(self.today + timedelta(days=30), self.today), "critical_30d")
        self.assertEqual(classify_expiry_tier(self.today + timedelta(days=45), self.today), "expiring_60d")
        self.assertEqual(classify_expiry_tier(self.today + timedelta(days=61), self.today), "safe")

    def test_days_until_expiry_signed(self) -> None:
        self.assertEqual(days_until_expiry(self.today - timedelta(days=10), self.today), -10)
        self.assertEqual(days_until_expiry(self.today + timedelta(days=14), self.today), 14)

    def test_batch_valuation_rounding(self) -> None:
        self.assertEqual(calculate_batch_valuation(12, Decimal("4.255")), Decimal("51.06"))
        with self.assertRaises(ValueError):
            calculate_batch_valuation(-1, Decimal("1.00"))


if __name__ == "__main__":
    unittest.main()
