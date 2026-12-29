"""First-Expired, First-Out (FEFO) batch allocation engine."""

from dataclasses import dataclass
from datetime import date
from typing import Iterable, List, Optional


@dataclass(frozen=True)
class BatchCandidate:
    batch_id: str
    batch_number: str
    quantity: int
    expiry_date: date


@dataclass(frozen=True)
class AllocatedLot:
    batch_id: str
    batch_number: str
    allocated_quantity: int
    remaining_in_batch: int
    expiry_date: date


@dataclass(frozen=True)
class AllocationPlan:
    requested_quantity: int
    allocations: List[AllocatedLot]
    shortfall: int

    @property
    def total_allocated(self) -> int:
        return sum(item.allocated_quantity for item in self.allocations)

    @property
    def is_fulfilled(self) -> bool:
        return self.shortfall == 0


def allocate_fefo(
    batches: Iterable[BatchCandidate],
    requested_quantity: int,
    as_of_date: Optional[date] = None,
) -> AllocationPlan:
    """
    Allocate requested_quantity across non-expired batches sorted by earliest expiry_date.
    Expired batches (expiry_date < as_of_date) and depleted lots (quantity <= 0) are skipped.
    """
    if requested_quantity < 0:
        raise ValueError("requested_quantity must be non-negative")

    reference_date = as_of_date or date.today()
    eligible = sorted(
        (b for b in batches if b.quantity > 0 and b.expiry_date >= reference_date),
        key=lambda b: (b.expiry_date, b.quantity, b.batch_number),
    )

    remaining = requested_quantity
    allocations: List[AllocatedLot] = []

    for batch in eligible:
        if remaining == 0:
            break
        take = min(batch.quantity, remaining)
        remaining -= take
        allocations.append(
            AllocatedLot(
                batch_id=batch.batch_id,
                batch_number=batch.batch_number,
                allocated_quantity=take,
                remaining_in_batch=batch.quantity - take,
                expiry_date=batch.expiry_date,
            )
        )

    return AllocationPlan(
        requested_quantity=requested_quantity,
        allocations=allocations,
        shortfall=remaining,
    )
