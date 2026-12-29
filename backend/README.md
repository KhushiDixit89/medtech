# Medtech Omne - Backend & Database Engine

Backend service and Supabase PostgreSQL relational database architecture for Medtech Omne.

---

## Phase 1: Database Architecture & Seed Dataset

### Schema Structure & Entity Relationships

The schema is divided into 7 core relational tables, indexed for high-concurrency pharmacy operations, FEFO (First-Expired, First-Out) queries, and fuzzy salt-composition matching:

```
[prescriptions] 1 ────< [prescription_items] >──── 0..1 [medicines]
                                                               │ 1
                                                               │
                                                               ▼ *
[bills] 1 ────────────< [bill_items] >────────────────── [batches]
                              │                                │
                              ▼                                ▼
                     [stock_movements] <───────────────────────┘
```

1. **`medicines`**: Central pharmaceutical formulary containing brand name, generic name, active salt composition, category, manufacturer, and safety stock thresholds.
2. **`batches`**: Inward lots containing batch/lot numbers, purchase price, selling price, manufacturing date, and expiry date.
3. **`prescriptions`**: Uploaded prescription images with AI extraction pipeline statuses (`pending`, `processing`, `completed`, `failed`).
4. **`prescription_items`**: Extracted line items from prescriptions, mapped to catalog medicines, with confidence scores and pharmacist review statuses (`pending`, `verified`, `rejected`, `substituted`).
5. **`bills`**: Checkout transaction invoices with sequential bill numbers and totals.
6. **`bill_items`**: Line items linked to specific dispensing batches adhering to FEFO.
7. **`stock_movements`**: Immutable audit log of all stock transactions (`purchase`, `sale`, `adjustment`, `expired_disposal`, `return`).

---

## How to Apply Schema & Seed to Supabase

### Option 1: Supabase Web Dashboard SQL Editor (Recommended & Fastest)

1. Log in to your [Supabase Dashboard](https://supabase.com/dashboard) and open your project.
2. In the left sidebar, click on **SQL Editor** -> **New Query**.
3. Copy the entire contents of [`backend/database/schema.sql`](file:///c:/Users/Asus/OneDrive/Desktop/medtech/backend/database/schema.sql) and paste it into the editor.
4. Click **Run**. All 7 tables, foreign keys, `pg_trgm` GIN indexes, search vectors, stored procedures, and views will be created.
5. In a new query tab, copy the entire contents of [`backend/database/seed.sql`](file:///c:/Users/Asus/OneDrive/Desktop/medtech/backend/database/seed.sql) and paste it into the editor.
6. Click **Run**. 58 medicines, 87+ dynamic batches, sample prescriptions, and bills will be seeded idempotently.

---

### Option 2: Automated Execution via Python

1. Copy `.env.example` to `.env`:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Open `backend/.env` and paste your Supabase connection string:
   ```env
   SUPABASE_DB_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
   ```
3. Run the automated seed runner:
   ```bash
   uv run python backend/scripts/seed_db.py
   ```

---

## Verifying Schema & Seed Data

You can run the offline and relational verification suite anytime to validate constraints, search indexes, and data distribution:

```bash
uv run python backend/scripts/verify_phase1.py
```

### Verification Criteria Enforced:
- **Relational Integrity**: 7 required tables with check constraints and foreign keys.
- **Dynamic Relative Dates**: Expiry dates calculated dynamically relative to `CURRENT_DATE`.
- **Searchability (Requirement 7)**: Searching for `"Paracetamol"` returns generic formulations as well as brand names containing Paracetamol (`Dolo 650`, `Crocin 650`, `Calpol 500`, `Combiflam`, `Zerodol-P`, `Ultracet`).
- **Stock Distribution**:
  - Out-of-stock medicines (Qty = 0)
  - Low-stock medicines (Qty < min_stock_level)
  - Expired batches (< 0 days)
  - Critical batches (<= 30 days)
  - Approaching batches (31 to 60 days)
  - Healthy long-shelf batches (> 60 days)
- **Idempotency**: Safe to run repeatedly using `ON CONFLICT DO UPDATE`.

---

## FastAPI Backend Skeleton (`backend/app/`)

```text
backend/app/
├── config.py             # Environment settings loader (never logs secrets)
├── db.py                 # psycopg helper (raises explicitly if DB URL unset)
├── main.py               # FastAPI app entrypoint & CORS configuration
├── routes/
│   └── health.py         # GET /health readiness endpoint
├── schemas/
│   ├── medicine.py       # Medicine & Batch Pydantic models
│   └── billing.py        # Prescription, Bill & StockMovement models
└── services/
    ├── fefo.py           # Pure Python FEFO allocation engine
    └── expiry.py         # Expiry tier classifier & valuation helpers
```

### Run Backend Unit Tests (No External Deps Required)
```bash
uv run python -m unittest discover -s backend/tests -v
```

### Check Environment Configuration Safely
```bash
uv run python backend/scripts/check_env.py
```

### Start FastAPI Dev Server (after installing `requirements.txt`)
```bash
pip install -r backend/requirements.txt
uvicorn app.main:app --app-dir backend --reload --port 8000
```
