"""My Garage domain logic: vehicle profiles, service/replacement history, reminders, expenses, docs, resale summary."""

from __future__ import annotations

import secrets
import sqlite3
from datetime import date, timedelta
from typing import Any, Optional

from fastapi import HTTPException, status

from app.db import utc_now_iso
from app.services.audit import record_audit
from app.services.intelligence import generate_smart_reminders


def _require_garage_owner(conn: sqlite3.Connection, garage_vehicle_id: int, user: dict) -> sqlite3.Row:
    row = conn.execute("SELECT * FROM user_garage_vehicles WHERE id = ?", (garage_vehicle_id,)).fetchone()
    if not row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Garage vehicle not found.")
    if row["owner_id"] != user["id"] and "admin" not in user["roles"]:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized to access this garage vehicle.")
    return row


def _compute_doc_expiry_status(expiry_date_str: Optional[str], today: date) -> str:
    if not expiry_date_str:
        return "no_expiry"
    try:
        exp = date.fromisoformat(expiry_date_str[:10])
    except ValueError:
        return "unknown"
    if exp < today:
        return "expired"
    if exp <= today + timedelta(days=30):
        return "expiring_soon"
    return "valid"


def _compute_reminder_status(rem: dict[str, Any], current_odometer: int, today: date) -> str:
    if rem["status"] == "completed":
        return "completed"
    due_odo = rem.get("due_odometer")
    due_dt_str = rem.get("due_date")
    if due_odo is not None and current_odometer >= int(due_odo):
        return "overdue"
    if due_dt_str:
        try:
            d = date.fromisoformat(due_dt_str[:10])
            if d < today:
                return "overdue"
            if d <= today + timedelta(days=21):
                return "due_soon"
        except ValueError:
            pass
    if due_odo is not None and (int(due_odo) - current_odometer) <= 500:
        return "due_soon"
    return "upcoming"


def get_garage_vehicle_detail(conn: sqlite3.Connection, garage_vehicle_id: int, user: dict) -> dict[str, Any]:
    gv = dict(_require_garage_owner(conn, garage_vehicle_id, user))
    vehicle = dict(conn.execute("SELECT * FROM vehicles WHERE id = ?", (gv["vehicle_id"],)).fetchone())
    today = date.today()

    services = []
    for r in conn.execute(
        """
        SELECT sr.*, u.full_name AS provider_name
        FROM service_records sr
        LEFT JOIN users u ON u.id = sr.provider_user_id
        WHERE sr.garage_vehicle_id = ?
        ORDER BY sr.service_date DESC, sr.id DESC
        """,
        (garage_vehicle_id,),
    ).fetchall():
        sr = dict(r)
        if sr.get("attachment_file_id"):
            sr["attachment_url"] = f"/api/files/{sr['attachment_file_id']}"
        services.append(sr)
    replacements = [
        dict(r)
        for r in conn.execute(
            "SELECT * FROM replacement_records WHERE garage_vehicle_id = ? ORDER BY replaced_date DESC, id DESC",
            (garage_vehicle_id,),
        ).fetchall()
    ]
    reminders_raw = [
        dict(r)
        for r in conn.execute(
            "SELECT * FROM maintenance_reminders WHERE garage_vehicle_id = ? ORDER BY status ASC, due_date ASC, id ASC",
            (garage_vehicle_id,),
        ).fetchall()
    ]
    reminders = []
    for rem in reminders_raw:
        rem["computed_status"] = _compute_reminder_status(rem, gv["current_odometer"], today)
        reminders.append(rem)

    expenses = []
    for r in conn.execute(
        "SELECT * FROM expense_records WHERE garage_vehicle_id = ? ORDER BY expense_date DESC, id DESC",
        (garage_vehicle_id,),
    ).fetchall():
        ex = dict(r)
        if ex.get("attachment_file_id"):
            ex["attachment_url"] = f"/api/files/{ex['attachment_file_id']}"
        expenses.append(ex)
    docs_raw = [
        dict(r)
        for r in conn.execute(
            "SELECT * FROM vehicle_documents WHERE garage_vehicle_id = ? ORDER BY expiry_date ASC, id DESC",
            (garage_vehicle_id,),
        ).fetchall()
    ]
    documents = []
    for doc in docs_raw:
        doc["expiry_status"] = _compute_doc_expiry_status(doc.get("expiry_date"), today)
        if doc.get("file_id"):
            doc["file_url"] = f"/api/files/{doc['file_id']}"
        documents.append(doc)

    # Aggregate ownership cost report
    service_total = round(sum(float(s["total_cost"]) for s in services), 2)
    standalone_replacements = [r for r in replacements if r.get("service_record_id") is None]
    replacement_total = round(sum(float(r["cost"]) for r in standalone_replacements), 2)
    expense_by_cat: dict[str, float] = {}
    for e in expenses:
        cat = e["category"]
        expense_by_cat[cat] = round(expense_by_cat.get(cat, 0.0) + float(e["amount"]), 2)
    expense_total = round(sum(expense_by_cat.values()), 2)
    running_total = round(service_total + replacement_total + expense_total, 2)
    total_with_purchase = round(running_total + float(gv.get("purchase_price") or 0.0), 2)

    overdue_reminders = sum(1 for r in reminders if r["computed_status"] == "overdue")
    due_soon_reminders = sum(1 for r in reminders if r["computed_status"] == "due_soon")
    expiring_docs = sum(1 for d in documents if d["expiry_status"] in ("expired", "expiring_soon"))

    health_status = "good"
    if overdue_reminders > 0 or any(d["expiry_status"] == "expired" for d in documents):
        health_status = "attention_required"
    elif due_soon_reminders > 0 or expiring_docs > 0:
        health_status = "due_soon"

    return {
        "garage_vehicle": gv,
        "vehicle": vehicle,
        "health_summary": {
            "status": health_status,
            "overdue_reminders": overdue_reminders,
            "due_soon_reminders": due_soon_reminders,
            "expiring_or_expired_docs": expiring_docs,
            "verified_service_count": sum(1 for s in services if s["record_source"] == "provider_verified"),
            "user_service_count": sum(1 for s in services if s["record_source"] == "user_entered"),
        },
        "ownership_cost": {
            "purchase_price": float(gv.get("purchase_price") or 0.0),
            "service_total": service_total,
            "standalone_replacement_total": replacement_total,
            "expense_total": expense_total,
            "expense_by_category": expense_by_cat,
            "running_total": running_total,
            "total_cost_of_ownership": total_with_purchase,
        },
        "services": services,
        "replacements": replacements,
        "reminders": reminders,
        "expenses": expenses,
        "documents": documents,
    }


