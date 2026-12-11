"""Authentication, profile management, verification submissions, and user notifications."""

from __future__ import annotations

import json
import sqlite3
from fastapi import APIRouter, Depends, HTTPException, Response, status

from app.config import Settings
from app.db import db_transaction, get_connection, utc_now_iso
from app.schemas import (
    LoginRequest,
    ProfileUpdateRequest,
    RegisterRequest,
    VerificationSubmitRequest,
)
from app.security import (
    SELF_REGISTER_ROLES,
    SESSION_COOKIE_NAME,
    create_session_token,
    fetch_user_with_roles,
    get_current_user,
    get_settings,
    hash_password,
    mask_phone,
    verify_password,
)
from app.services.audit import record_audit

router = APIRouter(prefix="/api/auth", tags=["auth"])


def _set_auth_cookie(response: Response, token: str, settings: Settings) -> None:
    response.set_cookie(
        key=SESSION_COOKIE_NAME,
        value=token,
        httponly=True,
        samesite="lax",
        secure=settings.cookie_secure,
        max_age=settings.session_ttl_hours * 3600,
        path="/",
    )


@router.post("/register", status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest, response: Response, settings: Settings = Depends(get_settings)):
    if payload.role not in SELF_REGISTER_ROLES:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Role cannot be self-assigned.")
    now = utc_now_iso()
    pw_hash = hash_password(payload.password)
    masked_phone = mask_phone(payload.phone)

    with db_transaction(settings.database_path) as conn:
        existing = conn.execute("SELECT id FROM users WHERE email = ?", (payload.email,)).fetchone()
        if existing:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="An account with this email already exists.")
        cur = conn.execute(
            """
            INSERT INTO users(email, full_name, phone_masked, city, state, password_hash, is_active, is_demo, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, 1, 0, ?, ?)
            """,
            (payload.email, payload.full_name.strip(), masked_phone, payload.city, payload.state, pw_hash, now, now),
        )
        user_id = cur.lastrowid
        # Every registered user receives baseline customer capability plus requested role
        roles_to_add = ["customer"]
        if payload.role != "customer":
            roles_to_add.append(payload.role)
        for r in roles_to_add:
            conn.execute(
                "INSERT INTO user_roles(user_id, role, created_at) VALUES (?, ?, ?)",
                (user_id, r, now),
            )

        if payload.role in ("individual_seller", "dealer"):
            conn.execute(
                """
                INSERT INTO seller_profiles(user_id, seller_type, bio, city, state, updated_at)
                VALUES (?, ?, '', ?, ?, ?)
                """,
                (user_id, payload.role, payload.city, payload.state, now),
            )
        if payload.role == "dealer":
            conn.execute(
                """
                INSERT INTO dealer_profiles(user_id, business_name, city, state, authorized_rep, updated_at)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (
                    user_id,
                    (payload.business_name or f"{payload.full_name.strip()} Motors").strip(),
                    payload.city,
                    payload.state,
                    payload.full_name.strip(),
                    now,
                ),
            )
        if payload.role == "garage_partner":
            conn.execute(
                """
                INSERT INTO garage_partner_profiles(user_id, workshop_name, capabilities_json, service_areas_json, city, state, updated_at)
                VALUES (?, ?, '["general_ppi","brakes","engine_diagnostics"]', ?, ?, ?, ?)
                """,
                (
                    user_id,
                    (payload.workshop_name or f"{payload.full_name.strip()} Auto Care").strip(),
                    json.dumps([payload.city] if payload.city else []),
                    payload.city,
                    payload.state,
                    now,
                ),
            )

        record_audit(conn, user_id, payload.role, "user_registered", "user", user_id, {"role": payload.role})
        user = fetch_user_with_roles(conn, user_id)

    token = create_session_token(user["id"], settings)
    _set_auth_cookie(response, token, settings)
    return {"user": user, "access_token": token, "token_type": "bearer"}


@router.post("/login")
def login(payload: LoginRequest, response: Response, settings: Settings = Depends(get_settings)):
    conn = get_connection(settings.database_path)
    try:
        row = conn.execute(
            "SELECT id, password_hash, is_active FROM users WHERE LOWER(email) = LOWER(?)",
            (payload.email,),
        ).fetchone()
        if not row or not verify_password(payload.password, row["password_hash"]):
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password.")
        if not row["is_active"]:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="This account is currently deactivated.")
        user = fetch_user_with_roles(conn, row["id"])
    finally:
        conn.close()

    token = create_session_token(user["id"], settings)
    _set_auth_cookie(response, token, settings)
    return {"user": user, "access_token": token, "token_type": "bearer"}


@router.post("/logout")
def logout(response: Response):
    response.delete_cookie(SESSION_COOKIE_NAME, path="/")
    return {"message": "Signed out."}


@router.get("/me")
def get_me(user: dict = Depends(get_current_user), settings: Settings = Depends(get_settings)):
    conn = get_connection(settings.database_path)
    try:
        seller_profile = conn.execute(
            "SELECT * FROM seller_profiles WHERE user_id = ?", (user["id"],)
        ).fetchone()
        dealer_profile = conn.execute(
            "SELECT * FROM dealer_profiles WHERE user_id = ?", (user["id"],)
        ).fetchone()
        garage_profile = conn.execute(
            "SELECT * FROM garage_partner_profiles WHERE user_id = ?", (user["id"],)
        ).fetchone()
        inspector_profile = conn.execute(
            "SELECT * FROM inspector_profiles WHERE user_id = ?", (user["id"],)
        ).fetchone()
        unread_count = conn.execute(
            "SELECT COUNT(*) AS cnt FROM notifications WHERE user_id = ? AND is_read = 0",
            (user["id"],),
        ).fetchone()["cnt"]
        verifications = [
            dict(r)
            for r in conn.execute(
                "SELECT * FROM verification_records WHERE user_id = ? ORDER BY created_at DESC",
                (user["id"],),
            ).fetchall()
        ]
        return {
            "user": user,
            "profiles": {
                "seller": dict(seller_profile) if seller_profile else None,
                "dealer": dict(dealer_profile) if dealer_profile else None,
                "garage_partner": dict(garage_profile) if garage_profile else None,
                "inspector": dict(inspector_profile) if inspector_profile else None,
            },
            "verifications": verifications,
            "unread_notifications": unread_count,
        }
    finally:
        conn.close()


@router.put("/profile")
def update_profile(
    payload: ProfileUpdateRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    now = utc_now_iso()
    masked = mask_phone(payload.phone) if payload.phone else None
    roles = set(user["roles"])

    with db_transaction(settings.database_path) as conn:
        conn.execute(
            """
            UPDATE users
            SET full_name = ?, phone_masked = COALESCE(?, phone_masked), city = ?, state = ?, updated_at = ?
            WHERE id = ?
            """,
            (payload.full_name.strip(), masked, payload.city, payload.state, now, user["id"]),
        )
        if roles.intersection({"individual_seller", "dealer"}):
            stype = "dealer" if "dealer" in roles else "individual_seller"
            conn.execute(
                """
                INSERT INTO seller_profiles(user_id, seller_type, bio, city, state, updated_at)
                VALUES (?, ?, ?, ?, ?, ?)
                ON CONFLICT(user_id) DO UPDATE SET
                    bio = COALESCE(excluded.bio, seller_profiles.bio),
                    city = COALESCE(excluded.city, seller_profiles.city),
                    state = COALESCE(excluded.state, seller_profiles.state),
                    updated_at = excluded.updated_at
                """,
                (user["id"], stype, payload.bio, payload.city, payload.state, now),
            )
        if "dealer" in roles and (payload.business_name or payload.gstin_ref or payload.address or payload.authorized_rep):
            conn.execute(
                """
                INSERT INTO dealer_profiles(user_id, business_name, gstin_ref, address, authorized_rep, city, state, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(user_id) DO UPDATE SET
                    business_name = COALESCE(excluded.business_name, dealer_profiles.business_name),
                    gstin_ref = COALESCE(excluded.gstin_ref, dealer_profiles.gstin_ref),
                    address = COALESCE(excluded.address, dealer_profiles.address),
                    authorized_rep = COALESCE(excluded.authorized_rep, dealer_profiles.authorized_rep),
                    city = COALESCE(excluded.city, dealer_profiles.city),
                    state = COALESCE(excluded.state, dealer_profiles.state),
                    updated_at = excluded.updated_at
                """,
                (
                    user["id"],
                    payload.business_name or "Registered Dealer",
                    payload.gstin_ref,
                    payload.address,
                    payload.authorized_rep,
                    payload.city,
                    payload.state,
                    now,
                ),
            )
        if "garage_partner" in roles:
            caps_json = json.dumps(payload.capabilities) if payload.capabilities is not None else None
            areas_json = json.dumps(payload.service_areas) if payload.service_areas is not None else None
            conn.execute(
                """
                INSERT INTO garage_partner_profiles(
                    user_id, workshop_name, capabilities_json, service_areas_json, availability_status, city, state, updated_at
                )
                VALUES (?, ?, COALESCE(?, '[]'), COALESCE(?, '[]'), COALESCE(?, 'available'), ?, ?, ?)
                ON CONFLICT(user_id) DO UPDATE SET
                    workshop_name = COALESCE(excluded.workshop_name, garage_partner_profiles.workshop_name),
                    capabilities_json = COALESCE(?, garage_partner_profiles.capabilities_json),
                    service_areas_json = COALESCE(?, garage_partner_profiles.service_areas_json),
                    availability_status = COALESCE(?, garage_partner_profiles.availability_status),
                    city = COALESCE(excluded.city, garage_partner_profiles.city),
                    state = COALESCE(excluded.state, garage_partner_profiles.state),
                    updated_at = excluded.updated_at
                """,
                (
                    user["id"],
                    payload.workshop_name or f"{payload.full_name} Workshop",
                    caps_json,
                    areas_json,
                    payload.availability_status,
                    payload.city,
                    payload.state,
                    now,
                    caps_json,
                    areas_json,
                    payload.availability_status,
                ),
            )
        if "inspector" in roles and (payload.availability_status or payload.service_areas or payload.capabilities):
            caps_json = json.dumps(payload.capabilities) if payload.capabilities is not None else None
            areas_json = json.dumps(payload.service_areas) if payload.service_areas is not None else None
            conn.execute(
                """
                UPDATE inspector_profiles
                SET specializations_json = COALESCE(?, specializations_json),
                    service_areas_json = COALESCE(?, service_areas_json),
                    availability_status = COALESCE(?, availability_status),
                    city = COALESCE(?, city),
                    updated_at = ?
                WHERE user_id = ?
                """,
                (caps_json, areas_json, payload.availability_status, payload.city, now, user["id"]),
            )

        updated = fetch_user_with_roles(conn, user["id"])
    return {"user": updated}


@router.post("/verifications", status_code=status.HTTP_201_CREATED)
def submit_verification(
    payload: VerificationSubmitRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    now = utc_now_iso()
    with db_transaction(settings.database_path) as conn:
        if payload.evidence_file_id is not None:
            f = conn.execute(
                "SELECT id, owner_id FROM uploaded_files WHERE id = ?",
                (payload.evidence_file_id,),
            ).fetchone()
            if not f or f["owner_id"] != user["id"]:
                raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Invalid or unauthorized evidence file.")

        cur = conn.execute(
            """
            INSERT INTO verification_records(
                user_id, badge_type, status, evidence_note, evidence_file_id, created_at
            )
            VALUES (?, ?, 'pending', ?, ?, ?)
            """,
            (user["id"], payload.badge_type, payload.evidence_note.strip(), payload.evidence_file_id, now),
        )
        ver_id = cur.lastrowid
        record_audit(conn, user["id"], user["roles"][0], "verification_submitted", "verification", ver_id, {"badge_type": payload.badge_type})
        row = conn.execute("SELECT * FROM verification_records WHERE id = ?", (ver_id,)).fetchone()
    return {"verification": dict(row)}


@router.get("/verifications")
def list_my_verifications(user: dict = Depends(get_current_user), settings: Settings = Depends(get_settings)):
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            "SELECT * FROM verification_records WHERE user_id = ? ORDER BY created_at DESC",
            (user["id"],),
        ).fetchall()
        return {"verifications": [dict(r) for r in rows]}
    finally:
        conn.close()


@router.get("/notifications")
def list_notifications(user: dict = Depends(get_current_user), settings: Settings = Depends(get_settings)):
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            "SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50",
            (user["id"],),
        ).fetchall()
        return {"notifications": [dict(r) for r in rows]}
    finally:
        conn.close()


@router.post("/notifications/{notif_id}/read")
def mark_notification_read(
    notif_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        row = conn.execute("SELECT user_id FROM notifications WHERE id = ?", (notif_id,)).fetchone()
        if not row or row["user_id"] != user["id"]:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Notification not found.")
        conn.execute("UPDATE notifications SET is_read = 1 WHERE id = ?", (notif_id,))
    return {"ok": True}


@router.get("/demo-accounts")
def list_demo_accounts(settings: Settings = Depends(get_settings)):
    """Returns non-secret metadata (emails & roles only, never passwords) for clearly labelled demo prototype accounts."""
    if settings.app_env != "development" or not settings.enable_demo_role_hint:
        return {"enabled": False, "accounts": []}
    conn = get_connection(settings.database_path)
    try:
        users = conn.execute(
            "SELECT id, email, full_name, city FROM users WHERE is_demo = 1 AND is_active = 1 ORDER BY id"
        ).fetchall()
        accounts = []
        for u in users:
            roles = [
                r["role"]
                for r in conn.execute("SELECT role FROM user_roles WHERE user_id = ? ORDER BY role", (u["id"],)).fetchall()
            ]
            accounts.append(
                {
                    "email": u["email"],
                    "full_name": u["full_name"],
                    "city": u["city"],
                    "roles": roles,
                }
            )
        return {"enabled": True, "accounts": accounts}
    finally:
        conn.close()
