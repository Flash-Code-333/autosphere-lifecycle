"""Messaging, simulated masked calling, blocking, complaints, and reviews endpoints."""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status

from app.config import Settings
from app.db import db_transaction, get_connection, utc_now_iso
from app.schemas import ComplaintCreateRequest, ConversationStartRequest, MessageSendRequest, ReviewCreateRequest
from app.security import get_current_user, get_settings
from app.services.audit import record_audit
from app.services.communication import (
    _require_participant,
    get_conversation_detail,
    send_message,
    simulate_masked_call,
    start_or_get_conversation,
)

router = APIRouter(prefix="/api", tags=["communication"])


@router.get("/conversations")
def list_conversations(user: dict = Depends(get_current_user), settings: Settings = Depends(get_settings)):
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            """
            SELECT c.*,
                   ua.full_name AS participant_a_name,
                   ub.full_name AS participant_b_name,
                   (SELECT body FROM messages m WHERE m.conversation_id = c.id ORDER BY m.id DESC LIMIT 1) AS last_message
            FROM conversations c
            JOIN users ua ON ua.id = c.participant_a_id
            JOIN users ub ON ub.id = c.participant_b_id
            WHERE c.participant_a_id = ? OR c.participant_b_id = ?
            ORDER BY c.updated_at DESC
            """,
            (user["id"], user["id"]),
        ).fetchall()
        return {"conversations": [dict(r) for r in rows]}
    finally:
        conn.close()


@router.post("/conversations", status_code=status.HTTP_201_CREATED)
def start_conversation(
    payload: ConversationStartRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return start_or_get_conversation(conn, payload.model_dump(), user)


@router.get("/conversations/{conversation_id}")
def get_conversation(
    conversation_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        return get_conversation_detail(conn, conversation_id, user)
    finally:
        conn.close()


@router.post("/conversations/{conversation_id}/messages", status_code=status.HTTP_201_CREATED)
def post_message(
    conversation_id: int,
    payload: MessageSendRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return send_message(conn, conversation_id, payload.body, payload.attachment_file_id, user)


@router.post("/conversations/{conversation_id}/simulate-call")
def trigger_simulated_call(
    conversation_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return simulate_masked_call(conn, conversation_id, user)


@router.post("/conversations/{conversation_id}/block")
def toggle_block_conversation(
    conversation_id: int,
    block: bool = True,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        conv = _require_participant(conn, conversation_id, user)
        if (
            block
            and conv["status"] == "blocked"
            and conv["blocked_by"] not in (None, user["id"])
            and "admin" not in user["roles"]
        ):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Only the user who blocked or admin can change this block.",
            )
        if not block and conv["blocked_by"] and conv["blocked_by"] != user["id"] and "admin" not in user["roles"]:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only the user who blocked or admin can unblock.")
        new_status = "blocked" if block else "active"
        conn.execute(
            "UPDATE conversations SET status = ?, blocked_by = ?, updated_at = ? WHERE id = ?",
            (new_status, user["id"] if block else None, utc_now_iso(), conversation_id),
        )
        record_audit(conn, user["id"], user["roles"][0], "conversation_block_toggled", "conversation", conversation_id, {"blocked": block})
        return get_conversation_detail(conn, conversation_id, user)


@router.post("/complaints", status_code=status.HTTP_201_CREATED)
def file_complaint(
    payload: ComplaintCreateRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    now = utc_now_iso()
    with db_transaction(settings.database_path) as conn:
        cur = conn.execute(
            """
            INSERT INTO complaints(reporter_id, target_type, target_id, reason, details, status, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, 'open', ?, ?)
            """,
            (user["id"], payload.target_type, payload.target_id, payload.reason.strip(), payload.details.strip(), now, now),
        )
        cid = cur.lastrowid
        record_audit(conn, user["id"], user["roles"][0], "complaint_filed", "complaint", cid, {"target_type": payload.target_type, "target_id": payload.target_id})
        row = conn.execute("SELECT * FROM complaints WHERE id = ?", (cid,)).fetchone()
    return {"complaint": dict(row)}


@router.post("/reviews", status_code=status.HTTP_201_CREATED)
def submit_review(
    payload: ReviewCreateRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    if payload.target_user_id == user["id"]:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot review yourself.")
    now = utc_now_iso()
    with db_transaction(settings.database_path) as conn:
        target = conn.execute("SELECT id FROM users WHERE id = ?", (payload.target_user_id,)).fetchone()
        if not target:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Target user not found.")
        if payload.order_id is not None:
            ord_row = conn.execute(
                "SELECT buyer_id, seller_id FROM orders WHERE id = ?",
                (payload.order_id,),
            ).fetchone()
            if not ord_row:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Referenced order not found.")
            valid_pair = (
                (ord_row["buyer_id"] == user["id"] and ord_row["seller_id"] == payload.target_user_id)
                or (ord_row["seller_id"] == user["id"] and ord_row["buyer_id"] == payload.target_user_id)
            )
            if not valid_pair and "admin" not in user["roles"]:
                raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized to review this order.")
        cur = conn.execute(
            """
            INSERT INTO reviews(reviewer_id, target_user_id, order_id, rating, accuracy_score, delivery_score, comment, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                user["id"],
                payload.target_user_id,
                payload.order_id,
                payload.rating,
                payload.accuracy_score,
                payload.delivery_score,
                payload.comment,
                now,
            ),
        )
        rid = cur.lastrowid
        agg = conn.execute(
            "SELECT COUNT(*) AS cnt, COALESCE(AVG(rating), 0) AS avg_r FROM reviews WHERE target_user_id = ?",
            (payload.target_user_id,),
        ).fetchone()
        conn.execute(
            "UPDATE seller_profiles SET rating_avg = ?, rating_count = ?, updated_at = ? WHERE user_id = ?",
            (round(float(agg["avg_r"]), 2), int(agg["cnt"]), now, payload.target_user_id),
        )
        row = conn.execute("SELECT * FROM reviews WHERE id = ?", (rid,)).fetchone()
    return {"review": dict(row)}
