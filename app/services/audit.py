"""Audit logging, status history tracking, and notification helpers."""

from __future__ import annotations

import json
import sqlite3
from typing import Any

from app.db import utc_now_iso


def record_audit(
    conn: sqlite3.Connection,
    actor_id: int | None,
    actor_role: str | None,
    action: str,
    target_type: str,
    target_id: int | None = None,
    metadata: dict[str, Any] | None = None,
) -> None:
    conn.execute(
        """
        INSERT INTO audit_logs(actor_id, actor_role, action, target_type, target_id, metadata_json, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        (
            actor_id,
            actor_role,
            action,
            target_type,
            target_id,
            json.dumps(metadata or {}, ensure_ascii=True),
            utc_now_iso(),
        ),
    )


def record_status_change(
    conn: sqlite3.Connection,
    entity_type: str,
    entity_id: int,
    old_status: str | None,
    new_status: str,
    changed_by: int | None,
    note: str | None = None,
) -> None:
    conn.execute(
        """
        INSERT INTO status_history(entity_type, entity_id, old_status, new_status, changed_by, note, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        (entity_type, entity_id, old_status, new_status, changed_by, note, utc_now_iso()),
    )


def create_notification(
    conn: sqlite3.Connection,
    user_id: int,
    title: str,
    body: str,
    link_path: str | None = None,
) -> None:
    conn.execute(
        """
        INSERT INTO notifications(user_id, title, body, link_path, is_read, created_at)
        VALUES (?, ?, ?, ?, 0, ?)
        """,
        (user_id, title, body, link_path, utc_now_iso()),
    )
