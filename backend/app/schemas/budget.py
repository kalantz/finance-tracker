from pydantic import BaseModel


class BudgetCreate(BaseModel):
    category: str
    monthly_limit: float
    month: str


class BudgetResponse(BaseModel):
    id: int
    category: str
    monthly_limit: float
    month: str