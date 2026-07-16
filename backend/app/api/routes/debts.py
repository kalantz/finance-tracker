from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.database import get_db
from app.models.debt import Debt
from app.models.user import User
from app.schemas.debt import DebtResponse, DebtCreate, DebtUpdate


router = APIRouter()

@router.get("/", response_model=List[DebtResponse])
def list_debts(
        current_user: User = Depends(get_current_user),
        db: Session = Depends(get_db),
):
    return (
        db.query(Debt)
        .filter(Debt.user_id == current_user.id)
        .order_by(Debt.due_date.asc())
        .all()
        )

@router.post("/", response_model=DebtResponse)
def create_debt(
        payload: DebtCreate,
        current_user: User = Depends(get_current_user),
        db: Session = Depends(get_db),
):
    debt = Debt(
        creditor_name=payload.creditor_name,
        description=payload.description,
        total_amount=payload.total_amount,
        remaining_amount=payload.remaining_amount,
        minimum_payment=payload.minimum_payment,
        interest_rate=payload.interest_rate,
        due_date=payload.due_date,
        user_id=current_user.id,
    )
    db.add(debt)
    db.commit()
    db.refresh(debt)
    return debt

@router.put("/{debt_id}", response_model=DebtResponse)
def update_debt(
        debt_id: int,
        payload: DebtUpdate,
        current_user: User = Depends(get_current_user),
        db: Session = Depends(get_db),
):
    debt = (
        db.query(Debt)
        .filter(Debt.id == debt_id, Debt.user_id == current_user.id)
        .first()
    )
    if debt is None:
        raise HTTPException(status_code=404, detail="Debt not found")

    updates = payload.model_dump(exclude_unset=True)
    for field, value in updates.items():
        setattr(debt, field, value)

    db.commit()
    db.refresh(debt)
    return debt

@router.delete("/{debt_id}", status_code=204)
def delete_debt(
        debt_id: int,
        current_user: User = Depends(get_current_user),
        db: Session = Depends(get_db),
):
    debt = (
        db.query(Debt)
        .filter(Debt.id == debt_id, Debt.user_id == current_user.id)
        .first()
    )
    if debt is None:
        raise HTTPException(status_code=404, detail="Debt not found")

    db.delete(debt)
    db.commit()