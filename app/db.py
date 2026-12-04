"""SQLite connection manager, forward SQL migration runner, and default settings seeding."""

from __future__ import annotations

import sqlite3
from contextlib import contextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import Iterator

from app.config import Settings


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def get_connection(db_path: Path) -> sqlite3.Connection:
    conn = sqlite3.connect(str(db_path), timeout=30.0, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    conn.execute("PRAGMA journal_mode = WAL;")
    return conn


@contextmanager
def db_transaction(db_path: Path) -> Iterator[sqlite3.Connection]:
    conn = get_connection(db_path)
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def run_migrations(settings: Settings) -> list[str]:
    """Apply pending SQL migrations in lexical order and seed baseline platform settings."""
    applied_now: list[str] = []
    migration_files = sorted(settings.migrations_dir.glob("*.sql"))
    with db_transaction(settings.database_path) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS schema_migrations (
                version TEXT PRIMARY KEY,
                applied_at TEXT NOT NULL
            );
            """
        )
        rows = conn.execute("SELECT version FROM schema_migrations").fetchall()
        already_applied = {r["version"] for r in rows}

        for mf in migration_files:
            version = mf.name
            if version in already_applied:
                continue
            sql = mf.read_text(encoding="utf-8")
            conn.executescript(sql)
            conn.execute("PRAGMA foreign_keys = ON;")
            conn.execute(
                "INSERT INTO schema_migrations(version, applied_at) VALUES (?, ?)",
                (version, utc_now_iso()),
            )
            applied_now.append(version)

        defaults = [
            ("inspection_fee_car", str(settings.default_inspection_fee_car), "Default PPI fee for cars (INR)"),
            ("inspection_fee_bike", str(settings.default_inspection_fee_bike), "Default PPI fee for bikes (INR)"),
            ("parts_commission_rate", str(settings.default_parts_commission_rate), "Platform commission rate on parts orders (0-1)"),
            ("inspection_commission_rate", str(settings.default_inspection_commission_rate), "Platform commission rate on inspection fees (0-1)"),
            ("platform_title", settings.app_name, "Configurable prototype display name"),
        ]
        now = utc_now_iso()
        for key, value, desc in defaults:
            conn.execute(
                """
                INSERT OR IGNORE INTO platform_settings(key, value, description, updated_at)
                VALUES (?, ?, ?, ?)
                """,
                (key, value, desc, now),
            )
    return applied_now


def get_setting_float(conn: sqlite3.Connection, key: str, fallback: float) -> float:
    row = conn.execute("SELECT value FROM platform_settings WHERE key = ?", (key,)).fetchone()
    if not row:
        return fallback
    try:
        return float(row["value"])
    except (TypeError, ValueError):
        return fallback
