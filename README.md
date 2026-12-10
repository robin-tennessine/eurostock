# EuroStock — Internal Stock Management System

A full-stack internal tool built as a portfolio project, designed for **European Food Public Company Limited** (ผู้ผลิต EURO Custard Cake, Thailand).

**Live Demo:** [eurostock-kappa.vercel.app](https://eurostock-kappa.vercel.app)

---

## Overview

EuroStock is an internal dashboard for a premium food wholesale distributor handling both imported European products (Ferrero Rocher, Nutella, Lotus Biscoff, Lindt, Haribo) and domestic Thai products (ข้าวหอมมะลิสุรินทร์, กาแฟดอยช้าง).

The system serves two teams:
- **Management** — revenue KPIs, demand forecasting, ABC analysis, gross margin tracking
- **Sales** — order pipeline, customer Pareto analysis, low-stock alerts, product alternatives

---

## Tech Stack

**Frontend**
- React 19 + TypeScript
- Vite 8 (Rolldown bundler)
- React Router DOM v7
- Recharts (data visualization)
- Lucide React (icons)
- Sarabun font (Thai language)

**Backend**
- Python 3.13 + FastAPI
- SQLAlchemy ORM + Alembic migrations
- PostgreSQL (Supabase)
- JWT authentication (python-jose + passlib)
- pydantic-settings

---

## Features

- **Login & Auth** — JWT-based authentication, role-based access (admin / sales)
- **Management Dashboard** — Revenue KPIs with MoM/WoW comparison, 30-day sales forecast with seasonal index, ABC product classification, gross margin pie chart
- **Sales Dashboard** — Pareto 80/20 customer analysis, order pipeline by status, recent orders table, out-of-stock product alternatives
- **Inventory / SKU** — Full product table with search/filter, ABC badges, stock progress bars, expiry date warnings (120-day threshold)
- **Low Stock Alerts** — Priority-sorted alerts with DSI (Days of Stock on Hand) vs lead time comparison, reorder quantity recommendations

---

## Data Analytics Concepts Used

| Concept | Implementation |
|---|---|
| **ABC Analysis** | Products classified by revenue contribution (A=80%, B=15%, C=5%) |
| **Moving Average Forecast** | 4-week moving average with seasonal index for Christmas/New Year peak |
| **DSI (Days of Stock on Hand)** | stock ÷ avg daily usage, compared against supplier lead times |
| **Pareto 80/20** | Top 6 customers generate 91% of revenue |
| **MoM / WoW / DoD / YoY** | Period comparison labels on all KPI badges |

---

## Demo Accounts

| Username | Password | Role |
|---|---|---|
| `surin@eurofoodth.com` | `admin123` | ฝ่ายบริหาร (Management) |
| `wipa@eurofoodth.com` | `sales123` | ฝ่ายขาย (Sales) |

---

## Running Locally

**Backend**
```bash
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # fill in Supabase DB URL and SECRET_KEY
uvicorn app.main:app --reload
# API docs: http://localhost:8000/docs
```

**Frontend**
```bash
cd frontend
npm install
npm run dev
# App: http://localhost:5173
```

---

## Project Structure

```
eurostock/
├── backend/
│   ├── app/
│   │   ├── core/          # config, database connection
│   │   ├── models/        # SQLAlchemy models (6 tables)
│   │   └── routes/        # FastAPI routers (auth, dashboard, products, orders...)
│   ├── alembic/           # DB migrations
│   └── seed.py            # sample data seeder
└── frontend/
    └── src/
        ├── api/           # Axios client with JWT interceptor
        ├── context/       # AuthContext (login state)
        ├── components/    # Layout, Sidebar, ProtectedRoute
        └── pages/         # Dashboard, Inventory, LowStock, Orders...
```

---

*Built by Robin Phonpakdee · Portfolio project · 2024*
