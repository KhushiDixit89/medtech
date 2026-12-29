# Medtech Omne

**Medicine Inventory, Batch Traceability & FEFO Expiry Management System for Small Pharmacies and Clinics**

![React](https://img.shields.io/badge/Frontend-React%2018%20%2B%20TypeScript-026ac8?style=flat-square)
![Vite](https://img.shields.io/badge/Bundler-Vite%205-646cff?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38bdf8?style=flat-square)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=flat-square)
![Supabase](https://img.shields.io/badge/Auth%20%26%20DB-Supabase%20PostgreSQL-3ecf8e?style=flat-square)

---

## Live Links

| Resource | Link |
|---|---|
| **Live Web App** | _Pending deployment — deploy `frontend/` to Vercel or Netlify and update this link_ |
| **GitHub Repository** | https://github.com/KhushiDixit89/medtech |
| **Local Frontend Dev** | `http://localhost:3000/` |
| **Local FastAPI Docs (Swagger)** | `http://localhost:8000/docs` |

> **Deploy in 2 minutes (Vercel / Netlify):** Import this GitHub repository, set the **Root Directory** to `frontend`, **Build Command** to `npm run build`, **Output Directory** to `dist`, and add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables.

---

## Overview

Small pharmacies and neighborhood clinics lose revenue every month to expired medicine stock, unmonitored batch lot dates, and manual stock registers. Worse, dispensing near-expired or expired formulations creates serious patient safety risks.

**Medtech Omne** is a healthcare SaaS application built to help pharmacists and clinic administrators:
- **Track every medicine down to the batch level** — lot numbers, suppliers, cost/selling prices, storage conditions (cold-chain vs ambient), and expiry dates.
- **Prevent waste using FEFO (First-Expired, First-Out)** — automatically surface expired and critical (`≤ 30 days`) batches before newer stock is dispensed.
- **Search by active salt composition** — find generic and branded equivalents together (e.g., searching *Paracetamol* surfaces *Dolo 650*, *Crocin 650*, *Calpol 500*, *Combiflam*, *Zerodol-P*, and *Ultracet*).
- **Protect clinical access** — secure `+91` Indian mobile number **Phone + 6-digit SMS OTP** login powered by Supabase Authentication.

---

## Key Features (Implemented)

- **Supabase Phone + OTP Authentication** (`+91` validation, 6-digit OTP verification with paste/auto-advance, 60s resend timer, persistent sessions, protected routes, logout controls)
- **Live Inventory Command Dashboard** (dynamic KPI cards, urgent expiry banner excluding resolved batches, stock movement area chart, and live batch expiry distribution donut chart)
- **Master Medicine Inventory** (sortable columns, `Ctrl/⌘ + K` global search synced via URL `?q=`, category quick-filter cards, expandable FEFO batch drawers, *Add Medicine* & per-medicine *Add Batch* modals, CSV export)
- **Expiry Risk Sentinel & Action Hub** (4-stage risk breakdown cards with toggle filtering, persistent *Quarantine / 20% Clearance / Return RMA / FEFO Priority* actions with Undo, CSV export)
- **Batch Traceability & Lot Control** (cold-chain/ambient storage filters, sorting by expiry/quantity/valuation, CSV export)
- **Analytics & Waste Tracking** (live category capital valuation bar chart and 6-month expired waste trend line chart)
- **Clinic Settings & Persistence** (`localStorage`-persisted clinic settings, *Reset Defaults*, live Supabase config status badge, error boundary fallback, `HelpModal` protocols & shortcuts)
- **Phase 1 Supabase PostgreSQL Schema & Seed** (7 relational tables, `pg_trgm` trigram GIN search, weighted `tsvector` search, `search_medicines()` function, FEFO views, and idempotent seed with **58 medicines & 87 dynamic-date batches**)
- **FastAPI Backend Skeleton & Domain Services** (`/health`, `/api/fefo/allocate`, `/api/expiry/summary`, Pydantic schemas, pure Python FEFO & salt-composition search services, `11/11` passing `unittest` cases)

---

## Tech Stack Overview

- **Frontend:** React 18, TypeScript, Vite 5, Tailwind CSS, React Router v6, Recharts, Lucide React, `@supabase/supabase-js`
- **Authentication:** Supabase Phone Auth (`+91` Indian mobile number + 6-digit SMS OTP)
- **Backend:** Python 3.11+, FastAPI, Pydantic v2, `psycopg`
- **Database:** Supabase PostgreSQL (`pg_trgm`, `pgcrypto`, `uuid-ossp`)

---

## Project Structure

```text
medtech/
├── frontend/                         # React + TypeScript + Vite Application
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/                 # ProtectedRoute guard
│   │   │   ├── common/               # Badge, Button, Card, ErrorBoundary, Input, Modal, Select
│   │   │   ├── dashboard/            # ExpiryDistributionChart, MetricCard, StockMovementChart, UrgentAlertsBanner
│   │   │   ├── expiry/               # ExpiryRiskBadge, ExpiryRiskCard
│   │   │   ├── inventory/            # AddBatchModal, AddMedicineModal, MedicineTable, StockStatusBadge
│   │   │   └── layout/               # AppLayout, Header, HelpModal, Sidebar
│   │   ├── context/                  # AuthContext & InventoryContext (persistent state)
│   │   ├── hooks/                    # useDebounce, useLocalStorage
│   │   ├── lib/                      # Supabase client initialization
│   │   ├── pages/                    # Login, Dashboard, Inventory, ExpiryTracking, Batches, Analytics, Settings, NotFound
│   │   ├── data/                     # Clinical mock seed dataset for standalone preview
│   │   ├── types/                    # TypeScript domain models
│   │   └── utils/                    # cn, exportCsv, formatters
│   ├── .env.example
│   ├── package.json
│   └── vite.config.ts
├── backend/                          # FastAPI Service, SQL Schema & Verification Scripts
│   ├── app/
│   │   ├── routes/                   # health.py (/health), inventory.py (/api/fefo/allocate, /api/expiry/summary)
│   │   ├── schemas/                  # Pydantic models (medicine.py, billing.py)
│   │   ├── services/                 # fefo.py, expiry.py, search.py
│   │   ├── config.py                 # Environment settings loader
│   │   ├── db.py                     # psycopg connection helper
│   │   └── main.py                   # FastAPI entrypoint & CORS
│   ├── database/
│   │   ├── migrations/               # 001_create_tables, 002_create_indexes_and_search, 003_create_views_and_functions
│   │   ├── schema.sql                # Consolidated single-file Supabase schema
│   │   └── seed.sql                  # Idempotent seed (58 medicines, 87 dynamic batches)
│   ├── scripts/
│   │   ├── check_env.py              # Safe env checker (never prints secrets)
│   │   ├── seed_db.py                # Automated Python DB seed runner
│   │   └── verify_phase1.py          # Schema & seed verification suite
│   ├── tests/                        # Unit tests (test_fefo_and_expiry.py, test_search.py)
│   ├── .env.example
│   ├── requirements.txt
│   └── README.md
└── README.md
```

---

## Quick Start

### 1. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
Open **`http://localhost:3000/`**.

### 2. Configure Supabase Phone OTP

Copy `frontend/.env.example` to `frontend/.env` and add your public keys:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```
In the Supabase Dashboard:
1. Go to **Authentication → Providers → Phone** and enable it.
2. Configure an SMS provider (Twilio, MessageBird, or Vonage) with your credentials.
3. Ensure India (`+91`) SMS delivery is enabled in your provider account.

> Never put `SUPABASE_SERVICE_ROLE_KEY` in `frontend/.env`.

### 3. Database Setup (Phase 1)

1. Execute [`backend/database/schema.sql`](backend/database/schema.sql) in the Supabase **SQL Editor**.
2. Execute [`backend/database/seed.sql`](backend/database/seed.sql) in a new query tab to seed **58 medicines** and **87 batches** idempotently.
3. Verify schema & seed logic locally:
```bash
uv run python backend/scripts/verify_phase1.py
```

### 4. Backend Tests & FastAPI Server

```bash
# Run pure Python unit tests (11 tests, no external DB required)
uv run python -m unittest discover -s backend/tests -v

# Safely verify .env keys (never prints secret values)
uv run python backend/scripts/check_env.py

# Install dependencies and start FastAPI dev server
pip install -r backend/requirements.txt
uvicorn app.main:app --app-dir backend --reload --port 8000
```

### 5. Frontend Checks & Production Build

```bash
cd frontend
npm run typecheck
npm run build
npm run preview
```

---

## Roadmap

- Connect frontend `InventoryContext` directly to live FastAPI + Supabase PostgreSQL CRUD endpoints.
- Add AI prescription image upload & OCR extraction workflow for pharmacist verification.
- Add billing checkout screen linked to FEFO batch deduction and `stock_movements` audit logs.
- Deploy frontend to Vercel/Netlify and backend to Render/Railway, then update the **Live Web App** link above.
