"""Vehicle I Want: external vehicle evaluation, indicative valuation, and inspection conversion."""

from __future__ import annotations

import json
from fastapi import APIRouter, Depends, HTTPException, status

from app.config import Settings
from app.db import db_transaction, get_connection, utc_now_iso
from app.schemas import VehicleWantRequest
from app.security import get_current_user, get_settings
from app.services.audit import record_audit
from app.services.intelligence import estimate_vehicle_value
from app.services.marketplace import search_listings

router = APIRouter(prefix="/api/vehicle-want", tags=["vehicle_want"])


def _hydrate_request_row(row) -> dict:
    d = dict(row)
    try:
        d["missing_info_list"] = json.loads(d["missing_info"]) if d.get("missing_info") else []
    except json.JSONDecodeError:
        d["missing_info_list"] = []
    if d.get("photo_file_id"):
        d["photo_url"] = f"/api/files/{d['photo_file_id']}"
    return d


@router.post("/preview")
def preview_external_vehicle(
    payload: VehicleWantRequest,
    settings: Settings = Depends(get_settings),
):
    """Non-persisted indicative evaluation preview for signed-out visitors (does not store contact info)."""
    conn = get_connection(settings.database_path)
    try:
        valuation = estimate_vehicle_value(
            conn=conn,
            category=payload.category,
            make=payload.make,
            model=payload.model,
            year=payload.year,
            odometer_km=payload.odometer_km,
            variant=payload.variant,
            asking_price=payload.asking_price,
        )
        similar = search_listings(
            conn,
            {
                "category": payload.category,
                "make": payload.make,
                "page": 1,
                "page_size": 4,
            },
        )["items"]
    finally:
        conn.close()

    return {
        "saved": False,
        "request": {
            "id": None,
            "category": payload.category,
            "make": payload.make.strip(),
            "model": payload.model.strip(),
            "variant": payload.variant,
            "year": payload.year,
            "odometer_km": payload.odometer_km,
            "asking_price": payload.asking_price,
            "location": payload.location.strip(),
            "status": "preview",
        },
        "valuation": valuation,
        "similar_listings": similar,
    }


@router.post("", status_code=status.HTTP_201_CREATED)
def evaluate_external_vehicle(
    payload: VehicleWantRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    now = utc_now_iso()
    with db_transaction(settings.database_path) as conn:
        if payload.photo_file_id is not None:
            f = conn.execute("SELECT owner_id FROM uploaded_files WHERE id = ?", (payload.photo_file_id,)).fetchone()
            if not f or f["owner_id"] != user["id"]:
                raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Unauthorized photo reference.")

        # Only store seller contact details if explicit consent is granted
        contact_note = payload.seller_contact_note.strip() if (payload.seller_contact_consent and payload.seller_contact_note) else None

        valuation = estimate_vehicle_value(
            conn=conn,
            category=payload.category,
            make=payload.make,
            model=payload.model,
            year=payload.year,
            odometer_km=payload.odometer_km,
            variant=payload.variant,
            asking_price=payload.asking_price,
        )

        cur = conn.execute(
            """
            INSERT INTO vehicle_requests(
                customer_id, category, make, model, variant, year, odometer_km, asking_price,
                location, notes, seller_contact_consent, seller_contact_note, photo_file_id,
                estimate_low, estimate_high, estimate_date, data_basis, missing_info, limitations,
                status, created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'evaluated', ?)
            """,
            (
                user["id"],
                payload.category,
                payload.make.strip(),
                payload.model.strip(),
                payload.variant,
                payload.year,
                payload.odometer_km,
                payload.asking_price,
                payload.location.strip(),
                payload.notes,
                1 if payload.seller_contact_consent else 0,
                contact_note,
                payload.photo_file_id,
                valuation["estimate_low"],
                valuation["estimate_high"],
                valuation["estimate_date"],
                valuation["data_basis"],
                json.dumps(valuation["missing_info"]),
                valuation["limitations"],
                now,
            ),
        )
        req_id = cur.lastrowid
        record_audit(conn, user["id"], user["roles"][0], "vehicle_want_evaluated", "vehicle_request", req_id)
        similar = search_listings(
            conn,
            {
                "category": payload.category,
                "make": payload.make,
                "page": 1,
                "page_size": 4,
            },
        )["items"]
        created = _hydrate_request_row(conn.execute("SELECT * FROM vehicle_requests WHERE id = ?", (req_id,)).fetchone())

    return {
        "saved": True,
        "request": created,
        "valuation": valuation,
        "similar_listings": similar,
    }


@router.get("")
def list_my_vehicle_requests(
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            "SELECT * FROM vehicle_requests WHERE customer_id = ? ORDER BY created_at DESC, id DESC",
            (user["id"],),
        ).fetchall()
        return {"requests": [_hydrate_request_row(r) for r in rows]}
    finally:
        conn.close()


@router.get("/{request_id}")
def get_vehicle_request_detail(
    request_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        row = conn.execute("SELECT * FROM vehicle_requests WHERE id = ?", (request_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Evaluation request not found.")
        if row["customer_id"] != user["id"] and "admin" not in user["roles"]:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized to view this evaluation.")

        req = _hydrate_request_row(row)
        valuation = estimate_vehicle_value(
            conn=conn,
            category=req["category"],
            make=req["make"],
            model=req["model"],
            year=req["year"],
            odometer_km=req["odometer_km"],
            variant=req.get("variant"),
            asking_price=req.get("asking_price"),
        )
        similar = search_listings(
            conn,
            {
                "category": req["category"],
                "make": req["make"],
                "page": 1,
                "page_size": 4,
            },
        )["items"]
        return {"saved": True, "request": req, "valuation": valuation, "similar_listings": similar}
    finally:
        conn.close()


@router.delete("/{request_id}")
def delete_vehicle_request(
    request_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        row = conn.execute("SELECT id, customer_id FROM vehicle_requests WHERE id = ?", (request_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Evaluation request not found.")
        if row["customer_id"] != user["id"] and "admin" not in user["roles"]:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized to delete this evaluation.")
        conn.execute("DELETE FROM vehicle_requests WHERE id = ?", (request_id,))
        record_audit(conn, user["id"], user["roles"][0], "vehicle_want_deleted", "vehicle_request", request_id)
    return {"deleted": True, "id": request_id}
