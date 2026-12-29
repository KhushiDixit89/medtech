# Medtech Omne

**AI-Powered Medicine Inventory and Expiry Management System for Small Pharmacies & Clinics**

Medtech Omne is designed to prevent pharmaceutical inventory waste, eliminate expired medicine dispensation risks, and automate First-Expired, First-Out (FEFO) dispensing for small clinics and community pharmacies.

---

## Tech Stack Overview

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide React, Recharts, React Router v6
- **Backend (Upcoming)**: Python 3.11+, FastAPI
- **Database (Upcoming)**: Supabase PostgreSQL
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
│   │   │   ├── layout/           # AppLayout, Sidebar, Header
│   │   │   ├── dashboard/        # MetricCard, UrgentAlertsBanner, Recharts graphs
│   │   │   ├── inventory/        # MedicineTable, AddMedicineModal, StockStatusBadge
│   │   │   └── expiry/           # ExpiryRiskCard, ExpiryRiskBadge
│   │   ├── pages/                # Routed views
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
│   │   ├── App.tsx               # Route declarations & layout wiring
│   │   ├── main.tsx              # Application entry point
│   │   └── index.css             # Tailwind base and theme definitions
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js        # Healthcare design system (brand blues, navy, surfaces)
│   ├── tsconfig.json             # TypeScript configuration with path alias (@/*)
│   └── vite.config.ts            # Vite bundler configuration with code-splitting
├── backend/                      # Python + FastAPI Service (Placeholder for backend phase)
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

### 4. Build for Production
```bash
npm run build
```
Verify the production build locally:
```bash
npm run preview
```

