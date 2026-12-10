"""Pre-Purchase Inspection (PPI/PDI) domain logic, 12-section checklist, assignments, and reports."""

from __future__ import annotations

import json
import sqlite3
from datetime import date
from typing import Any, Optional

from fastapi import HTTPException, status

from app.adapters.payments import SimulatedPaymentAdapter
from app.db import get_setting_float, utc_now_iso
from app.services.audit import create_notification, record_audit, record_status_change
from app.services.intelligence import estimate_vehicle_value

CHECKLIST_TEMPLATE: list[tuple[str, str, str]] = [
    ("engine", "engine_main", "Engine Cold Start, Idle, Smoke & Oil Leaks"),
    ("transmission_clutch", "transmission_main", "Transmission / Clutch Engagement & Shifting"),
    ("brakes", "brakes_main", "Brake Pads, Rotors/Drums & Hydraulic Response"),
    ("steering_suspension", "suspension_main", "Steering Play, Shocks & Suspension Bushings"),
    ("tyres_wheels", "tyres_main", "Tyre Tread Depth, Manufacturing Age & Wheels"),
    ("exterior_body_paint", "exterior_main", "Exterior Panels, Paint Uniformity & Glass"),
    ("interior", "interior_main", "Interior Controls, Upholstery & Warning Lights"),
    ("electrical", "electrical_main", "Battery, Charging System, Lights & Electricals"),
    ("documents", "documents_main", "Document Verification & Chassis/Engine Match"),
    ("structural_accident", "structural_main", "Structural Pillars, Aprons & Accident/Flood Signs"),
    ("obd_diagnostics", "obd_main", "OBD-II Scanner Diagnostics (If Equipment Available)"),
    ("test_drive", "test_drive_main", "Authorized Road Test Drive (Only If Safe & Lawful)"),
]


def _latest_assignment(conn: sqlite3.Connection, booking_id: int) -> Optional[sqlite3.Row]:
    return conn.execute(
        """
        SELECT *
        FROM inspection_assignments
        WHERE booking_id = ?
        ORDER BY id DESC LIMIT 1
        """,
        (booking_id,),
    ).fetchone()


def _can_view_booking(conn: sqlite3.Connection, booking: sqlite3.Row, user: dict) -> bool:
    roles = set(user["roles"])
    if "admin" in roles:
        return True
    if booking["customer_id"] == user["id"]:
        return True
    latest = _latest_assignment(conn, booking["id"])
    if latest and latest["assignee_user_id"] == user["id"]:
        return True
    if booking["listing_id"]:
        listing = conn.execute(
            "SELECT seller_id FROM vehicle_listings WHERE id = ?", (booking["listing_id"],)
        ).fetchone()
        if listing and listing["seller_id"] == user["id"]:
            return True
    return False


def _can_perform_inspection(conn: sqlite3.Connection, booking: sqlite3.Row, user: dict) -> bool:
    roles = set(user["roles"])
    if "admin" in roles:
        return True
    assignment = _latest_assignment(conn, booking["id"])
    if not assignment or assignment["assignee_user_id"] != user["id"]:
        return False
    if assignment["assignee_type"] == "garage_partner":
        return assignment["acceptance_state"] == "accepted"
    return assignment["acceptance_state"] in ("pending", "accepted")


