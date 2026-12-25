"""Dual-backend database connection manager (Supabase PostgreSQL + SQLite fallback), migration runner, and settings seeding."""

from __future__ import annotations

import logging
import re
import sqlite3
import threading
import time
from contextlib import contextmanager
from datetime import date, datetime, timezone
from decimal import Decimal
from pathlib import Path
from typing import Any, Iterator, Optional, Sequence, Union

from app.config import Settings

logger = logging.getLogger("autosphere.db")

try:
    import psycopg2
    import psycopg2.extras
    import psycopg2.pool
except ImportError:  # pragma: no cover - optional in pure SQLite envs
    psycopg2 = None  # type: ignore[assignment]

_POOL_LOCK = threading.Lock()
_PG_POOLS: dict[str, Any] = {}
_PATH_TO_PG_URL: dict[str, Optional[str]] = {}

_NO_ID_TABLES = {
    "schema_migrations",
    "seller_profiles",
    "dealer_profiles",
    "garage_partner_profiles",
    "inspector_profiles",
    "platform_settings",
    "ai_chat_sessions",
}

_INSERT_RE = re.compile(r"^\s*INSERT\s+INTO\s+(?:public\.)?([a-zA-Z_][a-zA-Z0-9_]*)\b", re.IGNORECASE)
_OR_IGNORE_RE = re.compile(r"^\s*INSERT\s+OR\s+IGNORE\s+INTO\s+", re.IGNORECASE)


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).replace(microsecond=0).isoformat()


def register_database_target(settings: Settings) -> None:
    """Associate settings.database_path with settings.database_url (or None for isolated SQLite)."""
    key = str(settings.database_path.resolve())
    _PATH_TO_PG_URL[key] = settings.database_url


def _resolve_pg_url(target: Union[Path, Settings]) -> Optional[str]:
    if isinstance(target, Settings):
        return target.database_url
    key = str(target.resolve())
    if key in _PATH_TO_PG_URL:
        return _PATH_TO_PG_URL[key]
    return None


def _normalize_pg_value(val: Any) -> Any:
    if isinstance(val, Decimal):
        return float(val)
    if isinstance(val, datetime):
        dt = val if val.tzinfo else val.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc).replace(microsecond=0).isoformat()
    if isinstance(val, date):
        return val.isoformat()
    return val


class _PgRow(dict):
    """Dict-like row compatible with sqlite3.Row indexing and dict(row) conversion."""

    def __init__(self, mapping: dict[str, Any]) -> None:
        super().__init__({k: _normalize_pg_value(v) for k, v in mapping.items()})


def _translate_sql_to_postgres(sql: str) -> tuple[str, bool]:
    """Translate SQLite `?` placeholders and `INSERT OR IGNORE` into PostgreSQL SQL."""
    out: list[str] = []
    in_single = False
    i = 0
    n = len(sql)
    while i < n:
        ch = sql[i]
        if ch == "'":
            out.append(ch)
            if in_single and i + 1 < n and sql[i + 1] == "'":
                out.append("'")
                i += 2
                continue
            in_single = not in_single
        elif ch == "?" and not in_single:
            out.append("%s")
        else:
            out.append(ch)
        i += 1

    translated = "".join(out).strip()
    is_or_ignore = bool(_OR_IGNORE_RE.match(translated))
    if is_or_ignore:
        translated = _OR_IGNORE_RE.sub("INSERT INTO ", translated, count=1)
        if "ON CONFLICT" not in translated.upper():
            translated = f"{translated.rstrip(';')} ON CONFLICT DO NOTHING"

    expects_id = False
    m = _INSERT_RE.match(translated)
    if m and "RETURNING" not in translated.upper():
        table_name = m.group(1).lower()
        if table_name not in _NO_ID_TABLES:
            translated = f"{translated.rstrip(';')} RETURNING id"
            expects_id = True

    return translated, expects_id


