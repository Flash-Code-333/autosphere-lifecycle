"""Pre-Purchase Inspection (PPI/PDI) REST API routes and PDF report export."""

from __future__ import annotations

import json
from typing import Literal
from fastapi import APIRouter, Depends, Response, status

from app.config import Settings
from app.db import db_transaction, get_connection
from app.schemas import (
    AssignmentResponseRequest,
    ChecklistBatchUpdateRequest,
    InspectionAssignRequest,
    InspectionBookingCreateRequest,
    InspectionEvidenceCreateRequest,
    InspectionReportReviewRequest,
    InspectionReportSubmitRequest,
)
from app.security import get_current_user, get_settings, require_roles
from app.services.inspections import (
    add_inspection_evidence,
    assign_inspection,
    create_inspection_booking,
    get_booking_detail,
    respond_assignment,
    review_inspection_report,
    submit_inspection_report,
    update_checklist,
)
from app.services.pdf_report import build_inspection_pdf

router = APIRouter(prefix="/api/inspections", tags=["inspections"])


@router.get("/workforce")
def list_workforce(
    user: dict = Depends(require_roles("admin")),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        inspectors = []
        for r in conn.execute(
            """
            SELECT u.id, u.full_name, u.email, u.city, ip.employee_code, ip.specializations_json, ip.service_areas_json, ip.availability_status
            FROM users u
            JOIN user_roles ur ON ur.user_id = u.id AND ur.role = 'inspector'
            LEFT JOIN inspector_profiles ip ON ip.user_id = u.id
            WHERE u.is_active = 1
            ORDER BY u.full_name
            """
        ).fetchall():
            d = dict(r)
            d["specializations"] = json.loads(d.pop("specializations_json") or "[]")
            d["service_areas"] = json.loads(d.pop("service_areas_json") or "[]")
            d["assignee_type"] = "inspector"
            inspectors.append(d)

        garages = []
        for r in conn.execute(
            """
            SELECT u.id, u.full_name, u.email, u.city, gp.workshop_name, gp.capabilities_json, gp.service_areas_json, gp.availability_status
            FROM users u
            JOIN user_roles ur ON ur.user_id = u.id AND ur.role = 'garage_partner'
            LEFT JOIN garage_partner_profiles gp ON gp.user_id = u.id
            WHERE u.is_active = 1
            ORDER BY u.full_name
            """
        ).fetchall():
            d = dict(r)
            d["capabilities"] = json.loads(d.pop("capabilities_json") or "[]")
            d["service_areas"] = json.loads(d.pop("service_areas_json") or "[]")
            d["assignee_type"] = "garage_partner"
            garages.append(d)

        return {"inspectors": inspectors, "garage_partners": garages}
    finally:
        conn.close()


@router.get("/bookings")
def list_bookings(
    scope: Literal["mine", "assigned", "all"] = "mine",
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        roles = set(user["roles"])
        if scope == "all" and "admin" in roles:
            rows = conn.execute(
                """
                SELECT ib.*, v.category, v.make, v.model, v.year, v.odometer_km, u.full_name AS customer_name
                FROM inspection_bookings ib
                JOIN vehicles v ON v.id = ib.vehicle_id
                JOIN users u ON u.id = ib.customer_id
                ORDER BY ib.created_at DESC
                """
            ).fetchall()
        elif scope == "assigned" and roles.intersection({"inspector", "garage_partner", "admin"}):
            rows = conn.execute(
                """
                SELECT ib.*, v.category, v.make, v.model, v.year, v.odometer_km, u.full_name AS customer_name,
                       ia.acceptance_state, ia.assignee_type
                FROM inspection_bookings ib
                JOIN inspection_assignments ia ON ia.booking_id = ib.id
                JOIN vehicles v ON v.id = ib.vehicle_id
                JOIN users u ON u.id = ib.customer_id
                WHERE ia.assignee_user_id = ?
                  AND ia.id = (SELECT MAX(id) FROM inspection_assignments ia2 WHERE ia2.booking_id = ib.id)
                ORDER BY ib.created_at DESC
                """,
                (user["id"],),
            ).fetchall()
        else:
            rows = conn.execute(
                """
                SELECT ib.*, v.category, v.make, v.model, v.year, v.odometer_km, u.full_name AS customer_name
                FROM inspection_bookings ib
                JOIN vehicles v ON v.id = ib.vehicle_id
                JOIN users u ON u.id = ib.customer_id
                WHERE ib.customer_id = ?
                ORDER BY ib.created_at DESC
                """,
                (user["id"],),
            ).fetchall()

        return {"bookings": [dict(r) for r in rows]}
    finally:
        conn.close()


@router.post("/bookings", status_code=status.HTTP_201_CREATED)
def book_inspection(
    payload: InspectionBookingCreateRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return create_inspection_booking(conn, payload.model_dump(), user)


@router.get("/bookings/{booking_id}")
def get_booking(
    booking_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        return get_booking_detail(conn, booking_id, user)
    finally:
        conn.close()


@router.post("/bookings/{booking_id}/assign")
def assign_booking(
    booking_id: int,
    payload: InspectionAssignRequest,
    user: dict = Depends(require_roles("admin")),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return assign_inspection(
            conn,
            booking_id=booking_id,
            assignee_user_id=payload.assignee_user_id,
            assignee_type=payload.assignee_type,
            scheduled_at=payload.scheduled_at,
            notes=payload.notes,
            admin_user=user,
        )


@router.post("/bookings/{booking_id}/respond")
def respond_to_assignment(
    booking_id: int,
    payload: AssignmentResponseRequest,
    user: dict = Depends(require_roles("inspector", "garage_partner", "admin")),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return respond_assignment(conn, booking_id, payload.acceptance_state, payload.response_note, user)


@router.put("/bookings/{booking_id}/checklist")
def save_checklist(
    booking_id: int,
    payload: ChecklistBatchUpdateRequest,
    user: dict = Depends(require_roles("inspector", "garage_partner", "admin")),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return update_checklist(conn, booking_id, [i.model_dump() for i in payload.items], user)


@router.post("/bookings/{booking_id}/evidence", status_code=status.HTTP_201_CREATED)
def add_evidence(
    booking_id: int,
    payload: InspectionEvidenceCreateRequest,
    user: dict = Depends(require_roles("inspector", "garage_partner", "admin")),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return add_inspection_evidence(
            conn, booking_id, payload.file_id, payload.caption, payload.checklist_item_id, user
        )


@router.post("/bookings/{booking_id}/report")
def submit_report(
    booking_id: int,
    payload: InspectionReportSubmitRequest,
    user: dict = Depends(require_roles("inspector", "garage_partner", "admin")),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return submit_inspection_report(conn, booking_id, payload.model_dump(), user)


@router.post("/bookings/{booking_id}/review")
def review_report(
    booking_id: int,
    payload: InspectionReportReviewRequest,
    user: dict = Depends(require_roles("admin")),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return review_inspection_report(conn, booking_id, payload.model_dump(), user)


@router.get("/bookings/{booking_id}/report.pdf")
def download_report_pdf(
    booking_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        detail = get_booking_detail(conn, booking_id, user)
    finally:
        conn.close()

    pdf_bytes = build_inspection_pdf(detail)
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="ppi-report-booking-{booking_id}.pdf"'},
    )
