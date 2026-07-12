from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.database import get_db
from app.models.transaction import Transaction
from app.models.user import User
from app.schemas.transaction import TransactionResponse, TransactionCreate

router = APIRouter()


@router.get("/", response_model=List[TransactionResponse])
def list_transactions(
        current_user: User = Depends(get_current_user),
        db: Session = Depends(get_db),
):
    rows = (
        db.query(Transaction)
        .filter(Transaction.user_id == current_user.id)
        .order_by(Transaction.date.desc())
        .all()
    )
    return [
        TransactionResponse(
            id=row.id,
            type=row.transaction_type,
            category=row.category,
            amount=row.amount,
            description=row.description,
            date=row.date,
        )
        for row in rows
    ]

@router.post("/", response_model=TransactionResponse)
def create_transaction(
        payload: TransactionCreate,
        current_user: User = Depends(get_current_user),
        db: Session = Depends(get_db),
):
    transaction = Transaction(
    transaction_type=payload.type,
        category=payload.category,
        amount=payload.amount,
        description=payload.description,
        date=payload.date,
        user_id=current_user.id,
    )
    db.add(transaction)
    db.commit()
    db.refresh(transaction)
    return TransactionResponse(
        id=transaction.id,
        type=transaction.transaction_type,
        category=transaction.category,
        amount=transaction.amount,
        description=transaction.description,
        date=transaction.date,
    )