def add_garage_vehicle(conn: sqlite3.Connection, payload: dict[str, Any], user: dict) -> dict[str, Any]:
    now = utc_now_iso()
    listing_id = payload.get("listing_id")
    if listing_id is not None:
        listing = conn.execute(
            "SELECT vl.id, vl.vehicle_id, v.category, v.odometer_km FROM vehicle_listings vl JOIN vehicles v ON v.id = vl.vehicle_id WHERE vl.id = ?",
            (listing_id,),
        ).fetchone()
        if not listing:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Referenced listing not found.")
        vehicle_id = listing["vehicle_id"]
        category = listing["category"]
        odo = payload.get("current_odometer") or listing["odometer_km"]
        acquired_source = "platform"
    else:
        if not payload.get("make", "").strip() or not payload.get("model", "").strip():
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Make and model are required for external vehicles.")
        category = payload["category"]
        odo = int(payload.get("current_odometer", 0))
        v_cur = conn.execute(
            """
            INSERT INTO vehicles(
                category, make, model, variant, year, fuel_type, transmission, engine_spec,
                color, odometer_km, reg_prefix_masked, city, state, is_demo, created_by, created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
            """,
            (
                category,
                payload["make"].strip(),
                payload["model"].strip(),
                payload.get("variant"),
                payload["year"],
                payload["fuel_type"].strip(),
                payload["transmission"].strip(),
                payload.get("engine_spec"),
                payload.get("color"),
                odo,
                payload.get("reg_prefix_masked"),
                payload.get("city"),
                payload.get("state"),
                user["id"],
                now,
            ),
        )
        vehicle_id = v_cur.lastrowid
        acquired_source = "external"

    cur = conn.execute(
        """
        INSERT INTO user_garage_vehicles(
            owner_id, vehicle_id, nickname, acquired_source, purchase_date, purchase_price,
            current_odometer, notes, share_enabled, created_at, updated_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
        """,
        (
            user["id"],
            vehicle_id,
            payload.get("nickname"),
            acquired_source,
            payload.get("purchase_date"),
            payload.get("purchase_price"),
            odo,
            payload.get("notes"),
            now,
            now,
        ),
    )
    gv_id = cur.lastrowid

    for r in generate_smart_reminders(category, odo):
        conn.execute(
            """
            INSERT INTO maintenance_reminders(
                garage_vehicle_id, title, category, due_date, due_odometer, interval_km, interval_days,
                status, source, created_at, updated_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'smart_rule', ?, ?)
            """,
            (gv_id, r["title"], r["category"], r["due_date"], r["due_odometer"], r["interval_km"], r["interval_days"], r["status"], now, now),
        )

    record_audit(conn, user["id"], user["roles"][0], "garage_vehicle_added", "user_garage_vehicle", gv_id, {"acquired_source": acquired_source})
    return get_garage_vehicle_detail(conn, gv_id, user)