class _PgCursor:
    def __init__(
        self,
        raw_cursor: Any,
        lastrowid: Optional[int] = None,
        prefetched_rows: Optional[list[_PgRow]] = None,
        rowcount: int = 0,
    ) -> None:
        self._cur = raw_cursor
        self.lastrowid = lastrowid
        self._prefetched = prefetched_rows
        self.rowcount = rowcount

    def fetchone(self) -> Optional[_PgRow]:
        if self._prefetched is not None:
            return self._prefetched[0] if self._prefetched else None
        row = self._cur.fetchone()
        return _PgRow(dict(row)) if row is not None else None

    def fetchall(self) -> list[_PgRow]:
        if self._prefetched is not None:
            return list(self._prefetched)
        return [_PgRow(dict(r)) for r in self._cur.fetchall()]


class _PgConnection:
    """Thin SQLite-compatible wrapper over a pooled psycopg2 connection."""

    def __init__(self, pool: Any, raw_conn: Any) -> None:
        self._pool = pool
        self._conn = raw_conn
        self._closed = False

    def execute(self, sql: str, params: Sequence[Any] = ()) -> _PgCursor:
        translated, expects_id = _translate_sql_to_postgres(sql)
        t0 = time.perf_counter()
        cur = self._conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor)
        try:
            cur.execute(translated, tuple(params) if params else None)
        except Exception as exc:
            elapsed_ms = (time.perf_counter() - t0) * 1000.0
            logger.error("PostgreSQL query failed (%.1f ms): %s | error=%s", elapsed_ms, translated.split("\n", 1)[0][:120], type(exc).__name__)
            raise
        elapsed_ms = (time.perf_counter() - t0) * 1000.0
        if elapsed_ms >= 250.0:
            logger.warning("Slow PostgreSQL query (%.1f ms): %s", elapsed_ms, translated.split("\n", 1)[0][:120])
        last_id: Optional[int] = None
        if expects_id:
            rows = cur.fetchall()
            rc = cur.rowcount
            if rows:
                last_id = int(rows[-1]["id"])
            cur.close()
            return _PgCursor(cur, lastrowid=last_id, prefetched_rows=[_PgRow(dict(r)) for r in rows], rowcount=rc)
        return _PgCursor(cur, lastrowid=None, rowcount=cur.rowcount)

    def executescript(self, sql_script: str) -> None:
        cur = self._conn.cursor()
        cur.execute(sql_script)
        cur.close()

    def commit(self) -> None:
        self._conn.commit()

    def rollback(self) -> None:
        self._conn.rollback()

    def close(self) -> None:
        if not self._closed:
            self._closed = True
            broken = bool(getattr(self._conn, "closed", 0))
            if not broken:
                try:
                    self._conn.rollback()
                except Exception:
                    broken = True
            try:
                self._pool.putconn(self._conn, close=broken)
            except TypeError:
                self._pool.putconn(self._conn)


def _get_pg_pool(database_url: str) -> Any:
    if psycopg2 is None:
        raise RuntimeError("psycopg2-binary is required when DATABASE_URL is configured.")
    with _POOL_LOCK:
        pool = _PG_POOLS.get(database_url)
        if pool is None:
            dsn = database_url
            if ("supabase.co" in dsn or "supabase.com" in dsn) and "sslmode=" not in dsn:
                sep = "&" if "?" in dsn else "?"
                dsn = f"{dsn}{sep}sslmode=require"
            pool = psycopg2.pool.ThreadedConnectionPool(
                minconn=1,
                maxconn=15,
                dsn=dsn,
                connect_timeout=10,
                keepalives=1,
                keepalives_idle=30,
                keepalives_interval=10,
                keepalives_count=5,
            )
            _PG_POOLS[database_url] = pool
            logger.info("Initialized Supabase PostgreSQL connection pool (maxconn=15, sslmode=require)")
        return pool


