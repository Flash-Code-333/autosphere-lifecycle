"""In-app communication, simulated masked calling, complaints, and reputation reviews."""

from __future__ import annotations

import sqlite3
from typing import Any, Optional

from fastapi import HTTPException, status

from app.adapters.telephony import SimulatedTelephonyAdapter
from app.db import utc_now_iso
from app.services.audit import create_notification, record_audit


def _require_participant(conn: sqlite3.Connection, conversation_id: int, user: dict) -> sqlite3.Row:
    conv = conn.execute("SELECT * FROM conversations WHERE id = ?", (conversation_id,)).fetchone()
    if not conv:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Conversation not found.")
    if user["id"] not in (conv["participant_a_id"], conv["participant_b_id"]) and "admin" not in user["roles"]:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized to access this conversation.")
    return conv


def start_or_get_conversation(conn: sqlite3.Connection, payload: dict[str, Any], user: dict) -> dict[str, Any]:
    recipient_id = int(payload["recipient_user_id"])
    if recipient_id == user["id"]:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot start a conversation with yourself.")
    rec = conn.execute("SELECT id, full_name FROM users WHERE id = ? AND is_active = 1", (recipient_id,)).fetchone()
    if not rec:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Recipient user not found.")

    a_id, b_id = min(user["id"], recipient_id), max(user["id"], recipient_id)
    ctx_type = payload["context_type"]
    ctx_id = payload.get("context_id")

    existing = conn.execute(
        """
        SELECT * FROM conversations
        WHERE context_type = ? AND COALESCE(context_id, 0) = COALESCE(?, 0)
          AND participant_a_id = ? AND participant_b_id = ?
        LIMIT 1
        """,
        (ctx_type, ctx_id, a_id, b_id),
    ).fetchone()

    now = utc_now_iso()
    if existing:
        conv_id = existing["id"]
    else:
        cur = conn.execute(
            """
            INSERT INTO conversations(context_type, context_id, participant_a_id, participant_b_id, status, created_at, updated_at)
            VALUES (?, ?, ?, ?, 'active', ?, ?)
            """,
            (ctx_type, ctx_id, a_id, b_id, now, now),
        )
        conv_id = cur.lastrowid

    if payload.get("initial_message"):
        conv_row = conn.execute("SELECT * FROM conversations WHERE id = ?", (conv_id,)).fetchone()
        if conv_row["status"] == "blocked":
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="This conversation has been blocked.")
        conn.execute(
            "INSERT INTO messages(conversation_id, sender_id, body, is_simulated_call_event, created_at) VALUES (?, ?, ?, 0, ?)",
            (conv_id, user["id"], payload["initial_message"].strip(), now),
        )
        conn.execute("UPDATE conversations SET updated_at = ? WHERE id = ?", (now, conv_id))
        create_notification(conn, recipient_id, f"New message from {user['full_name']}", payload["initial_message"].strip()[:120], "/messages")

    return get_conversation_detail(conn, conv_id, user)


def get_conversation_detail(conn: sqlite3.Connection, conversation_id: int, user: dict) -> dict[str, Any]:
    conv = dict(_require_participant(conn, conversation_id, user))
    pa = conn.execute("SELECT id, full_name, city FROM users WHERE id = ?", (conv["participant_a_id"],)).fetchone()
    pb = conn.execute("SELECT id, full_name, city FROM users WHERE id = ?", (conv["participant_b_id"],)).fetchone()
    conv["participant_a"] = dict(pa) if pa else None
    conv["participant_b"] = dict(pb) if pb else None

    msgs = []
    for m in conn.execute(
        """
        SELECT m.*, u.full_name AS sender_name, uf.original_name AS attachment_name
        FROM messages m
        JOIN users u ON u.id = m.sender_id
        LEFT JOIN uploaded_files uf ON uf.id = m.attachment_file_id
        WHERE m.conversation_id = ?
        ORDER BY m.created_at ASC, m.id ASC
        """,
        (conversation_id,),
    ).fetchall():
        d = dict(m)
        d["is_simulated_call_event"] = bool(d["is_simulated_call_event"])
        if d.get("attachment_file_id"):
            d["attachment_url"] = f"/api/files/{d['attachment_file_id']}"
        msgs.append(d)

    return {"conversation": conv, "messages": msgs}


def send_message(conn: sqlite3.Connection, conversation_id: int, body: str, attachment_file_id: Optional[int], user: dict) -> dict[str, Any]:
    cleaned_body = body.strip()
    if not cleaned_body:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Message body cannot be empty.")
    conv = _require_participant(conn, conversation_id, user)
    if conv["status"] == "blocked":
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot send messages in a blocked conversation.")
    if user["id"] not in (conv["participant_a_id"], conv["participant_b_id"]):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only conversation participants can post messages.")

    if attachment_file_id is not None:
        f = conn.execute("SELECT owner_id FROM uploaded_files WHERE id = ?", (attachment_file_id,)).fetchone()
        if not f or f["owner_id"] != user["id"]:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Unauthorized message attachment.")
        conn.execute("UPDATE uploaded_files SET visibility = 'chat_attachment' WHERE id = ?", (attachment_file_id,))

    now = utc_now_iso()
    conn.execute(
        """
        INSERT INTO messages(conversation_id, sender_id, body, attachment_file_id, is_simulated_call_event, created_at)
        VALUES (?, ?, ?, ?, 0, ?)
        """,
        (conversation_id, user["id"], cleaned_body, attachment_file_id, now),
    )
    conn.execute("UPDATE conversations SET updated_at = ? WHERE id = ?", (now, conversation_id))
    other_id = conv["participant_b_id"] if user["id"] == conv["participant_a_id"] else conv["participant_a_id"]
    create_notification(conn, other_id, f"Message from {user['full_name']}", cleaned_body[:120], "/messages")
    return get_conversation_detail(conn, conversation_id, user)


def simulate_masked_call(conn: sqlite3.Connection, conversation_id: int, user: dict) -> dict[str, Any]:
    conv = _require_participant(conn, conversation_id, user)
    if conv["status"] == "blocked":
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Calls are disabled on a blocked conversation.")
    if user["id"] not in (conv["participant_a_id"], conv["participant_b_id"]):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only participants can initiate a simulated masked call.")

    callee_id = conv["participant_b_id"] if user["id"] == conv["participant_a_id"] else conv["participant_a_id"]
    session = SimulatedTelephonyAdapter().initiate_masked_call(conversation_id, user["id"], callee_id)

    now = utc_now_iso()
    event_text = (
        f"[SIMULATED MASKED CALL] Session {session.session_ref} via bridge {session.masked_bridge_number}. "
        f"Demo only — no real phone call was placed and personal phone numbers remain hidden."
    )
    conn.execute(
        """
        INSERT INTO messages(conversation_id, sender_id, body, is_simulated_call_event, created_at)
        VALUES (?, ?, ?, 1, ?)
        """,
        (conversation_id, user["id"], event_text, now),
    )
    conn.execute("UPDATE conversations SET updated_at = ? WHERE id = ?", (now, conversation_id))
    record_audit(conn, user["id"], user["roles"][0], "simulated_masked_call", "conversation", conversation_id, {"session_ref": session.session_ref})

    detail = get_conversation_detail(conn, conversation_id, user)
    detail["simulated_call"] = {
        "session_ref": session.session_ref,
        "masked_bridge_number": session.masked_bridge_number,
        "is_simulated": session.is_simulated,
        "status": session.status,
        "disclaimer": session.disclaimer,
    }
    return detail