def add_service_record(
    conn: sqlite3.Connection,
    garage_vehicle_id: int,
    payload: dict[str, Any],
    user: dict,
    provider_verified: bool = False,
) -> dict[str, Any]:
    if provider_verified:
        if not set(user["roles"]).intersection({"garage_partner", "admin"}):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only garage partners or admins can log provider-verified services.")
        gv = conn.execute("SELECT * FROM user_garage_vehicles WHERE id = ?", (garage_vehicle_id,)).fetchone()
        if not gv:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Garage vehicle not found.")
    else:
        gv = _require_garage_owner(conn, garage_vehicle_id, user)

    now = utc_now_iso()
    if payload.get("attachment_file_id") is not None:
        f = conn.execute("SELECT owner_id FROM uploaded_files WHERE id = ?", (payload["attachment_file_id"],)).fetchone()
        if not f or (f["owner_id"] != user["id"] and "admin" not in user["roles"]):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Unauthorized service attachment.")
        conn.execute("UPDATE uploaded_files SET visibility = 'garage_doc' WHERE id = ?", (payload["attachment_file_id"],))

    source = "provider_verified" if provider_verified else "user_entered"
    cur = conn.execute(
        """
        INSERT INTO service_records(
            garage_vehicle_id, service_date, odometer_km, workshop_name, work_performed,
            total_cost, record_source, provider_user_id, notes, attachment_file_id, created_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            garage_vehicle_id,
            payload["service_date"],
            payload["odometer_km"],
            payload["workshop_name"].strip(),
            payload["work_performed"].strip(),
            payload["total_cost"],
            source,
            user["id"] if provider_verified else None,
            payload.get("notes"),
            payload.get("attachment_file_id"),
            now,
        ),
    )
    sr_id = cur.lastrowid

    if payload.get("replaced_part_id") is not None:
        p_row = conn.execute("SELECT id FROM parts WHERE id = ?", (payload["replaced_part_id"],)).fetchone()
        if not p_row:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Referenced replaced part not found.")

    if payload.get("replaced_part_name"):
        conn.execute(
            """
            INSERT INTO replacement_records(
                garage_vehicle_id, service_record_id, part_id, part_name, brand, part_type,
                replaced_date, odometer_km, cost, warranty_months, notes, created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                garage_vehicle_id,
                sr_id,
                payload.get("replaced_part_id"),
                payload["replaced_part_name"].strip(),
                payload.get("replaced_part_brand"),
                payload.get("replaced_part_type", "aftermarket"),
                payload["service_date"],
                payload["odometer_km"],
                payload.get("replaced_part_cost", 0),
                payload.get("replaced_part_warranty_months", 0),
                payload.get("notes"),
                now,
            ),
        )

    if payload["odometer_km"] > gv["current_odometer"]:
        conn.execute(
            "UPDATE user_garage_vehicles SET current_odometer = ?, updated_at = ? WHERE id = ?",
            (payload["odometer_km"], now, garage_vehicle_id),
        )
    record_audit(conn, user["id"], user["roles"][0], "service_recorded", "user_garage_vehicle", garage_vehicle_id, {"source": source})
    owner_user = {"id": gv["owner_id"], "roles": ["admin"]} if provider_verified else user
    return get_garage_vehicle_detail(conn, garage_vehicle_id, owner_user)


def toggle_resale_share(conn: sqlite3.Connection, garage_vehicle_id: int, enabled: bool, user: dict) -> dict[str, Any]:
    gv = _require_garage_owner(conn, garage_vehicle_id, user)
    token = gv["share_token"] or secrets.token_urlsafe(16)
    conn.execute(
        "UPDATE user_garage_vehicles SET share_token = ?, share_enabled = ?, updated_at = ? WHERE id = ?",
        (token, 1 if enabled else 0, utc_now_iso(), garage_vehicle_id),
    )
    record_audit(conn, user["id"], user["roles"][0], "garage_share_toggled", "user_garage_vehicle", garage_vehicle_id, {"enabled": enabled})
    return {"share_enabled": enabled, "share_token": token, "share_path": f"/garage/shared/{token}"}


