# EuroStock — Project Notes

---

## 1. Project Context

| Item | Detail |
|---|---|
| **Purpose** | Portfolio project to showcase frontend + backend skills to employers/clients |
| **Target company** | European Food Public Company Limited (ผู้ผลิต EURO Custard Cake, Prachinburi) |
| **Domain** | Confectionery & bakery manufacturing + domestic wholesale distribution |
| **Target users** | Internal staff — Management team + Sales team |
| **Developer background** | Data Analytics (DA) — strong in SQL, Python, data visualization |

---

## 2. Business Background

**Company:** European Food Public Company Limited
- Founded: 13 November 1984, registered in Thailand
- Factory: 140 Moo 4, Raborpai Road, Nongplong, Sri Mahapho, Prachinburi 25140
- Key brand: **EURO** (ยูโร) — Custard Cake, Puff Cake, Wafer Biscuits, Butter Cake
- Distributes to: 7-Eleven, Tesco, Big C, Makro, Foodland, Family Mart
- Exports to: CLMV countries
- Certifications: HACCP, GMP (since 2009)

**Pain points this system solves:**
- Seasonal demand forecasting (Christmas / New Year peaks)
- Expiry date tracking for perishable bakery products
- Low-stock alerts before stock-out at key retail accounts
- Sales team needs real-time stock visibility before promising clients
- ABC analysis to focus management attention on high-revenue SKUs

---

## 3. Tech Stack

### Backend
| Tool | Purpose |
|---|---|
| Python 3.13 | Language |
| FastAPI | REST API framework |
| SQLAlchemy | ORM (database models) |
| PostgreSQL (Supabase) | Database |
| Alembic | Database migrations |
| python-jose + passlib | JWT auth + password hashing |
| pydantic-settings | Config from .env |
| uvicorn | ASGI server |

### Frontend
| Tool | Purpose |
|---|---|
| React 19 + TypeScript | UI framework |
| Vite 8 (Rolldown) | Build tool — requires `react-is` installed manually |
| Tailwind CSS v4 | Styling — use inline styles to avoid Vite 8 conflicts |
| React Router DOM v7 | Page routing |
| Axios | HTTP requests to backend |
| Recharts v3 | Charts and data visualization |
| Lucide React | Icons |
| Sarabun (Google Fonts) | Thai language font |

---

## 4. Database Models

| Table | Key Fields |
|---|---|
| `users` | id, name, email, hashed_password, role (admin/sales) |
| `products` | id, name, sku, category, origin_country, cost_price, sell_price, stock_quantity, min_stock_level, expiry_date, supplier_id |
| `suppliers` | id, name, country, contact_name, contact_email, lead_time_days |
| `customers` | id, name, business_type, contact_name, contact_email, address |
| `orders` | id, order_number, customer_id, created_by, status (pending/confirmed/delivered/cancelled), total_amount |
| `order_items` | id, order_id, product_id, quantity, unit_price |

---

## 5. API Routes Built

### Auth — `/api/auth`
- `POST /login` — returns JWT token
- `GET /me` — returns current user info

### Dashboard — `/api/dashboard`
- `GET /summary` — KPI cards (total products, low stock, expiring soon, revenue)
- `GET /low-stock` — products below min level
- `GET /sales-trend` — last 30 days revenue + orders by date
- `GET /top-products` — top 10 products by revenue

### Products — `/api/products`
- `GET /` — list with filters (search, category, country, low_stock_only)
- `POST /` — create product
- `GET /{id}` — get single product
- `PATCH /{id}` — update product
- `DELETE /{id}` — soft delete

### Suppliers — `/api/suppliers`
- Full CRUD

### Orders — `/api/orders`
- `GET /` — list orders (filter by status)
- `POST /` — create order (validates stock availability)
- `GET /{id}` — get order details
- `PATCH /{id}/status` — update status (delivering deducts stock automatically)

### Customers — `/api/customers`
- Full CRUD

---

## 6. Project Folder Structure

```
eurostock/
├── backend/
│   ├── venv/                  ← Python 3.13 virtual environment
│   ├── app/
│   │   ├── main.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   └── database.py
│   │   ├── models/
│   │   │   └── models.py
│   │   └── routes/
│   │       ├── auth.py
│   │       ├── dashboard.py
│   │       ├── products.py
│   │       ├── suppliers.py
│   │       ├── orders.py
│   │       └── customers.py
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── public/
    │   └── logo.svg           ← EURO brand logo (blue/gold)
    └── src/
        ├── context/
        │   └── AuthContext.tsx  ← login state, localStorage, demo users
        ├── components/
        │   ├── Layout.tsx
        │   ├── Sidebar.tsx
        │   ├── ErrorBoundary.tsx
        │   └── ProtectedRoute.tsx
        └── pages/
            ├── Login.tsx
            ├── Dashboard.tsx       ← tab switcher: Management / Sales
            ├── ManagementView.tsx  ← KPIs, forecast chart, ABC analysis
            ├── SalesView.tsx       ← Pareto, pipeline, orders, alternatives
            ├── Inventory.tsx       ← SKU table, ABC filter, stock bars
            ├── LowStock.tsx        ← alert cards sorted by severity + ABC
            ├── Orders.tsx          ← (placeholder)
            ├── Origins.tsx         ← (placeholder)
            └── ColdChain.tsx       ← (placeholder)
```

