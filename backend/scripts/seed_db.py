#!/usr/bin/env python3
"""
Medtech Omne - Database Seed Runner
Applies schema migrations and executes the 55+ medicine seed dataset.
"""

import os
import sys
from pathlib import Path
from dotenv import load_dotenv

# Ensure UTF-8 output on Windows consoles
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

# Base paths
BASE_DIR = Path(__file__).resolve().parent.parent
DATABASE_DIR = BASE_DIR / "database"
SCHEMA_FILE = DATABASE_DIR / "schema.sql"
SEED_FILE = DATABASE_DIR / "seed.sql"

# Load environment variables
load_dotenv(BASE_DIR / ".env")
load_dotenv()

DB_URL = os.getenv("SUPABASE_DB_URL") or os.getenv("DATABASE_URL")


def run_seed():
    print("=" * 70)
    print("Medtech Omne - Database Migration & Seed Runner (Phase 1)")
    print("=" * 70)

    if not SCHEMA_FILE.exists():
        print(f"[ERROR] Schema file not found at: {SCHEMA_FILE}")
        sys.exit(1)

    if not SEED_FILE.exists():
        print(f"[ERROR] Seed file not found at: {SEED_FILE}")
        sys.exit(1)

    if not DB_URL:
        print("\n[!] Notice: No live SUPABASE_DB_URL or DATABASE_URL detected in backend/.env")
        print("\nYou can apply the database schema and seed data using either:")
        print("  Option A (Recommended & Fastest):")
        print("    1. Open your Supabase Dashboard: https://supabase.com/dashboard")
        print("    2. Navigate to 'SQL Editor'")
        print("    3. Copy and paste contents of: backend/database/schema.sql -> Run")
        print("    4. Copy and paste contents of: backend/database/seed.sql -> Run")
        print("\n  Option B (Automated via Python):")
        print("    1. Set SUPABASE_DB_URL in backend/.env")
        print("       e.g. SUPABASE_DB_URL=postgresql://postgres:[PASSWORD]@db.[PROJECT-ID].supabase.co:5432/postgres")
        print("    2. Run: python scripts/seed_db.py\n")
        return False

    print(f"\n[+] Connecting to Supabase PostgreSQL...")
    try:
        import psycopg

        with psycopg.connect(DB_URL, autocommit=True) as conn:
            with conn.cursor() as cur:
                print("[+] Executing backend/database/schema.sql...")
                schema_sql = SCHEMA_FILE.read_text(encoding="utf-8")
                cur.execute(schema_sql)
                print("    -> Schema tables, indexes, search vector & views created successfully.")

                print("\n[+] Executing backend/database/seed.sql (55+ medicines, dynamic batches)...")
                seed_sql = SEED_FILE.read_text(encoding="utf-8")
                cur.execute(seed_sql)
                print("    -> Seed data inserted successfully.")

                # Validate counts
                cur.execute("SELECT COUNT(*) FROM medicines;")
                med_count = cur.fetchone()[0]

                cur.execute("SELECT COUNT(*) FROM batches;")
                batch_count = cur.fetchone()[0]

                cur.execute("SELECT COUNT(*) FROM batches WHERE expiry_date < CURRENT_DATE;")
                expired_count = cur.fetchone()[0]

                cur.execute("SELECT COUNT(*) FROM batches WHERE expiry_date >= CURRENT_DATE AND expiry_date <= CURRENT_DATE + INTERVAL '30 days';")
                critical_count = cur.fetchone()[0]

                print("\n" + "-" * 70)
                print(f"[✓] Verification Query Results on Live Database:")
                print(f"    - Total Medicines Cataloged : {med_count}")
                print(f"    - Total Batches Registered  : {batch_count}")
                print(f"    - Expired Batches (Past Due): {expired_count}")
                print(f"    - Critical Batches (<30d)   : {critical_count}")
                print("-" * 70)

        print("\n[✓] Phase 1 Database Seed Completed Successfully!")
        return True

    except ImportError:
        print("[!] Warning: 'psycopg' library is not installed.")
        print("    Run: pip install psycopg[binary]")
        return False
    except Exception as e:
        print(f"\n[ERROR] Database execution failed: {e}")
        return False


if __name__ == "__main__":
    success = run_seed()
    if not success and DB_URL:
        sys.exit(1)
