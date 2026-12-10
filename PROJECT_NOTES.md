# EuroStock — Project Notes

---

## 1. Project Context

| Item | Detail |
|---|---|
| **Purpose** | Portfolio project to showcase frontend + backend skills to employers/clients |
| **Domain** | European Food Import / Wholesale business |
| **Target users** | Internal staff — Management team + Sales team |
| **Developer background** | Data Analytics (DA) — strong in SQL, Python, data visualization |

---

## 2. Business Background

- European food industry is worth **$0.87 trillion (2024)**, projected $1.31T by 2029
- **70% of businesses are independent** (small/medium) — most in need of tech solutions
- Key pain points this project solves:
  - Seasonal demand forecasting
  - Expiry date tracking for perishable products
  - Supplier lead times of 6–12 weeks
  - Low-stock alerts before running out
  - Sales team needs real-time stock visibility before promising clients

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
| React + TypeScript | UI framework |
| Vite | Build tool |
| React Router DOM | Page routing |
| Axios | HTTP requests to backend |
| Recharts | Charts and data visualization |
| Lucide React | Icons |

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
    └── src/                   ← React + TypeScript (Vite)
```

---

## 7. What's Done vs Pending

### Done
- [x] Project concept and business research
- [x] Tech stack decision
- [x] Backend folder structure
- [x] Python venv (proper, with bin/include/lib)
- [x] All backend dependencies installed (`requirements.txt`)
- [x] Database models (all 6 tables)
- [x] All API routes (auth, dashboard, products, suppliers, orders, customers)
- [x] Frontend scaffolded (React + TS + Vite)
- [x] Frontend dependencies installed (react-router-dom, axios, recharts, lucide-react)

### Pending
- [ ] Create `.env` file (copy from `.env.example`, add Supabase DB URL)
- [ ] Connect Supabase PostgreSQL database
- [ ] Run Alembic migrations to create tables
- [ ] Seed database with sample European food data
- [ ] Build frontend pages (Dashboard, Products, Orders, Suppliers, Customers)
- [ ] Frontend auth (login page, JWT token storage, protected routes)
- [ ] Role-based UI (admin sees everything, sales sees limited view)
- [ ] Deploy backend (Railway or Render) + frontend (Vercel)

---

## 8. How to Run

### Backend
```bash
cd eurostock/backend
source venv/bin/activate
cp .env.example .env        # then fill in your DB URL and SECRET_KEY
uvicorn app.main:app --reload
# API docs at: http://localhost:8000/docs
```

### Frontend
```bash
cd eurostock/frontend
npm run dev
# App at: http://localhost:5173
```

---

## 9. Notes & Decisions

- **Soft delete** on products (`is_active = False`) to preserve order history
- **Stock deduction** happens automatically when order status changes to `delivered`
- **Role-based access** via JWT claims (`role: admin | sales`)
- Backend runs on port `8000`, frontend on `5173` — CORS configured for local dev
- `.env` is gitignored — use `.env.example` as template

---

*Last updated: 2026-12-10*