def get_booking_detail(conn: sqlite3.Connection, booking_id: int, user: dict) -> dict[str, Any]:
    booking = conn.execute("SELECT * FROM inspection_bookings WHERE id = ?", (booking_id,)).fetchone()
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Inspection booking not found.")
    if not _can_view_booking(conn, booking, user):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized to view this inspection.")

    vehicle = dict(conn.execute("SELECT * FROM vehicles WHERE id = ?", (booking["vehicle_id"],)).fetchone())
    customer = dict(
        conn.execute("SELECT id, full_name, city, state FROM users WHERE id = ?", (booking["customer_id"],)).fetchone()
    )
    assignments = [
        dict(r)
        for r in conn.execute(
            """
            SELECT ia.*, u.full_name AS assignee_name, u.city AS assignee_city
            FROM inspection_assignments ia
            JOIN users u ON u.id = ia.assignee_user_id
            WHERE ia.booking_id = ?
            ORDER BY ia.id DESC
            """,
            (booking_id,),
        ).fetchall()
    ]
    checklist = [
        dict(r)
        for r in conn.execute(
            "SELECT * FROM checklist_items WHERE booking_id = ? ORDER BY id ASC",
            (booking_id,),
        ).fetchall()
    ]
    evidence = [
        dict(r)
        for r in conn.execute(
            """
            SELECT ie.*, uf.original_name, uf.mime_type
            FROM inspection_evidence ie
            JOIN uploaded_files uf ON uf.id = ie.file_id
            WHERE ie.booking_id = ?
            ORDER BY ie.id ASC
            """,
            (booking_id,),
        ).fetchall()
    ]
    for ev in evidence:
        ev["url"] = f"/api/files/{ev['file_id']}"

    reports = [
        dict(r)
        for r in conn.execute(
            """
            SELECT ir.*, u.full_name AS submitted_by_name
            FROM inspection_reports ir
            JOIN users u ON u.id = ir.submitted_by
            WHERE ir.booking_id = ?
            ORDER BY ir.version DESC
            """,
            (booking_id,),
        ).fetchall()
    ]

    roles = set(user["roles"])
    is_staff = "admin" in roles or _can_perform_inspection(conn, booking, user)
    visible_reports = reports if is_staff else [r for r in reports if r["review_status"] == "approved"]
    latest_report = visible_reports[0] if visible_reports else None

    checked_count = sum(1 for c in checklist if c["state"] == "checked")
    not_tested_count = sum(1 for c in checklist if c["state"] in ("not_tested", "not_checked"))

    return {
        "booking": dict(booking),
        "vehicle": vehicle,
        "customer": customer,
        "assignments": assignments,
        "checklist": checklist,
        "checklist_summary": {
            "total": len(checklist),
            "checked": checked_count,
            "not_tested_or_unchecked": not_tested_count,
            "not_applicable": sum(1 for c in checklist if c["state"] == "not_applicable"),
        },
        "evidence": evidence,
        "report": latest_report,
        "report_versions": visible_reports,
        "pending_report_count": len(reports) if not visible_reports else 0,
    }


