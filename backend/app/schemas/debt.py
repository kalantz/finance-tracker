from datetime import date
from typing import Optional

from pydantic import BaseModel


class DebtBase(BaseModel):
    creditor_name: str
    total_amount: float
    remaining_amount: float
    minimum_payment: Optional[float] = None
    interest_rate: Optional[float] = None
    due_date: Optional[date] = None

class DebtCreate(DebtBase):
    pass

class DebtResponse(DebtBase):
    id: int

    class Config:
        from_attributes = True