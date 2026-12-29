"""Medicine and batch Pydantic models matching backend/database/schema.sql."""

from datetime import date, datetime
from decimal import Decimal
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, Field, model_validator


class MedicineBase(BaseModel):
    medicine_name: str = Field(..., min_length=1, max_length=255)
    brand_name: Optional[str] = Field(default=None, max_length=255)
    generic_name: str = Field(..., min_length=1, max_length=255)
    salt_composition: str = Field(..., min_length=1)
    category: str = Field(..., min_length=1, max_length=100)
    manufacturer: str = Field(..., min_length=1, max_length=255)
    unit: str = Field(default="strip", max_length=50)
    min_stock_level: int = Field(default=10, ge=0)


class MedicineCreate(MedicineBase):
    pass


class MedicineRead(MedicineBase):
    id: UUID
    created_at: datetime


class BatchBase(BaseModel):
    batch_number: str = Field(..., min_length=1, max_length=100)
    quantity: int = Field(default=0, ge=0)
    purchase_price: Decimal = Field(..., ge=0)
    selling_price: Decimal = Field(..., ge=0)
    manufacturing_date: date
    expiry_date: date

    @model_validator(mode="after")
    def validate_dates(self) -> "BatchBase":
        if self.expiry_date <= self.manufacturing_date:
            raise ValueError("expiry_date must be later than manufacturing_date")
        return self


class BatchCreate(BatchBase):
    medicine_id: UUID


class BatchRead(BatchBase):
    id: UUID
    medicine_id: UUID
    created_at: datetime
