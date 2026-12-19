#!/usr/bin/env python3
"""Repeatable SQLite -> PostgreSQL (`autosphere_v2`) migration script.

Usage:
  1. Ensure PostgreSQL is running and create database `autosphere_v2` (or set DATABASE_URL).
  2. Set DATABASE_URL in `.env` or environment, e.g.:
       DATABASE_URL=postgresql+psycopg2://postgres:YOUR_PASSWORD@localhost:5432/autosphere_v2
  3. Run:
       python scripts/migrate_to_postgres_v2.py

Safely preserves all primary keys, password hashes, foreign keys, and resets sequences.
Never deletes or modifies the source SQLite database (`data/autosphere.db`).
"""

from __future__ import annotations

import os
import sqlite3
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from app.config import _load_dotenv_if_present

_load_dotenv_if_present()

SQLITE_PATH = ROOT / "data" / "autosphere.db"
PG_MIGRATIONS_DIR = ROOT / "migrations_pg"

TABLE_ORDER = [
    "schema_migrations",
    "platform_settings",
    "users",
    "user_roles",
    "seller_profiles",
    "dealer_profiles",
    "garage_partner_profiles",
    "inspector_profiles",
    "uploaded_files",
    "parts_company_profiles",
    "bike_brands",
    "bike_models",
    "parts_companies",
    "parts_products",
    "verification_records",
    "vehicles",
    "vehicle_listings",
    "listing_media",
    "vehicle_requests",
    "user_garage_vehicles",
    "inspection_bookings",
    "inspection_assignments",
    "checklist_items",
    "inspection_evidence",
    "inspection_reports",
    "service_records",
    "parts",
    "replacement_records",
    "maintenance_reminders",
    "expense_records",
    "vehicle_documents",
    "part_fitments",
    "part_listings",
    "part_availability_alerts",
    "part_requests",
    "seller_quotations",
    "counter_offers",
    "orders",
    "payment_records",
    "commission_records",
    "conversations",
    "messages",
    "reviews",
    "complaints",
    "notifications",
    "audit_logs",
    "status_history",
]


def normalize_dsn(raw: str) -> str:
    dsn = raw.strip()
    if dsn.startswith("postgresql+psycopg2://"):
        return "postgresql://" + dsn[len("postgresql+psycopg2://") :]
    if dsn.startswith("postgres://"):
        return "postgresql://" + dsn[len("postgres://") :]
    return dsn


def main() -> None:
    raw_url = os.environ.get("DATABASE_URL", "").strip()
    if not raw_url:
        print(
            "ERROR: DATABASE_URL is not set.\n"
            "Set DATABASE_URL to your PostgreSQL autosphere_v2 connection string in .env, e.g.:\n"
            "  DATABASE_URL=postgresql+psycopg2://postgres:<PASSWORD>@localhost:5432/autosphere_v2"
        )
        sys.exit(1)

    if not SQLITE_PATH.is_file():
        print(f"ERROR: Source SQLite database not found at {SQLITE_PATH}")
        sys.exit(1)

    import psycopg2
    import psycopg2.extras

    dsn = normalize_dsn(raw_url)
    sq = sqlite3.connect(str(SQLITE_PATH))
    sq.row_factory = sqlite3.Row
    pg = psycopg2.connect(dsn)
    pg.autocommit = False

    try:
        cur = pg.cursor()
        # 1. Apply PostgreSQL migrations idempotently
        for mf in sorted(PG_MIGRATIONS_DIR.glob("*.sql")):
            print(f"Applying migration: {mf.name}")
            cur.execute(mf.read_text(encoding="utf-8"))
        pg.commit()

        # 2. Migrate rows in FK-safe order preserving IDs
        cur = pg.cursor()
        migrated_summary: list[tuple[str, int, int]] = []
        for table in TABLE_ORDER:
            exists = sq.execute(
                "SELECT 1 FROM sqlite_master WHERE type='table' AND name=?", (table,)
            ).fetchone()
            if not exists:
                continue
            rows = sq.execute(f'SELECT * FROM "{table}"').fetchall()
            if not rows:
                migrated_summary.append((table, 0, 0))
                continue
            cols = rows[0].keys()
            col_list = ", ".join(f'"{c}"' for c in cols)
            placeholders = ", ".join(["%s"] * len(cols))
            sql = f'INSERT INTO public."{table}" ({col_list}) VALUES ({placeholders}) ON CONFLICT DO NOTHING'
            psycopg2.extras.execute_batch(
                cur,
                sql,
                [tuple(r[c] for c in cols) for r in rows],
                page_size=200,
            )
            cur.execute(f'SELECT COUNT(*) FROM public."{table}"')
            pg_count = cur.fetchone()[0]
            migrated_summary.append((table, len(rows), pg_count))

            # Reset serial/identity sequence when `id` exists
            if "id" in cols:
                cur.execute(
                    f"""
                    SELECT setval(
                        pg_get_serial_sequence('public.{table}', 'id'),
                        COALESCE((SELECT MAX(id) FROM public."{table}"), 1),
                        true
                    );
                    """
                )

        pg.commit()
        print("\nMigration verification summary (table | sqlite_rows | postgres_rows):")
        for tbl, s_cnt, p_cnt in migrated_summary:
            if s_cnt > 0 or p_cnt > 0:
                print(f"  {tbl:28s} | {s_cnt:6d} | {p_cnt:6d}")
        print("\nSUCCESS: Migration to PostgreSQL complete. Source SQLite preserved as backup.")
    except Exception:
        pg.rollback()
        raise
    finally:
        sq.close()
        pg.close()


if __name__ == "__main__":
    main()
