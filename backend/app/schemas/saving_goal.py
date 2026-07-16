from pydantic import BaseModel


class SavingGoalCreate(BaseModel):
    name: str
    target_amount: float
    current_amount: float = 0
    target_date: str | None = None

class SavingGoalResponse(BaseModel):
    id: int
    name: str
    target_amount: float
    current_amount: float
    target_date: str | None = None