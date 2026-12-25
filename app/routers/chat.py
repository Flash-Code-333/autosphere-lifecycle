"""Groq-powered AI assistant chat endpoints (streaming & standard JSON + session history)."""

from __future__ import annotations

from typing import Optional
from fastapi import APIRouter, Depends, Request
from fastapi.responses import StreamingResponse

from app.config import Settings
from app.db import db_transaction, get_connection
from app.schemas import ChatRequest
from app.security import get_current_user, get_current_user_optional, get_settings
from app.services.chatbot import (
    call_groq_chat,
    delete_chat_session,
    enforce_chat_rate_limit,
    ensure_chat_session,
    get_chat_session_detail,
    list_chat_sessions,
    save_chat_exchange,
    stream_groq_chat,
)

router = APIRouter(prefix="/api/chat", tags=["ai-chat"])


@router.get("/status")
def chat_status(settings: Settings = Depends(get_settings)):
    return {
        "available": bool(settings.groq_api_key),
        "model": settings.groq_model,
    }


@router.post("")
def chat_completion(
    payload: ChatRequest,
    request: Request,
    user: Optional[dict] = Depends(get_current_user_optional),
    settings: Settings = Depends(get_settings),
):
    client_host = request.client.host if request.client else "local"
    rate_key = f"user:{user['id']}" if user else f"ip:{client_host}"
    enforce_chat_rate_limit(rate_key, settings.groq_rate_limit_per_min)

    formatted = [{"role": m.role, "content": m.content} for m in payload.messages]
    last_user_text = formatted[-1]["content"]

    if payload.stream:
        if user is not None and payload.conversationId:
            conn = get_connection(settings.database_path)
            try:
                ensure_chat_session(conn, user["id"], payload.conversationId, last_user_text)
            finally:
                conn.close()
        return StreamingResponse(
            stream_groq_chat(
                settings=settings,
                messages=formatted,
                user=user,
                session_id=payload.conversationId,
                last_user_text=last_user_text,
                mode=payload.mode,
            ),
            media_type="text/event-stream",
            headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
        )

    reply = call_groq_chat(settings, formatted, mode=payload.mode)
    session_id = payload.conversationId
    if user is not None:
        with db_transaction(settings.database_path) as conn:
            session_id = ensure_chat_session(conn, user["id"], session_id, last_user_text)
            save_chat_exchange(conn, session_id, last_user_text, reply)

    return {"reply": reply, "conversationId": session_id}


@router.get("/sessions")
def get_sessions(
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        return {"sessions": list_chat_sessions(conn, user["id"])}
    finally:
        conn.close()


@router.get("/sessions/{session_id}")
def get_session(
    session_id: str,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        return get_chat_session_detail(conn, session_id, user["id"])
    finally:
        conn.close()


@router.delete("/sessions/{session_id}")
def remove_session(
    session_id: str,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        delete_chat_session(conn, session_id, user["id"])
    return {"deleted": True}
