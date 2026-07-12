# Finance Tracker

A full-stack personal finance planner for tracking income, expenses, and debt payoff progress — built with a FastAPI backend and a React + TypeScript frontend.

## Features

- **Authentication** — JWT-based login/session handling
- **Dashboard** — At-a-glance summary of total income, total expenses, total remaining debt, and net savings
- **Transactions** — Log income and expenses by category, view a running history, edit and delete entries
- **Debt Tracking** — Track creditors, total vs. remaining balance, minimum payments, and interest rates; edit and delete debts
- **Consistent UI system** — Shared style module (`src/styles/uiStyles.ts`) for cards, tables, and forms, so the whole app has a single visual language instead of per-page inline styling

## Tech Stack

**Frontend**
- React + TypeScript
- Vite
- Axios (API client)
- React Router

**Backend**
- FastAPI
- Pydantic schemas
- JWT auth
- SQL database via ORM models

## Project Structure

```
finance-tracker/
├── backend/
│   ├── app/
│   │   ├── models/       # ORM models (Transaction, Debt, User, ...)
│   │   ├── schemas/      # Pydantic request/response schemas
│   │   ├── routes/       # API endpoints (auth, transactions, debts, summary)
│   │   └── main.py       # FastAPI app instance
│   ├── main.py           # Entry point (imports app from app.main)
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── api/          # Axios client setup
    │   ├── auth/         # Token storage/handling
    │   ├── pages/         # Dashboard, Transactions, Debts, Login
    │   ├── styles/        # Shared uiStyles.ts design system
    │   └── main.tsx
    └── package.json
```

## Getting Started

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

The API will be available at `http://127.0.0.1:8000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173` (default Vite port).

### Environment Variables

Copy `backend/.env.example` to `backend/.env` and fill in real values:

```
APP_NAME=Finance Tracker
APP_ENV=development
DATABASE_URL=sqlite:///./finance_tracker.db
SECRET_KEY=replace_with_a_long_random_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

`.env` is gitignored and never committed — only `.env.example` (with placeholder values) is tracked in the repo.

## Roadmap

- [ ] Dashboard charts/visualizations for spending trends
- [ ] Expanded debt payoff projections
- [ ] Recurring transaction support

## License

MIT
