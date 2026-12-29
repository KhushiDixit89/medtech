# Medtech Omne

**AI-Powered Medicine Inventory and Expiry Management System for Small Pharmacies & Clinics**

Medtech Omne is designed to prevent pharmaceutical inventory waste, eliminate expired medicine dispensation risks, and automate First-Expired, First-Out (FEFO) dispensing for small clinics and community pharmacies.

---

## Tech Stack Overview

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide React, Recharts, React Router v6, Supabase JS
- **Authentication**: Supabase Phone Auth (`+91` Indian mobile number + 6-digit SMS OTP)
- **Database (Phase 1 Ready)**: Supabase PostgreSQL (7 tables, `pg_trgm` salt search, FEFO views, 58 seeded medicines)
- **Backend (Upcoming)**: Python 3.11+, FastAPI
- **Architecture**: Modular Full-Stack Monorepo

---

## Project Structure

```text
medtech/
├── frontend/                     # React + TypeScript + Vite Application
│   ├── public/                   # Static assets
│   ├── src/
│   │   ├── components/           # Modular & reusable components
│   │   │   ├── common/           # Button, Card, Badge, Input, Modal, Select
│   │   │   ├── auth/             # ProtectedRoute guard
│   │   │   ├── layout/           # AppLayout, Sidebar, Header
│   │   │   ├── dashboard/        # MetricCard, UrgentAlertsBanner, Recharts graphs
│   │   │   ├── inventory/        # MedicineTable, AddMedicineModal, StockStatusBadge
│   │   │   └── expiry/           # ExpiryRiskCard, ExpiryRiskBadge
│   │   ├── context/              # AuthContext (Supabase Phone OTP session state)
│   │   ├── lib/                  # Supabase client initialization
│   │   ├── pages/                # Routed views
│   │   │   ├── LoginPage.tsx         # +91 Phone OTP authentication UI
│   │   │   ├── DashboardPage.tsx     # Inventory command KPIs & live charts
│   │   │   ├── InventoryPage.tsx     # Master medicine catalog & batch expansion
│   │   │   ├── ExpiryTrackingPage.tsx # Expiry Sentinel & intervention action hub
│   │   │   ├── BatchesPage.tsx       # Batch traceability & cold-chain status
│   │   │   ├── AnalyticsPage.tsx     # Consumption velocity & waste reduction ROI
│   │   │   ├── SettingsPage.tsx      # Clinic details, FEFO rules & expiry parameters
│   │   │   └── NotFoundPage.tsx      # Clean 404 page
│   │   ├── types/                # Domain models (Medicine, Batch, ExpiryAlert, etc.)
│   │   ├── data/                 # Clinical mock stores for standalone preview
│   │   ├── utils/                # Formatting, date calculations, Tailwind merge (cn)
│   │   ├── App.tsx               # Route declarations & auth protection wiring
│   │   ├── main.tsx              # Application entry point
│   │   └── index.css             # Tailwind base and theme definitions
│   ├── .env.example              # Frontend Supabase env variable template
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js        # Healthcare design system (brand blues, navy, surfaces)
│   ├── tsconfig.json             # TypeScript configuration with path alias (@/*)
│   └── vite.config.ts            # Vite bundler configuration with code-splitting
├── backend/                      # Phase 1 Database Schema, Migrations & Seed Scripts
│   ├── database/
│   │   ├── migrations/           # 001 tables, 002 indexes & search, 003 views/functions
│   │   ├── schema.sql            # Consolidated single-file Supabase schema
│   │   └── seed.sql              # Idempotent seed (58 medicines, 87 dynamic batches)
│   ├── scripts/
│   │   ├── seed_db.py            # Automated Python database seed runner
│   │   └── verify_phase1.py      # Schema & seed verification suite
│   ├── .env.example              # Backend environment variable template
│   ├── requirements.txt
│   └── README.md
└── README.md
```

---

## Running the Frontend Locally

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher (v20+ recommended)
- **npm**: v9+ or **pnpm** / **yarn**

### 2. Installation
Open a terminal in the project directory:
```bash
cd frontend
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
The application will launch at:
```
http://localhost:3000/
```

### 4. Configure Supabase Phone OTP Authentication
Copy `frontend/.env.example` to `frontend/.env` and set your public project keys:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```
In your Supabase Dashboard:
1. Go to **Authentication → Providers → Phone** and enable it.
2. Configure an SMS provider (e.g., Twilio, MessageBird, or Vonage) with your provider credentials.
3. Ensure India (`+91`) SMS delivery is enabled in your SMS provider account.

> Never place `SUPABASE_SERVICE_ROLE_KEY` in `frontend/.env`.

### 5. Build for Production
```bash
npm run build
```
Verify the production build locally:
```bash
npm run preview
```

---

## Phase 1 Database Setup & Verification

See [`backend/README.md`](backend/README.md) for full details.

1. Run [`backend/database/schema.sql`](backend/database/schema.sql) in the Supabase **SQL Editor**.
2. Run [`backend/database/seed.sql`](backend/database/seed.sql) in a new query tab to insert 58 medicines and 87 dynamic batches idempotently.
3. Verify locally anytime:
```bash
uv run python backend/scripts/verify_phase1.py
```

