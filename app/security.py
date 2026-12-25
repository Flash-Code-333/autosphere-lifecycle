"""Authentication, bcrypt password hashing, JWT session handling, and RBAC dependencies."""

from __future__ import annotations

import re
from datetime import datetime, timedelta, timezone
from typing import Any, Callable, Optional

import bcrypt
import jwt
from fastapi import Depends, HTTPException, Request, status

from app.config import Settings
from app.db import get_connection
from app.services.cache import cache_get, cache_set, db_cache_scope

SESSION_COOKIE_NAME = "autosphere_session"

ALL_ROLES = {
    "customer",
    "individual_seller",
    "dealer",
    "parts_seller",
    "inspector",
    "garage_partner",
    "admin",
}

SELF_REGISTER_ROLES = {
    "customer",
    "individual_seller",
    "dealer",
    "parts_seller",
    "garage_partner",
}


def hash_password(password: str) -> str:
    pw_bytes = password.encode("utf-8")
    return bcrypt.hashpw(pw_bytes, bcrypt.gensalt()).decode("utf-8")


def verify_password(password: str, password_hash: str) -> bool:
    try:
        return bcrypt.checkpw(password.encode("utf-8"), password_hash.encode("utf-8"))
    except (ValueError, TypeError):
        return False


def mask_phone(raw_phone: Optional[str]) -> Optional[str]:
    if not raw_phone:
        return None
    digits = re.sub(r"\D", "", raw_phone)
    if len(digits) < 6:
        return "****"
    return f"***-***-{digits[-4:]}"


def create_session_token(user_id: int, settings: Settings) -> str:
    now = datetime.now(timezone.utc)
    payload = {
        "sub": str(user_id),
        "iat": int(now.timestamp()),
        "exp": int((now + timedelta(hours=settings.session_ttl_hours)).timestamp()),
    }
    return jwt.encode(payload, settings.secret_key, algorithm="HS256")


def decode_session_token(token: str, settings: Settings) -> Optional[int]:
    try:
        payload = jwt.decode(token, settings.secret_key, algorithms=["HS256"])
        sub = payload.get("sub")
        return int(sub) if sub is not None else None
    except (jwt.PyJWTError, ValueError, TypeError):
        return None


def get_settings(request: Request) -> Settings:
    return request.app.state.settings


def fetch_user_with_roles(conn, user_id: int) -> Optional[dict[str, Any]]:
    user = conn.execute(
        """
        SELECT id, email, full_name, phone_masked, city, state, is_active, is_demo, created_at, updated_at
        FROM users WHERE id = ?
        """,
        (user_id,),
    ).fetchone()
    if not user:
        return None
    roles_rows = conn.execute(
        "SELECT role FROM user_roles WHERE user_id = ? ORDER BY role",
        (user_id,),
    ).fetchall()
    roles = [r["role"] for r in roles_rows]
    ver_rows = conn.execute(
        """
        SELECT badge_type, status, reviewed_at
        FROM verification_records
        WHERE user_id = ? AND status = 'approved'
        ORDER BY reviewed_at DESC
        """,
        (user_id,),
    ).fetchall()
    badges = sorted({r["badge_type"] for r in ver_rows})
    return {
        "id": user["id"],
        "email": user["email"],
        "full_name": user["full_name"],
        "phone_masked": user["phone_masked"],
        "city": user["city"],
        "state": user["state"],
        "is_active": bool(user["is_active"]),
        "is_demo": bool(user["is_demo"]),
        "roles": roles,
        "verified_badges": badges,
        "created_at": user["created_at"],
    }


def _extract_token(request: Request) -> Optional[str]:
    cookie_token = request.cookies.get(SESSION_COOKIE_NAME)
    if cookie_token:
        return cookie_token
    auth_header = request.headers.get("Authorization", "")
    if auth_header.lower().startswith("bearer "):
        return auth_header[7:].strip()
    return None


def get_current_user_optional(request: Request, settings: Settings = Depends(get_settings)) -> Optional[dict[str, Any]]:
    token = _extract_token(request)
    if not token:
        return None
    user_id = decode_session_token(token, settings)
    if not user_id:
        return None
    cache_key = f"{db_cache_scope(settings.database_path)}:auth_user:{user_id}"
    cached = cache_get(cache_key)
    if cached is not None:
        return cached
    conn = get_connection(settings.database_path)
    try:
        user = fetch_user_with_roles(conn, user_id)
        if not user or not user["is_active"]:
            return None
        return cache_set(cache_key, user, ttl_seconds=15.0)
    finally:
        conn.close()


def get_current_user(user: Optional[dict[str, Any]] = Depends(get_current_user_optional)) -> dict[str, Any]:
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required. Please sign in.",
        )
    return user


def require_roles(*allowed_roles: str) -> Callable[..., dict[str, Any]]:
    allowed = set(allowed_roles)

    def _checker(user: dict[str, Any] = Depends(get_current_user)) -> dict[str, Any]:
        user_roles = set(user.get("roles", []))
        if not user_roles.intersection(allowed):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Permission denied. Required role: {', '.join(sorted(allowed))}.",
            )
        return user

    return _checker