def create_inspection_booking(conn: sqlite3.Connection, payload: dict[str, Any], user: dict) -> dict[str, Any]:
    vehicle_id: Optional[int] = None
    listing_id = payload.get("listing_id")
    vehicle_request_id = payload.get("vehicle_request_id")
    garage_vehicle_id = payload.get("garage_vehicle_id")

    targets_provided = sum(1 for x in (listing_id, vehicle_request_id, garage_vehicle_id) if x is not None)
    if targets_provided != 1:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Provide exactly one target: listing_id, vehicle_request_id, or garage_vehicle_id.",
        )

    now = utc_now_iso()
    if listing_id is not None:
        listing = conn.execute(
            "SELECT vl.id, vl.vehicle_id, vl.listing_state, v.category FROM vehicle_listings vl JOIN vehicles v ON v.id = vl.vehicle_id WHERE vl.id = ?",
            (listing_id,),
        ).fetchone()
        if not listing or listing["listing_state"] != "approved":
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Approved vehicle listing not found.")
        vehicle_id = listing["vehicle_id"]
        category = listing["category"]
    elif vehicle_request_id is not None:
        vr = conn.execute("SELECT * FROM vehicle_requests WHERE id = ?", (vehicle_request_id,)).fetchone()
        if not vr or (vr["customer_id"] != user["id"] and "admin" not in user["roles"]):
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Vehicle request not found.")
        v_cur = conn.execute(
            """
            INSERT INTO vehicles(category, make, model, variant, year, fuel_type, transmission, odometer_km, city, is_demo, created_by, created_at)
            VALUES (?, ?, ?, ?, ?, 'Unknown', 'Unknown', ?, ?, 0, ?, ?)
            """,
            (vr["category"], vr["make"], vr["model"], vr["variant"], vr["year"], vr["odometer_km"], vr["location"], user["id"], now),
        )
        vehicle_id = v_cur.lastrowid
        category = vr["category"]
        conn.execute("UPDATE vehicle_requests SET status = 'inspection_requested' WHERE id = ?", (vehicle_request_id,))
    else:
        gv = conn.execute(
            "SELECT ugv.id, ugv.owner_id, ugv.vehicle_id, v.category FROM user_garage_vehicles ugv JOIN vehicles v ON v.id = ugv.vehicle_id WHERE ugv.id = ?",
            (garage_vehicle_id,),
        ).fetchone()
        if not gv or (gv["owner_id"] != user["id"] and "admin" not in user["roles"]):
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Garage vehicle not found.")
        vehicle_id = gv["vehicle_id"]
        category = gv["category"]

    base_fee = get_setting_float(
        conn,
        "inspection_fee_car" if category == "car" else "inspection_fee_bike",
        1499.0 if category == "car" else 699.0,
    )
    multiplier = 1.4 if payload["package_type"] == "ppi_comprehensive" else 1.0
    fee_amount = round(base_fee * multiplier, 2)
    comm_rate = get_setting_float(conn, "inspection_commission_rate", 0.15)
    comm_amount = round(fee_amount * comm_rate, 2)

    b_cur = conn.execute(
        """
        INSERT INTO inspection_bookings(
            customer_id, vehicle_id, listing_id, vehicle_request_id, garage_vehicle_id,
            package_type, preferred_date, location, fee_amount, payment_status, status, notes, created_at, updated_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'simulated_paid', 'requested', ?, ?, ?)
        """,
        (
            user["id"],
            vehicle_id,
            listing_id,
            vehicle_request_id,
            garage_vehicle_id,
            payload["package_type"],
            payload["preferred_date"],
            payload["location"].strip(),
            fee_amount,
            payload.get("notes"),
            now,
            now,
        ),
    )
    booking_id = b_cur.lastrowid

    # Initialize canonical 12-section checklist strictly as 'not_tested'
    for section, key, label in CHECKLIST_TEMPLATE:
        conn.execute(
            """
            INSERT INTO checklist_items(
                booking_id, section, item_key, item_label, state, condition_rating, severity, updated_at
            )
            VALUES (?, ?, ?, ?, 'not_tested', 'na', 'none', ?)
            """,
            (booking_id, section, key, label, now),
        )

    # Create simulated order + payment + commission record
    o_cur = conn.execute(
        """
        INSERT INTO orders(
            order_type, buyer_id, seller_id, reference_id, item_summary,
            subtotal, commission_rate, commission_amount, total_amount,
            payment_mode, order_status, is_simulated, created_at, updated_at
        )
        VALUES ('inspection', ?, NULL, ?, ?, ?, ?, ?, ?, 'simulated_platform', 'confirmed_simulated', 1, ?, ?)
        """,
        (
            user["id"],
            booking_id,
            f"PPI Booking #{booking_id} ({payload['package_type']})",
            fee_amount,
            comm_rate,
            comm_amount,
            fee_amount,
            now,
            now,
        ),
    )
    order_id = o_cur.lastrowid
    pay_res = SimulatedPaymentAdapter().process_simulated_payment(order_id, fee_amount, payload["payment_method"])
    conn.execute(
        """
        INSERT INTO payment_records(order_id, payer_id, amount, method, status, simulated_ref, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        (order_id, user["id"], fee_amount, payload["payment_method"], pay_res.status, pay_res.simulated_ref, now),
    )
    conn.execute(
        """
        INSERT INTO commission_records(order_id, payee_id, gross_amount, commission_rate, commission_amount, net_amount, settlement_status, created_at)
        VALUES (?, NULL, ?, ?, ?, ?, 'simulated_pending', ?)
        """,
        (order_id, fee_amount, comm_rate, comm_amount, round(fee_amount - comm_amount, 2), now),
    )

    record_status_change(conn, "inspection_booking", booking_id, None, "requested", user["id"], "PPI booking requested (simulated payment)")
    record_audit(conn, user["id"], user["roles"][0], "inspection_booked", "inspection_booking", booking_id, {"fee": fee_amount, "simulated_ref": pay_res.simulated_ref})

    detail = get_booking_detail(conn, booking_id, user)
    detail["simulated_payment"] = {
        "order_id": order_id,
        "simulated_ref": pay_res.simulated_ref,
        "status": pay_res.status,
        "disclaimer": pay_res.disclaimer,
    }
    return detail


def assign_inspection(
    conn: sqlite3.Connection,
    booking_id: int,
    assignee_user_id: int,
    assignee_type: str,
    scheduled_at: Optional[str],
    notes: Optional[str],
    admin_user: dict,
) -> dict[str, Any]:
    booking = conn.execute("SELECT * FROM inspection_bookings WHERE id = ?", (booking_id,)).fetchone()
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Inspection booking not found.")
    if booking["status"] in ("approved", "cancelled"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"Cannot assign booking in state '{booking['status']}'.")

    role_row = conn.execute(
        "SELECT role FROM user_roles WHERE user_id = ? AND role = ?",
        (assignee_user_id, assignee_type),
    ).fetchone()
    if not role_row:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"Target user does not hold role '{assignee_type}'.")

    now = utc_now_iso()
    initial_acceptance = "accepted" if assignee_type == "inspector" else "pending"
    new_booking_status = "scheduled" if assignee_type == "inspector" else "assigned"

    conn.execute(
        """
        INSERT INTO inspection_assignments(
            booking_id, assignee_user_id, assignee_type, assigned_by, acceptance_state, response_note, scheduled_at, created_at, updated_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (booking_id, assignee_user_id, assignee_type, admin_user["id"], initial_acceptance, notes, scheduled_at, now, now),
    )
    conn.execute(
        "UPDATE inspection_bookings SET status = ?, updated_at = ? WHERE id = ?",
        (new_booking_status, now, booking_id),
    )
    record_status_change(conn, "inspection_booking", booking_id, booking["status"], new_booking_status, admin_user["id"], f"Assigned to {assignee_type} #{assignee_user_id}")
    record_audit(conn, admin_user["id"], "admin", "inspection_assigned", "inspection_booking", booking_id, {"assignee_id": assignee_user_id, "assignee_type": assignee_type})
    create_notification(
        conn,
        assignee_user_id,
        f"Inspection Assignment #{booking_id}",
        f"You have been assigned PPI booking #{booking_id} at {booking['location']}.",
        "/inspections",
    )
    create_notification(
        conn,
        booking["customer_id"],
        f"Inspector assigned to Booking #{booking_id}",
        f"Status updated to {new_booking_status}.",
        "/inspections",
    )
    return get_booking_detail(conn, booking_id, admin_user)


def respond_assignment(
    conn: sqlite3.Connection,
    booking_id: int,
    acceptance_state: str,
    response_note: Optional[str],
    user: dict,
) -> dict[str, Any]:
    booking = conn.execute("SELECT * FROM inspection_bookings WHERE id = ?", (booking_id,)).fetchone()
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Inspection booking not found.")
    assignment = _latest_assignment(conn, booking_id)
    if not assignment or assignment["assignee_user_id"] != user["id"]:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="No active assignment found for your account on this booking.")
    if assignment["acceptance_state"] != "pending":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Assignment has already been {assignment['acceptance_state']}.",
        )

    now = utc_now_iso()
    conn.execute(
        "UPDATE inspection_assignments SET acceptance_state = ?, response_note = ?, updated_at = ? WHERE id = ?",
        (acceptance_state, response_note, now, assignment["id"]),
    )
    new_status = "partner_accepted" if acceptance_state == "accepted" else "partner_rejected"
    conn.execute("UPDATE inspection_bookings SET status = ?, updated_at = ? WHERE id = ?", (new_status, now, booking_id))
    record_status_change(conn, "inspection_booking", booking_id, booking["status"], new_status, user["id"], response_note)
    record_audit(conn, user["id"], assignment["assignee_type"], "assignment_response", "inspection_booking", booking_id, {"acceptance_state": acceptance_state})
    return get_booking_detail(conn, booking_id, user)


