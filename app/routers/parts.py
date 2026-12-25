"""Smart Parts Finder REST API endpoints."""

from __future__ import annotations

from typing import Optional
from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status

from app.config import Settings
from app.db import db_transaction, get_connection, utc_now_iso
from app.schemas import PartListingCreateRequest, PartOrderCreateRequest
from app.security import get_current_user, get_current_user_optional, get_settings, require_roles
from app.services.cache import cache_get, cache_set, db_cache_scope
from app.services.intelligence import classify_part_image_assistive
from app.services.parts import (
    create_part_listing,
    create_simulated_part_order,
    get_part_product_detail,
    get_parts_company_products,
    list_parts_companies,
    search_parts,
)

router = APIRouter(prefix="/api/parts", tags=["parts"])


@router.get("")
def find_parts(
    garage_vehicle_id: Optional[int] = None,
    vehicle_category: Optional[str] = None,
    make: Optional[str] = None,
    model: Optional[str] = None,
    year: Optional[int] = None,
    variant: Optional[str] = None,
    engine_spec: Optional[str] = None,
    system_zone: Optional[str] = None,
    condition: Optional[str] = None,
    oem_number: Optional[str] = None,
    q: Optional[str] = None,
    user: Optional[dict] = Depends(get_current_user_optional),
    settings: Settings = Depends(get_settings),
):
    filters = {
        "garage_vehicle_id": garage_vehicle_id,
        "vehicle_category": vehicle_category,
        "make": make,
        "model": model,
        "year": year,
        "variant": variant,
        "engine_spec": engine_spec,
        "system_zone": system_zone,
        "condition": condition,
        "oem_number": oem_number,
        "q": q,
    }
    if garage_vehicle_id is None:
        cache_key = f"{db_cache_scope(settings.database_path)}:parts:search:{tuple(sorted(filters.items()))}"
        cached = cache_get(cache_key)
        if cached is not None:
            return cached
        conn = get_connection(settings.database_path)
        try:
            res = search_parts(conn, filters, None)
            return cache_set(cache_key, res, ttl_seconds=30.0)
        finally:
            conn.close()

    conn = get_connection(settings.database_path)
    try:
        return search_parts(conn, filters, user)
    finally:
        conn.close()


@router.get("/companies")
def get_parts_companies(settings: Settings = Depends(get_settings)):
    cache_key = f"{db_cache_scope(settings.database_path)}:parts:companies"
    cached = cache_get(cache_key)
    if cached is not None:
        return cached
    conn = get_connection(settings.database_path)
    try:
        companies = list_parts_companies(conn, active_only=True)
        return cache_set(cache_key, {"companies": companies, "total": len(companies)}, ttl_seconds=60.0)
    finally:
        conn.close()


@router.get("/companies/{company_id}/products")
def get_company_catalog(company_id: int, settings: Settings = Depends(get_settings)):
    conn = get_connection(settings.database_path)
    try:
        return get_parts_company_products(conn, company_id)
    finally:
        conn.close()


