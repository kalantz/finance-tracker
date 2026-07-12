from datetime import date
from typing import Optional

from pydantic import BaseModel


class TransactionBase(BaseModel):
    type: str
    category: str
    amount: float
    description: Optional[str] = None
    date: date

class TransactionCreate(TransactionBase):
    pass

class TransactionResponse(TransactionBase):
    id: int

    class Config:
        from_attributes = True