def update_checklist(
    conn: sqlite3.Connection,
    booking_id: int,
    items: list[dict[str, Any]],
    user: dict,
) -> dict[str, Any]:
    booking = conn.execute("SELECT * FROM inspection_bookings WHERE id = ?", (booking_id,)).fetchone()
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Inspection booking not found.")
    if not _can_perform_inspection(conn, booking, user):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only the assigned inspector (or accepted garage partner) or admin can update the checklist.",
        )
    if booking["status"] in ("approved", "cancelled"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Cannot modify checklist when booking status is '{booking['status']}'.",
        )

    now = utc_now_iso()
    for it in items:
        state = it["state"]
        # Critical invariant from AGENT.md: not_tested / not_checked / not_applicable NEVER count as passed/good
        if state != "checked":
            cond = "na"
            sev = "none"
            est_low = 0.0
            est_high = 0.0
        else:
            cond = it["condition_rating"]
            sev = it["severity"]
            est_low = float(it.get("repair_est_low", 0))
            est_high = max(est_low, float(it.get("repair_est_high", 0)))

        res = conn.execute(
            """
            UPDATE checklist_items
            SET state = ?, condition_rating = ?, severity = ?, defect_description = ?, remarks = ?,
                repair_est_low = ?, repair_est_high = ?, updated_by = ?, updated_at = ?
            WHERE booking_id = ? AND item_key = ?
            """,
            (
                state,
                cond,
                sev,
                it.get("defect_description"),
                it.get("remarks"),
                est_low,
                est_high,
                user["id"],
                now,
                booking_id,
                it["item_key"],
            ),
        )
        if res.rowcount == 0:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"Unknown checklist item_key: {it['item_key']}")

    if booking["status"] in ("assigned", "partner_accepted", "scheduled", "revision_required"):
        conn.execute("UPDATE inspection_bookings SET status = 'in_progress', updated_at = ? WHERE id = ?", (now, booking_id))
        record_status_change(conn, "inspection_booking", booking_id, booking["status"], "in_progress", user["id"], "Checklist updated")

    record_audit(conn, user["id"], user["roles"][0], "checklist_updated", "inspection_booking", booking_id, {"items_count": len(items)})
    return get_booking_detail(conn, booking_id, user)