---

## 7. What's Done vs Pending

### Done ✅
- [x] Project concept, business research, target company identified
- [x] Tech stack decision
- [x] Backend: folder structure, venv, all dependencies, 6 DB models, all API routes
- [x] Frontend: scaffolded (React + TS + Vite 8), all dependencies installed
- [x] **Branding**: EURO logo (blue/gold), European Food Public Co., Ltd. throughout
- [x] **Login page**: Thai UI, demo accounts (admin/sales), show/hide password
- [x] **Auth**: AuthContext with localStorage, ProtectedRoute, logout in sidebar — switched to HTTPBearer (no python-multipart needed)
- [x] **Dashboard (ฝ่ายบริหาร)**: Revenue KPIs (MoM/WoW), forecast chart, ABC analysis, margin pie chart
- [x] **Dashboard (ฝ่ายขาย)**: Pareto 80/20, order pipeline, recent orders, product alternatives
- [x] **Inventory/SKU page**: 15 SKUs, search/filter, ABC badges, stock progress bars, expiry warnings
- [x] **Low Stock Alerts**: 8 alerts sorted by severity + ABC, DSI calculation, reorder recommendations
- [x] Period comparison labels (DoD/MoM/WoW) on all KPI cards
- [x] THB unit labels on all charts and tooltips
- [x] **Supabase PostgreSQL connected** — DATABASE_URL (port 6543, pgbouncer) + DIRECT_URL (port 5432, migrations)
- [x] **Alembic migrations run** — all 6 tables created in Supabase
- [x] **Database seeded** — 3 users, 8 suppliers, 15 products, 6 customers, 8 orders
- [x] **Backend running** — FastAPI on port 8000, JWT auth tested and working via Swagger UI
- [x] **Frontend wired to real API** — ManagementView, SalesView, Inventory all fetch live data
- [x] **GitHub** — pushed to `https://github.com/robin-tennessine/eurostock` (private repo, share link personally)
- [x] **README.md** — full project description, tech stack, DA concepts table, demo accounts, running instructions

### Pending ⏳
- [ ] **Orders page** — full order table, status filters, order detail view
- [ ] **EU Origins & Hubs page** — supplier map, origin breakdown, lead time chart
- [ ] **Cold Chain Logs page** — temperature tracking, compliance records
- [ ] Wire LowStock page to real API (currently still mock data)
- [ ] Role-based UI (admin vs sales — hide/show sections by role)
- [x] **Deployed** — backend: `https://eurostock-production.up.railway.app` · frontend: `https://eurostock-kappa.vercel.app`

---

## 8. Demo Accounts

| Username (email) | Password | Role | Name |
|---|---|---|---|
| `surin@eurofoodth.com` | `admin123` | ฝ่ายบริหาร | สุรินทร์ ผ่องอินทรีย์ |
| `wipa@eurofoodth.com` | `sales123` | ฝ่ายขาย | วิภา นิลกระจ่าง |

> Login accepts email as username — the login form sends `username` field but backend matches against `users.email`

---

## 9. How to Run

### Backend
```bash
cd eurostock/backend
source venv/bin/activate
cp .env.example .env        # fill in Supabase DB URL and SECRET_KEY
uvicorn app.main:app --reload
# API docs at: http://localhost:8000/docs
```

### Frontend
```bash
cd eurostock/frontend
npm run dev
# App at: http://localhost:5173
# Login at: http://localhost:5173/login
```

---

## 10. Notes & Decisions

- **Inline styles over Tailwind classes** — Vite 8 (Rolldown bundler) has CSS generation conflicts; inline styles are more stable
- **react-is must be installed manually** — Vite 8 doesn't auto-install Recharts peer deps (`npm install react-is --legacy-peer-deps`)
- **Soft delete** on products (`is_active = False`) to preserve order history
- **Stock deduction** happens automatically when order status changes to `delivered`
- **Role-based access** via JWT claims (`role: admin | sales`)
- **DSI (Days of Stock on Hand)** = stock ÷ avg daily usage — shown on Low Stock page
- **ABC Classification**: A = top 80% revenue SKUs, B = next 15%, C = bottom 5%
- Backend runs on port `8000`, frontend on `5173` — CORS configured for local dev
- `.env` is gitignored — use `.env.example` as template
- **psycopg2 driver**: must use `postgresql+psycopg2://` prefix — SQLAlchemy 2.x defaults to psycopg3 which is not installed
- **pgbouncer param**: strip `?pgbouncer=true` from URL in `database.py` — SQLAlchemy doesn't support it
- **Two Supabase URLs needed**: DIRECT_URL (port 5432, session mode) for Alembic; DATABASE_URL (port 6543, pgbouncer) for app
- **HTTPBearer** used instead of OAuth2PasswordBearer — avoids python-multipart dependency and shows clean token field in Swagger UI
- **Login on Login.tsx** uses `admin` / `sales` as quick-fill username in demoAccounts array, but actual DB login requires full email

---

*Last updated: 2026-12-10*
