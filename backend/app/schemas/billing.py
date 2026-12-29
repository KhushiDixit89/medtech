"""Prescription, billing, and stock movement Pydantic schemas."""

from datetime import datetime
from decimal import Decimal
from typing import Literal, Optional
from uuid import UUID

from pydantic import BaseModel, Field

ExtractionStatus = Literal["pending", "processing", "completed", "failed"]
PharmacistStatus = Literal["pending", "verified", "rejected", "substituted"]
MovementType = Literal["purchase", "sale", "adjustment", "expired_disposal", "return"]


class PrescriptionItemRead(BaseModel):
    id: UUID
    prescription_id: UUID
    medicine_id: Optional[UUID] = None
    extracted_name: str
    extracted_dosage: Optional[str] = None
    extracted_quantity: Optional[int] = Field(default=None, gt=0)
    confidence_score: Optional[Decimal] = Field(default=None, ge=0, le=1)
    pharmacist_status: PharmacistStatus = "pending"
    created_at: datetime


class BillItemCreate(BaseModel):
    medicine_id: UUID
    batch_id: UUID
    quantity: int = Field(..., gt=0)
    unit_price: Decimal = Field(..., ge=0)

    @property
    def subtotal(self) -> Decimal:
        return (self.unit_price * self.quantity).quantize(Decimal("0.01"))


class BillCreate(BaseModel):
    bill_number: str = Field(..., min_length=1, max_length=100)
    items: list[BillItemCreate] = Field(..., min_length=1)


class StockMovementCreate(BaseModel):
    medicine_id: UUID
    batch_id: Optional[UUID] = None
    movement_type: MovementType
    quantity: int
    reference_id: Optional[str] = Field(default=None, max_length=100)