def add_inspection_evidence(
    conn: sqlite3.Connection,
    booking_id: int,
    file_id: int,
    caption: str,
    checklist_item_id: Optional[int],
    user: dict,
) -> dict[str, Any]:
    booking = conn.execute("SELECT * FROM inspection_bookings WHERE id = ?", (booking_id,)).fetchone()
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Inspection booking not found.")
    if not _can_perform_inspection(conn, booking, user):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized to attach inspection evidence.")
    if booking["status"] in ("approved", "cancelled"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Cannot attach evidence when booking status is '{booking['status']}'.",
        )

    f = conn.execute("SELECT id, owner_id, mime_type FROM uploaded_files WHERE id = ?", (file_id,)).fetchone()
    if not f or (f["owner_id"] != user["id"] and "admin" not in user["roles"]):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Unauthorized file reference.")
    if f["mime_type"] == "application/pdf":
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Inspection evidence must be an image (JPEG, PNG, or WEBP).")

    if checklist_item_id is not None:
        ci = conn.execute(
            "SELECT id FROM checklist_items WHERE id = ? AND booking_id = ?",
            (checklist_item_id, booking_id),
        ).fetchone()
        if not ci:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Checklist item does not belong to this booking.")

    now = utc_now_iso()
    conn.execute("UPDATE uploaded_files SET visibility = 'inspection_evidence' WHERE id = ?", (file_id,))
    conn.execute(
        """
        INSERT INTO inspection_evidence(booking_id, checklist_item_id, file_id, caption, uploaded_by, created_at)
        VALUES (?, ?, ?, ?, ?, ?)
        """,
        (booking_id, checklist_item_id, file_id, caption.strip(), user["id"], now),
    )
    record_audit(conn, user["id"], user["roles"][0], "inspection_evidence_added", "inspection_booking", booking_id, {"file_id": file_id})
    return get_booking_detail(conn, booking_id, user)