def _acquire_healthy_pg_conn(pool: Any) -> Any:
    """Checkout a pooled PostgreSQL connection, replacing stale connections dropped by PgBouncer."""
    raw_conn = pool.getconn()
    try:
        if getattr(raw_conn, "closed", 0):
            raise RuntimeError("Pooled connection is closed")
        with raw_conn.cursor() as cur:
            cur.execute("SELECT 1")
        raw_conn.rollback()
        return raw_conn
    except Exception as exc:
        logger.warning("Discarding stale PostgreSQL connection (%s) and reconnecting", type(exc).__name__)
        try:
            pool.putconn(raw_conn, close=True)
        except Exception:
            pass
        return pool.getconn()


def get_connection(target: Union[Path, Settings]) -> Any:
    pg_url = _resolve_pg_url(target)
    if pg_url:
        pool = _get_pg_pool(pg_url)
        raw_conn = _acquire_healthy_pg_conn(pool)
        return _PgConnection(pool, raw_conn)

    db_path = target.database_path if isinstance(target, Settings) else target
    conn = sqlite3.connect(str(db_path), timeout=30.0, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    conn.execute("PRAGMA journal_mode = WAL;")
    return conn


@contextmanager
def db_transaction(target: Union[Path, Settings], immediate: bool = False) -> Iterator[Any]:
    conn = get_connection(target)
    try:
        if immediate and isinstance(conn, sqlite3.Connection):
            conn.execute("BEGIN IMMEDIATE")
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def _seed_default_settings(conn: Any, settings: Settings) -> None:
    defaults = [
        ("inspection_fee_bike", str(settings.default_inspection_fee_bike), "Default PPI fee for motorcycles (INR)"),
        ("parts_commission_rate", str(settings.default_parts_commission_rate), "Platform commission rate on parts orders (0-1)"),
        ("inspection_commission_rate", str(settings.default_inspection_commission_rate), "Platform commission rate on inspection fees (0-1)"),
        ("platform_title", settings.app_name, "Configurable platform display name"),
    ]
    now = utc_now_iso()
    for key, value, desc in defaults:
        conn.execute(
            """
            INSERT INTO platform_settings(key, value, description, updated_at)
            VALUES (?, ?, ?, ?)
            ON CONFLICT (key) DO NOTHING
            """,
            (key, value, desc, now),
        )


def run_migrations(settings: Settings) -> list[str]:
    """Apply pending SQL migrations in lexical order and seed baseline platform settings."""
    register_database_target(settings)
    applied_now: list[str] = []

    if settings.is_postgres:
        migration_files = sorted(settings.pg_migrations_dir.glob("*.sql")) if settings.pg_migrations_dir.is_dir() else []
        with db_transaction(settings) as conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS schema_migrations (
                    version TEXT PRIMARY KEY,
                    applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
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
                conn.execute(
                    "INSERT INTO schema_migrations(version, applied_at) VALUES (?, ?) ON CONFLICT (version) DO NOTHING",
                    (version, utc_now_iso()),
                )
                applied_now.append(version)
            _seed_default_settings(conn, settings)
        return applied_now

    migration_files = sorted(settings.migrations_dir.glob("*.sql"))
    with db_transaction(settings) as conn:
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

        _seed_default_settings(conn, settings)
    return applied_now


def get_setting_float(conn: Any, key: str, fallback: float) -> float:
    row = conn.execute("SELECT value FROM platform_settings WHERE key = ?", (key,)).fetchone()
    if not row:
        return fallback
    try:
        return float(row["value"])
    except (TypeError, ValueError):
        return fallback


def check_database_health(settings: Settings) -> dict[str, Any]:
    """Verify live database connectivity for readiness/health probes."""
    t0 = time.perf_counter()
    conn = get_connection(settings)
    try:
        conn.execute("SELECT 1 AS ok").fetchone()
        latency_ms = round((time.perf_counter() - t0) * 1000.0, 2)
        backend = "supabase_postgres" if settings.is_postgres else "sqlite"
        logger.info("DB health check ok: backend=%s latency_ms=%.2f", backend, latency_ms)
        return {"connected": True, "backend": backend, "latency_ms": latency_ms}
    finally:
        conn.close()
