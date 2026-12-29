"""Pure domain API routes for FEFO allocation simulation and expiry classification."""

from datetime import date
from decimal import Decimal
from typing import List, Optional

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.services.expiry import calculate_batch_valuation, classify_expiry_tier, days_until_expiry
from app.services.fefo import BatchCandidate, allocate_fefo

router = APIRouter(prefix="/api", tags=["inventory-tools"])


class BatchInput(BaseModel):
    batch_id: str = Field(..., min_length=1)
    batch_number: str = Field(..., min_length=1)
    quantity: int = Field(..., ge=0)
    expiry_date: date
    cost_price: Decimal = Field(default=Decimal("0.00"), ge=0)


class FefoAllocateRequest(BaseModel):
    requested_quantity: int = Field(..., ge=0)
    batches: List[BatchInput]
    as_of_date: Optional[date] = None


class ExpirySummaryRequest(BaseModel):
    batches: List[BatchInput]
    as_of_date: Optional[date] = None


@router.post("/fefo/allocate")
def simulate_fefo_allocation(payload: FefoAllocateRequest) -> dict[str, object]:
    """Compute a First-Expired, First-Out allocation plan across provided batches."""
    try:
        candidates = [
            BatchCandidate(
                batch_id=b.batch_id,
                batch_number=b.batch_number,
                quantity=b.quantity,
                expiry_date=b.expiry_date,
            )
            for b in payload.batches
        ]
        plan = allocate_fefo(
            candidates,
            requested_quantity=payload.requested_quantity,
            as_of_date=payload.as_of_date,
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    return {
        "requested_quantity": plan.requested_quantity,
        "total_allocated": plan.total_allocated,
        "shortfall": plan.shortfall,
        "is_fulfilled": plan.is_fulfilled,
        "allocations": [
            {
                "batch_id": lot.batch_id,
                "batch_number": lot.batch_number,
                "allocated_quantity": lot.allocated_quantity,
                "remaining_in_batch": lot.remaining_in_batch,
                "expiry_date": lot.expiry_date.isoformat(),
            }
            for lot in plan.allocations
        ],
    }


@router.post("/expiry/summary")
def compute_expiry_summary(payload: ExpirySummaryRequest) -> dict[str, object]:
    """Classify provided batches into expiry risk tiers and total cost valuation."""
    counts = {"expired": 0, "critical_30d": 0, "expiring_60d": 0, "safe": 0}
    total_valuation = Decimal("0.00")
    details = []

    for batch in payload.batches:
        tier = classify_expiry_tier(batch.expiry_date, as_of_date=payload.as_of_date)
        remaining_days = days_until_expiry(batch.expiry_date, as_of_date=payload.as_of_date)
        valuation = calculate_batch_valuation(batch.quantity, batch.cost_price)
        counts[tier] += 1
        total_valuation += valuation
        details.append(
            {
                "batch_id": batch.batch_id,
                "batch_number": batch.batch_number,
                "days_until_expiry": remaining_days,
                "expiry_risk_tier": tier,
                "cost_valuation": str(valuation),
            }
        )

    return {
        "counts": counts,
        "total_valuation": str(total_valuation.quantize(Decimal("0.01"))),
        "batches": details,
    }