@router.get("/products")
def list_part_products(
    garage_vehicle_id: Optional[int] = None,
    vehicle_category: Optional[str] = None,
    make: Optional[str] = None,
    model: Optional[str] = None,
    year: Optional[int] = None,
    variant: Optional[str] = None,
    engine_spec: Optional[str] = None,
    system_zone: Optional[str] = None,
    condition: Optional[str] = None,
    oem_number: Optional[str] = None,
    q: Optional[str] = None,
    user: Optional[dict] = Depends(get_current_user_optional),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        return search_parts(
            conn,
            {
                "garage_vehicle_id": garage_vehicle_id,
                "vehicle_category": vehicle_category,
                "make": make,
                "model": model,
                "year": year,
                "variant": variant,
                "engine_spec": engine_spec,
                "system_zone": system_zone,
                "condition": condition,
                "oem_number": oem_number,
                "q": q,
            },
            user,
        )
    finally:
        conn.close()


@router.get("/products/{part_id}")
def get_part_product(part_id: int, settings: Settings = Depends(get_settings)):
    conn = get_connection(settings.database_path)
    try:
        return {"product": get_part_product_detail(conn, part_id)}
    finally:
        conn.close()


@router.post("/listings", status_code=status.HTTP_201_CREATED)
def add_part_listing(
    payload: PartListingCreateRequest,
    user: dict = Depends(require_roles("parts_seller", "admin")),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        listing = create_part_listing(conn, payload.model_dump(), user)
    return {"part_listing": listing}


@router.post("/orders", status_code=status.HTTP_201_CREATED)
def order_part(
    payload: PartOrderCreateRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path, immediate=True) as conn:
        order = create_simulated_part_order(conn, payload.model_dump(), user)
    return {"order": order}


@router.get("/alerts")
def list_part_alerts(
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            """
            SELECT paa.id, paa.part_id, paa.garage_vehicle_id, paa.created_at,
                   p.name AS part_name, p.brand, p.oem_number, p.system_zone,
                   (SELECT COUNT(*) FROM part_listings pl WHERE pl.part_id = p.id AND pl.status = 'active' AND pl.stock_qty > 0) AS active_listings_count
            FROM part_availability_alerts paa
            JOIN parts p ON p.id = paa.part_id
            WHERE paa.user_id = ? AND paa.active = 1
            ORDER BY paa.created_at DESC
            """,
            (user["id"],),
        ).fetchall()
        return {"alerts": [dict(r) for r in rows]}
    finally:
        conn.close()


@router.post("/{part_id}/alerts", status_code=status.HTTP_201_CREATED)
def toggle_part_alert(
    part_id: int,
    garage_vehicle_id: Optional[int] = None,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        part = conn.execute("SELECT id FROM parts WHERE id = ?", (part_id,)).fetchone()
        if not part:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Part not found.")
        if garage_vehicle_id is not None:
            gv = conn.execute("SELECT owner_id FROM user_garage_vehicles WHERE id = ?", (garage_vehicle_id,)).fetchone()
            if not gv or (gv["owner_id"] != user["id"] and "admin" not in user["roles"]):
                raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Unauthorized garage vehicle reference.")
        conn.execute(
            """
            INSERT INTO part_availability_alerts(user_id, part_id, garage_vehicle_id, active, created_at)
            VALUES (?, ?, ?, 1, ?)
            ON CONFLICT(user_id, part_id) DO UPDATE SET active = 1, garage_vehicle_id = excluded.garage_vehicle_id
            """,
            (user["id"], part_id, garage_vehicle_id, utc_now_iso()),
        )
    return {"alert_active": True, "part_id": part_id}


@router.delete("/{part_id}/alerts")
def remove_part_alert(
    part_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        conn.execute(
            "UPDATE part_availability_alerts SET active = 0 WHERE user_id = ? AND part_id = ?",
            (user["id"], part_id),
        )
    return {"alert_active": False, "part_id": part_id}


@router.post("/identify-image")
async def identify_part_image(
    file: UploadFile = File(...),
    hint_text: str = Form(""),
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    data = await file.read()
    if not data or len(data) > settings.max_upload_bytes:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid or oversized image file.")
    try:
        analysis = classify_part_image_assistive(data, file.filename or "part.jpg", hint_text)
    except Exception:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Unable to read image. Upload a valid JPEG, PNG, or WEBP image.")

    zones = [s["system_zone"] for s in analysis["suggestions"]]
    conn = get_connection(settings.database_path)
    try:
        if zones:
            placeholders = ",".join("?" for _ in zones)
            candidates = [
                dict(r)
                for r in conn.execute(
                    f"SELECT id, name, category, system_zone, oem_number, brand FROM parts WHERE system_zone IN ({placeholders}) LIMIT 6",
                    zones,
                ).fetchall()
            ]
        else:
            candidates = []
    finally:
        conn.close()

    analysis["candidate_parts"] = candidates
    return analysis