def get_shared_resale_summary(conn: sqlite3.Connection, share_token: str) -> dict[str, Any]:
    gv = conn.execute(
        "SELECT * FROM user_garage_vehicles WHERE share_token = ? AND share_enabled = 1",
        (share_token,),
    ).fetchone()
    if not gv:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Shared vehicle summary not found or disabled.")
    vehicle = dict(conn.execute("SELECT category, make, model, variant, year, fuel_type, transmission, engine_spec, color, city, state FROM vehicles WHERE id = ?", (gv["vehicle_id"],)).fetchone())
    services = [
        dict(r)
        for r in conn.execute(
            """
            SELECT service_date, odometer_km, workshop_name, work_performed, total_cost, record_source
            FROM service_records
            WHERE garage_vehicle_id = ?
            ORDER BY service_date DESC
            """,
            (gv["id"],),
        ).fetchall()
    ]
    replacements = [
        dict(r)
        for r in conn.execute(
            """
            SELECT part_name, brand, part_type, replaced_date, odometer_km, warranty_months
            FROM replacement_records
            WHERE garage_vehicle_id = ?
            ORDER BY replaced_date DESC
            """,
            (gv["id"],),
        ).fetchall()
    ]
    # Strictly sanitized: NO private documents (RC/insurance/PUC numbers or files), NO owner personal contact info
    return {
        "vehicle": vehicle,
        "current_odometer": gv["current_odometer"],
        "acquired_source": gv["acquired_source"],
        "services": services,
        "replacements": replacements,
        "privacy_notice": (
            "Sanitized Resale-Preparation Summary: Private RC/insurance/PUC documents and owner contact details are hidden. "
            "Entries distinguish between 'user_entered' and 'provider_verified' records."
        ),
    }


_GARAGE_CHILD_TABLES = {
    "services": "service_records",
    "replacements": "replacement_records",
    "reminders": "maintenance_reminders",
    "expenses": "expense_records",
    "documents": "vehicle_documents",
}


def update_garage_vehicle(conn: sqlite3.Connection, garage_vehicle_id: int, payload: dict[str, Any], user: dict) -> dict[str, Any]:
    gv = _require_garage_owner(conn, garage_vehicle_id, user)
    now = utc_now_iso()

    nickname = payload["nickname"] if "nickname" in payload and payload["nickname"] is not None else gv["nickname"]
    current_odo = int(payload["current_odometer"]) if payload.get("current_odometer") is not None else gv["current_odometer"]
    purchase_date = payload["purchase_date"] if "purchase_date" in payload and payload["purchase_date"] is not None else gv["purchase_date"]
    purchase_price = payload["purchase_price"] if "purchase_price" in payload and payload["purchase_price"] is not None else gv["purchase_price"]
    notes = payload["notes"] if "notes" in payload and payload["notes"] is not None else gv["notes"]

    conn.execute(
        """
        UPDATE user_garage_vehicles
        SET nickname = ?, current_odometer = ?, purchase_date = ?, purchase_price = ?, notes = ?, updated_at = ?
        WHERE id = ?
        """,
        (nickname, current_odo, purchase_date, purchase_price, notes, now, garage_vehicle_id),
    )

    veh = conn.execute("SELECT * FROM vehicles WHERE id = ?", (gv["vehicle_id"],)).fetchone()
    if veh:
        color = payload["color"] if payload.get("color") is not None else veh["color"]
        reg_prefix = payload["reg_prefix_masked"] if payload.get("reg_prefix_masked") is not None else veh["reg_prefix_masked"]
        city = payload["city"] if payload.get("city") is not None else veh["city"]
        state = payload["state"] if payload.get("state") is not None else veh["state"]
        veh_odo = current_odo if gv["acquired_source"] == "external" else max(veh["odometer_km"], current_odo)
        conn.execute(
            """
            UPDATE vehicles
            SET color = ?, reg_prefix_masked = ?, city = ?, state = ?, odometer_km = ?
            WHERE id = ?
            """,
            (color, reg_prefix, city, state, veh_odo, gv["vehicle_id"]),
        )

    record_audit(conn, user["id"], user["roles"][0], "garage_vehicle_updated", "user_garage_vehicle", garage_vehicle_id)
    return get_garage_vehicle_detail(conn, garage_vehicle_id, user)


def delete_garage_vehicle(conn: sqlite3.Connection, garage_vehicle_id: int, user: dict) -> dict[str, Any]:
    _require_garage_owner(conn, garage_vehicle_id, user)
    conn.execute("DELETE FROM user_garage_vehicles WHERE id = ?", (garage_vehicle_id,))
    record_audit(conn, user["id"], user["roles"][0], "garage_vehicle_deleted", "user_garage_vehicle", garage_vehicle_id)
    return {"deleted": True, "id": garage_vehicle_id}


def delete_garage_record(conn: sqlite3.Connection, kind: str, record_id: int, user: dict) -> dict[str, Any]:
    table = _GARAGE_CHILD_TABLES.get(kind)
    if not table:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Unsupported garage record type.")
    row = conn.execute(f"SELECT id, garage_vehicle_id FROM {table} WHERE id = ?", (record_id,)).fetchone()
    if not row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Garage record not found.")
    gv_id = row["garage_vehicle_id"]
    _require_garage_owner(conn, gv_id, user)
    conn.execute(f"DELETE FROM {table} WHERE id = ?", (record_id,))
    record_audit(conn, user["id"], user["roles"][0], f"garage_{kind}_deleted", table, record_id)
    return get_garage_vehicle_detail(conn, gv_id, user)
