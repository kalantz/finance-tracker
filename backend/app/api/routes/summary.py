from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.database import get_db
from app.models.debt import Debt
from app.models.transaction import Transaction
from app.models.user import User
from app.schemas.summary import SummaryResponse

router = APIRouter()

@router.get("/", response_model=SummaryResponse)
def get_summary(
        current_user: User = Depends(get_current_user),
        db: Session = Depends(get_db),
):
    transactions = (
        db.query(Transaction)
        .filter(Transaction.user_id == current_user.id)
        .all()
    )
    debts = db.query(Debt).filter(Debt.user_id == current_user.id).all()

    total_income = sum(t.amount for t in transactions if t.transaction_type == "income")
    total_expenses = sum(t.amount for t in transactions if t.transaction_type == "expense")
    total_debt_remaining = sum(d.remaining_amount for d in debts)
    net_savings = total_income - total_expenses

    return SummaryResponse(
        total_income=total_income,
        total_expenses=total_expenses,
        total_debt_remaining=total_debt_remaining,
        net_savings=net_savings,
    )