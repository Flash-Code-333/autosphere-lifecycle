"""Admin dashboard APIs: RBAC user/role management, verification, listing/inspection oversight, settings & audits."""

from __future__ import annotations

import json
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status

from app.config import Settings
from app.db import db_transaction, get_connection, utc_now_iso
from app.schemas import (
    AdminComplaintResolveRequest,
    AdminRoleUpdateRequest,
    AdminSettingsUpdateRequest,
    AdminVerificationDecisionRequest,
)
from app.security import get_settings, require_roles
from app.services.audit import create_notification, record_audit, record_status_change
from app.services.cache import cache_invalidate_prefix, db_cache_scope
from app.services.marketplace import search_listings

router = APIRouter(prefix="/api/admin", tags=["admin"])


@router.get("/overview")
def admin_overview(
    admin_user: dict = Depends(require_roles("admin")),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        scalars = conn.execute(
            """
            SELECT
                (SELECT COUNT(*) FROM users) AS total_users,
                (SELECT COUNT(*) FROM verification_records WHERE status = 'pending') AS pending_verifications,
                (SELECT COUNT(*) FROM part_requests WHERE status IN ('open', 'quoted', 'reopened')) AS open_part_requests,
                (SELECT COUNT(*) FROM complaints WHERE status IN ('open', 'under_review')) AS open_complaints,
                (SELECT COUNT(*) FROM orders) AS simulated_orders_count,
                (SELECT COALESCE(SUM(total_amount), 0) FROM orders WHERE order_status != 'cancelled') AS simulated_gross_volume,
                (SELECT COALESCE(SUM(commission_amount), 0) FROM orders WHERE order_status != 'cancelled') AS simulated_commission_total
            """
        ).fetchone()
        stats = {
            "total_users": scalars["total_users"],
            "listings_by_state": {
                r["listing_state"]: r["c"]
                for r in conn.execute("SELECT listing_state, COUNT(*) AS c FROM vehicle_listings GROUP BY listing_state").fetchall()
            },
            "pending_verifications": scalars["pending_verifications"],
            "inspections_by_status": {
                r["status"]: r["c"]
                for r in conn.execute("SELECT status, COUNT(*) AS c FROM inspection_bookings GROUP BY status").fetchall()
            },
            "open_part_requests": scalars["open_part_requests"],
            "open_complaints": scalars["open_complaints"],
            "simulated_orders_count": scalars["simulated_orders_count"],
            "simulated_gross_volume": scalars["simulated_gross_volume"],
            "simulated_commission_total": scalars["simulated_commission_total"],
        }
        return {"overview": stats}
    finally:
        conn.close()


@router.get("/users")
def list_users(
    admin_user: dict = Depends(require_roles("admin")),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            "SELECT id, email, full_name, phone_masked, city, state, is_active, is_demo, created_at FROM users ORDER BY id DESC"
        ).fetchall()
        roles_by_user: dict[int, list[str]] = {}
        for rr in conn.execute("SELECT user_id, role FROM user_roles ORDER BY role").fetchall():
            roles_by_user.setdefault(rr["user_id"], []).append(rr["role"])
        badges_by_user: dict[int, list[str]] = {}
        for vr in conn.execute(
            "SELECT DISTINCT user_id, badge_type FROM verification_records WHERE status = 'approved'"
        ).fetchall():
            badges_by_user.setdefault(vr["user_id"], []).append(vr["badge_type"])

        users = []
        for r in rows:
            d = dict(r)
            d["is_active"] = bool(d["is_active"])
            d["is_demo"] = bool(d["is_demo"])
            d["roles"] = roles_by_user.get(d["id"], [])
            d["verified_badges"] = badges_by_user.get(d["id"], [])
            users.append(d)
        return {"users": users}
    finally:
        conn.close()


@router.patch("/users/{user_id}/roles")
def update_user_roles(
    user_id: int,
    payload: AdminRoleUpdateRequest,
    admin_user: dict = Depends(require_roles("admin")),
    settings: Settings = Depends(get_settings),
):
    now = utc_now_iso()
    with db_transaction(settings.database_path) as conn:
        target = conn.execute("SELECT id, full_name, city, state FROM users WHERE id = ?", (user_id,)).fetchone()
        if not target:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found.")
        if user_id == admin_user["id"] and "admin" not in payload.roles:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Admin cannot remove their own admin role.")

        conn.execute("DELETE FROM user_roles WHERE user_id = ?", (user_id,))
        for r in sorted(set(payload.roles)):
            conn.execute(
                "INSERT INTO user_roles(user_id, role, granted_by, created_at) VALUES (?, ?, ?, ?)",
                (user_id, r, admin_user["id"], now),
            )
        conn.execute(
            "UPDATE users SET is_active = ?, updated_at = ? WHERE id = ?",
            (1 if payload.is_active else 0, now, user_id),
        )
        if "inspector" in payload.roles:
            conn.execute(
                """
                INSERT INTO inspector_profiles(user_id, employee_code, specializations_json, service_areas_json, availability_status, city, updated_at)
                VALUES (?, ?, '["bike_ppi","obd_diagnostics"]', '[]', 'available', ?, ?)
                ON CONFLICT (user_id) DO NOTHING
                """,
                (user_id, payload.employee_code or f"INSP-{user_id:03d}", target["city"], now),
            )
        if "garage_partner" in payload.roles:
            conn.execute(
                """
                INSERT INTO garage_partner_profiles(user_id, workshop_name, capabilities_json, service_areas_json, availability_status, city, state, updated_at)
                VALUES (?, ?, '["general_ppi","brakes","engine_diagnostics"]', '[]', 'available', ?, ?, ?)
                ON CONFLICT (user_id) DO NOTHING
                """,
                (user_id, f"{target['full_name']} Auto Care", target["city"], target["state"], now),
            )
        if "individual_seller" in payload.roles or "dealer" in payload.roles:
            stype = "dealer" if "dealer" in payload.roles else "individual_seller"
            conn.execute(
                """
                INSERT INTO seller_profiles(user_id, seller_type, bio, city, state, updated_at)
                VALUES (?, ?, '', ?, ?, ?)
                ON CONFLICT (user_id) DO NOTHING
                """,
                (user_id, stype, target["city"], target["state"], now),
            )
        if "dealer" in payload.roles:
            conn.execute(
                """
                INSERT INTO dealer_profiles(user_id, business_name, city, state, authorized_rep, updated_at)
                VALUES (?, ?, ?, ?, ?, ?)
                ON CONFLICT (user_id) DO NOTHING
                """,
                (user_id, f"{target['full_name']} Motors", target["city"], target["state"], target["full_name"], now),
            )
        record_audit(conn, admin_user["id"], "admin", "user_roles_updated", "user", user_id, {"roles": payload.roles, "is_active": payload.is_active})
    return {"ok": True, "user_id": user_id, "roles": sorted(set(payload.roles))}


@router.get("/listings")
def admin_list_all_listings(
    listing_state: Optional[str] = None,
    category: Optional[str] = None,
    admin_user: dict = Depends(require_roles("admin")),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        return search_listings(
            conn,
            {"listing_state": listing_state, "category": category, "page": 1, "page_size": 50},
            include_all_states=True,
        )
    finally:
        conn.close()


@router.get("/verifications")
def list_verifications(
    status_filter: Optional[str] = None,
    admin_user: dict = Depends(require_roles("admin")),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        sql = """
            SELECT vr.*, u.full_name AS user_name, u.email AS user_email
            FROM verification_records vr
            JOIN users u ON u.id = vr.user_id
        """
        args: list[str] = []
        if status_filter:
            sql += " WHERE vr.status = ?"
            args.append(status_filter)
        sql += " ORDER BY vr.created_at DESC"
        rows = conn.execute(sql, args).fetchall()
        items = []
        for r in rows:
            d = dict(r)
            if d.get("evidence_file_id"):
                d["evidence_url"] = f"/api/files/{d['evidence_file_id']}"
            items.append(d)
        return {"verifications": items}
    finally:
        conn.close()


@router.patch("/verifications/{ver_id}")
def decide_verification(
    ver_id: int,
    payload: AdminVerificationDecisionRequest,
    admin_user: dict = Depends(require_roles("admin")),
    settings: Settings = Depends(get_settings),
):
    now = utc_now_iso()
    with db_transaction(settings.database_path) as conn:
        vr = conn.execute("SELECT * FROM verification_records WHERE id = ?", (ver_id,)).fetchone()
        if not vr:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Verification record not found.")
        conn.execute(
            """
            UPDATE verification_records
            SET status = ?, review_notes = ?, reviewed_by = ?, reviewed_at = ?
            WHERE id = ?
            """,
            (payload.status, payload.review_notes.strip(), admin_user["id"], now, ver_id),
        )
        record_status_change(conn, "verification_record", ver_id, vr["status"], payload.status, admin_user["id"], payload.review_notes)
        record_audit(conn, admin_user["id"], "admin", "verification_decided", "verification_record", ver_id, {"badge": vr["badge_type"], "status": payload.status})
        create_notification(
            conn,
            vr["user_id"],
            f"Verification '{vr['badge_type']}' {payload.status}",
            payload.review_notes,
            "/account",
        )
        updated = conn.execute("SELECT * FROM verification_records WHERE id = ?", (ver_id,)).fetchone()
    return {"verification": dict(updated)}


@router.get("/complaints")
def list_complaints(
    admin_user: dict = Depends(require_roles("admin")),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            """
            SELECT c.*, u.full_name AS reporter_name
            FROM complaints c
            JOIN users u ON u.id = c.reporter_id
            ORDER BY c.created_at DESC
            """
        ).fetchall()
        return {"complaints": [dict(r) for r in rows]}
    finally:
        conn.close()


@router.patch("/complaints/{complaint_id}")
def resolve_complaint(
    complaint_id: int,
    payload: AdminComplaintResolveRequest,
    admin_user: dict = Depends(require_roles("admin")),
    settings: Settings = Depends(get_settings),
):
    now = utc_now_iso()
    with db_transaction(settings.database_path) as conn:
        c = conn.execute("SELECT * FROM complaints WHERE id = ?", (complaint_id,)).fetchone()
        if not c:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Complaint not found.")
        conn.execute(
            """
            UPDATE complaints
            SET status = ?, resolution_notes = ?, resolved_by = ?, updated_at = ?
            WHERE id = ?
            """,
            (payload.status, payload.resolution_notes.strip(), admin_user["id"], now, complaint_id),
        )
        record_status_change(conn, "complaint", complaint_id, c["status"], payload.status, admin_user["id"], payload.resolution_notes)
        record_audit(conn, admin_user["id"], "admin", "complaint_resolved", "complaint", complaint_id, {"status": payload.status})
        updated = conn.execute("SELECT * FROM complaints WHERE id = ?", (complaint_id,)).fetchone()
    return {"complaint": dict(updated)}


@router.get("/settings")
def get_admin_settings(
    admin_user: dict = Depends(require_roles("admin")),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute("SELECT * FROM platform_settings WHERE key != 'inspection_fee_car' ORDER BY key").fetchall()
        return {"settings": [dict(r) for r in rows]}
    finally:
        conn.close()


@router.put("/settings")
def update_admin_settings(
    payload: AdminSettingsUpdateRequest,
    admin_user: dict = Depends(require_roles("admin")),
    settings: Settings = Depends(get_settings),
):
    now = utc_now_iso()
    updates = {
        "inspection_fee_bike": payload.inspection_fee_bike,
        "parts_commission_rate": payload.parts_commission_rate,
        "inspection_commission_rate": payload.inspection_commission_rate,
        "platform_title": payload.platform_title,
    }
    with db_transaction(settings.database_path) as conn:
        for k, v in updates.items():
            if v is not None:
                conn.execute(
                    "UPDATE platform_settings SET value = ?, updated_by = ?, updated_at = ? WHERE key = ?",
                    (str(v), admin_user["id"], now, k),
                )
        record_audit(conn, admin_user["id"], "admin", "platform_settings_updated", "platform_settings", None, {k: v for k, v in updates.items() if v is not None})
        rows = conn.execute("SELECT * FROM platform_settings WHERE key != 'inspection_fee_car' ORDER BY key").fetchall()
    cache_invalidate_prefix(f"{db_cache_scope(settings.database_path)}:public_settings")
    return {"settings": [dict(r) for r in rows]}


@router.post("/commissions/{commission_id}/settle")
def settle_simulated_commission(
    commission_id: int,
    admin_user: dict = Depends(require_roles("admin")),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        row = conn.execute("SELECT * FROM commission_records WHERE id = ?", (commission_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Commission record not found.")
        conn.execute(
            "UPDATE commission_records SET settlement_status = 'simulated_settled' WHERE id = ?",
            (commission_id,),
        )
        record_audit(conn, admin_user["id"], "admin", "commission_simulated_settled", "commission_record", commission_id)
    return {"ok": True, "settlement_status": "simulated_settled", "is_simulated": True}


@router.get("/audit-logs")
def get_audit_logs(
    limit: int = 80,
    admin_user: dict = Depends(require_roles("admin")),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            """
            SELECT al.*, u.full_name AS actor_name
            FROM audit_logs al
            LEFT JOIN users u ON u.id = al.actor_id
            ORDER BY al.id DESC
            LIMIT ?
            """,
            (min(200, max(1, limit)),),
        ).fetchall()
        logs = []
        for r in rows:
            d = dict(r)
            try:
                d["metadata"] = json.loads(d["metadata_json"]) if d["metadata_json"] else {}
            except json.JSONDecodeError:
                d["metadata"] = {}
            logs.append(d)
        return {"audit_logs": logs}
    finally:
        conn.close()