def submit_inspection_report(
    conn: sqlite3.Connection,
    booking_id: int,
    payload: dict[str, Any],
    user: dict,
) -> dict[str, Any]:
    booking = conn.execute("SELECT * FROM inspection_bookings WHERE id = ?", (booking_id,)).fetchone()
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Inspection booking not found.")
    if not _can_perform_inspection(conn, booking, user):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized to submit report for this booking.")
    if booking["status"] in ("approved", "cancelled"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Cannot submit report when booking status is '{booking['status']}'.",
        )

    vehicle = dict(conn.execute("SELECT * FROM vehicles WHERE id = ?", (booking["vehicle_id"],)).fetchone())
    checklist = conn.execute("SELECT * FROM checklist_items WHERE booking_id = ?", (booking_id,)).fetchall()
    checked_count = sum(1 for c in checklist if c["state"] == "checked")
    if checked_count == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="At least one component must be marked 'checked' before submitting an inspection report.",
        )

    repair_low = round(sum(float(c["repair_est_low"]) for c in checklist if c["state"] == "checked"), 2)
    repair_high = round(sum(float(c["repair_est_high"]) for c in checklist if c["state"] == "checked"), 2)

    val = estimate_vehicle_value(
        conn,
        category=vehicle["category"],
        make=vehicle["make"],
        model=vehicle["model"],
        year=vehicle["year"],
        odometer_km=vehicle["odometer_km"],
        variant=vehicle.get("variant"),
    )
    # Market valuation & negotiation range ONLY when reliable comparable data exists
    if val["confidence"] == "medium" and val["comparables_count"] >= 2:
        mkt_low = val["estimate_low"]
        mkt_high = val["estimate_high"]
        neg_low = max(10000.0, round((mkt_low - repair_high) / 1000.0) * 1000.0)
        neg_high = max(neg_low, round((mkt_high - repair_low) / 1000.0) * 1000.0)
        val_basis = val["data_basis"]
    else:
        mkt_low = None
        mkt_high = None
        neg_low = None
        neg_high = None
        val_basis = "Omitted: insufficient reliable comparable data for this model/year."

    max_ver = conn.execute(
        "SELECT COALESCE(MAX(version), 0) AS mv FROM inspection_reports WHERE booking_id = ?",
        (booking_id,),
    ).fetchone()["mv"]
    version = int(max_ver) + 1
    now = utc_now_iso()

    conn.execute(
        """
        INSERT INTO inspection_reports(
            booking_id, version, recommendation, recommendation_reasons, summary_notes,
            repair_total_low, repair_total_high, repair_assumptions,
            market_val_low, market_val_high, negotiation_low, negotiation_high, valuation_basis,
            limitations, report_date, submitted_by, review_status, created_at, updated_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'submitted', ?, ?)
        """,
        (
            booking_id,
            version,
            payload["recommendation"],
            payload["recommendation_reasons"].strip(),
            payload.get("summary_notes"),
            repair_low,
            repair_high,
            payload["repair_assumptions"].strip(),
            mkt_low,
            mkt_high,
            neg_low,
            neg_high,
            val_basis,
            payload["limitations"].strip(),
            date.today().isoformat(),
            user["id"],
            now,
            now,
        ),
    )
    conn.execute("UPDATE inspection_bookings SET status = 'submitted', updated_at = ? WHERE id = ?", (now, booking_id))
    record_status_change(conn, "inspection_booking", booking_id, booking["status"], "submitted", user["id"], f"Report v{version} submitted")
    record_audit(conn, user["id"], user["roles"][0], "inspection_report_submitted", "inspection_booking", booking_id, {"version": version, "recommendation": payload["recommendation"]})
    return get_booking_detail(conn, booking_id, user)


def review_inspection_report(
    conn: sqlite3.Connection,
    booking_id: int,
    payload: dict[str, Any],
    admin_user: dict,
) -> dict[str, Any]:
    booking = conn.execute("SELECT * FROM inspection_bookings WHERE id = ?", (booking_id,)).fetchone()
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Inspection booking not found.")
    report = conn.execute(
        "SELECT * FROM inspection_reports WHERE booking_id = ? ORDER BY version DESC LIMIT 1",
        (booking_id,),
    ).fetchone()
    if not report:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="No report submitted yet for this booking.")

    now = utc_now_iso()
    review_status = payload["review_status"]
    review_notes = payload.get("review_notes") or None
    rec_reasons = payload.get("recommendation_reasons") or None
    conn.execute(
        """
        UPDATE inspection_reports
        SET review_status = ?,
            review_notes = COALESCE(?, review_notes),
            recommendation = COALESCE(?, recommendation),
            recommendation_reasons = COALESCE(?, recommendation_reasons),
            reviewed_by = ?,
            updated_at = ?
        WHERE id = ?
        """,
        (
            review_status,
            review_notes,
            payload.get("recommendation"),
            rec_reasons,
            admin_user["id"],
            now,
            report["id"],
        ),
    )
    new_booking_status = "approved" if review_status == "approved" else "revision_required"
    conn.execute("UPDATE inspection_bookings SET status = ?, updated_at = ? WHERE id = ?", (new_booking_status, now, booking_id))
    record_status_change(conn, "inspection_booking", booking_id, booking["status"], new_booking_status, admin_user["id"], payload.get("review_notes"))
    record_audit(conn, admin_user["id"], "admin", "inspection_report_reviewed", "inspection_booking", booking_id, {"review_status": review_status, "version": report["version"]})

    create_notification(
        conn,
        booking["customer_id"],
        f"Inspection Report #{booking_id} {new_booking_status.replace('_', ' ').title()}",
        payload.get("review_notes") or "Your PPI report has been reviewed by the admin team.",
        f"/inspections?booking={booking_id}",
    )
    create_notification(
        conn,
        report["submitted_by"],
        f"Inspection Report #{booking_id} v{report['version']} {review_status}",
        payload.get("review_notes") or f"Admin marked report {review_status}.",
        f"/inspections?booking={booking_id}",
    )
    return get_booking_detail(conn, booking_id, admin_user)
