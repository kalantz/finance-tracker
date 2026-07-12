from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import auth, debts, summary, transactions
from app.database import Base, engine
from app.models import transaction, user, debt

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Finance Tracker API", 
    description="API for managing personal finances, including transactions and debts.", 
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(transactions.router, prefix="/api/transactions", tags=["transactions"])
app.include_router(debts.router, prefix="/api/debts", tags=["debts"])
app.include_router(summary.router, prefix="/api/summary", tags=["summary"])

@app.get("/")
def root():
    return {"status": "ok"}
