"""Vehicle marketplace REST API endpoints."""

from __future__ import annotations

from typing import Optional
from fastapi import APIRouter, Depends, Query, status

from app.adapters import supabase_rest
from app.config import Settings
from app.db import db_transaction, get_connection
from app.schemas import ListingModerationRequest, VehicleListingCreateRequest
from app.security import get_current_user, get_current_user_optional, get_settings, require_roles
from app.services.cache import cache_get, cache_invalidate_prefix, cache_set, db_cache_scope
from app.services.marketplace import create_listing, get_listing_detail, moderate_listing, search_listings

router = APIRouter(prefix="/api/listings", tags=["marketplace"])
bikes_router = APIRouter(prefix="/api/bikes", tags=["bikes"])


@bikes_router.get("/filters")
def list_bike_filter_options(settings: Settings = Depends(get_settings)):
    """Return distinct makes, states, and cities from approved motorcycle listings."""
    cache_key = f"{db_cache_scope(settings.database_path)}:bikes:filters"
    cached = cache_get(cache_key)
    if cached is not None:
        return cached
    if supabase_rest.is_rest_fallback_enabled(settings):
        return cache_set(cache_key, supabase_rest.list_bike_filters(settings), ttl_seconds=60.0)
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            """
            SELECT DISTINCT v.make, v.city, v.state
            FROM vehicles v
            JOIN vehicle_listings vl ON vl.vehicle_id = v.id
            WHERE v.category = 'bike' AND vl.listing_state = 'approved'
            ORDER BY v.make ASC, v.state ASC, v.city ASC
            """
        ).fetchall()
        makes_set: set[str] = set()
        states_set: set[str] = set()
        cities_set: set[str] = set()
        cities_by_state: dict[str, set[str]] = {}
        for r in rows:
            make = (r["make"] or "").strip()
            city = (r["city"] or "").strip()
            state = (r["state"] or "").strip()
            if make:
                makes_set.add(make)
            if state:
                states_set.add(state)
                cities_by_state.setdefault(state, set())
            if city:
                cities_set.add(city)
                if state:
                    cities_by_state.setdefault(state, set()).add(city)
        payload = {
            "makes": sorted(makes_set, key=str.lower),
            "states": sorted(states_set, key=str.lower),
            "cities": sorted(cities_set, key=str.lower),
            "cities_by_state": {k: sorted(v, key=str.lower) for k, v in sorted(cities_by_state.items(), key=lambda kv: kv[0].lower())},
        }
        return cache_set(cache_key, payload, ttl_seconds=60.0)
    finally:
        conn.close()


@bikes_router.get("/brands")
def list_bike_brands(settings: Settings = Depends(get_settings)):
    if supabase_rest.is_rest_fallback_enabled(settings):
        return supabase_rest.list_bike_brands(settings)
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            """
            SELECT v.make AS brand,
                   COUNT(DISTINCT v.model) AS model_count,
                   COUNT(DISTINCT vl.id) AS listing_count
            FROM vehicles v
            JOIN vehicle_listings vl ON vl.vehicle_id = v.id
            WHERE v.category = 'bike' AND vl.listing_state = 'approved'
            GROUP BY v.make
            ORDER BY v.make ASC
            """
        ).fetchall()
        return {"brands": [dict(r) for r in rows]}
    finally:
        conn.close()


@bikes_router.get("/models")
def list_bike_models(
    brand: Optional[str] = None,
    q: Optional[str] = None,
    settings: Settings = Depends(get_settings),
):
    if supabase_rest.is_rest_fallback_enabled(settings):
        return supabase_rest.list_bike_models(settings, brand=brand, q=q)
    conn = get_connection(settings.database_path)
    try:
        clauses = ["v.category = 'bike'", "vl.listing_state = 'approved'"]
        args: list = []
        if brand:
            clauses.append("LOWER(v.make) = ?")
            args.append(brand.strip().lower())
        if q:
            like = f"%{q.strip().lower()}%"
            clauses.append("(LOWER(v.make) LIKE ? OR LOWER(v.model) LIKE ? OR LOWER(COALESCE(v.variant, '')) LIKE ?)")
            args.extend([like, like, like])
        rows = conn.execute(
            f"""
            SELECT v.id AS vehicle_id,
                   vl.id AS listing_id,
                   v.make AS brand,
                   v.model,
                   v.variant,
                   v.year,
                   v.engine_spec,
                   v.color,
                   vl.asking_price,
                   v.city,
                   v.state,
                   lm.file_id AS image_file_id
            FROM vehicles v
            JOIN vehicle_listings vl ON vl.vehicle_id = v.id
            LEFT JOIN listing_media lm ON lm.listing_id = vl.id AND lm.is_primary = 1 AND lm.is_private_doc = 0
            WHERE {' AND '.join(clauses)}
            ORDER BY v.make ASC, v.model ASC, vl.id ASC
            """,
            args,
        ).fetchall()
        models = []
        for r in rows:
            d = dict(r)
            d["image_url"] = f"/api/files/{d['image_file_id']}" if d.get("image_file_id") else None
            models.append(d)
        return {"models": models, "total": len(models)}
    finally:
        conn.close()


@bikes_router.get("/options")
def list_bike_compare_options(settings: Settings = Depends(get_settings)):
    """Lightweight motorcycle options for Compare dropdowns without fetching full enriched payloads."""
    cache_key = f"{db_cache_scope(settings.database_path)}:bikes:options"
    cached = cache_get(cache_key)
    if cached is not None:
        return cached
    if supabase_rest.is_rest_fallback_enabled(settings):
        return cache_set(cache_key, supabase_rest.list_bike_options(settings), ttl_seconds=60.0)
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            """
            SELECT vl.id, vl.asking_price, v.year, v.make, v.model
            FROM vehicle_listings vl
            JOIN vehicles v ON v.id = vl.vehicle_id
            WHERE v.category = 'bike' AND vl.listing_state = 'approved'
            ORDER BY vl.featured DESC, vl.created_at DESC
            """
        ).fetchall()
        payload = {"items": [dict(r) for r in rows]}
        return cache_set(cache_key, payload, ttl_seconds=60.0)
    finally:
        conn.close()


@router.get("")
def browse_listings(
    ids: Optional[str] = None,
    category: Optional[str] = None,
    make: Optional[str] = None,
    model: Optional[str] = None,
    variant: Optional[str] = None,
    fuel_type: Optional[str] = None,
    transmission: Optional[str] = None,
    location: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    min_year: Optional[int] = None,
    max_year: Optional[int] = None,
    max_km: Optional[int] = None,
    q: Optional[str] = None,
    sort: str = "newest",
    page: int = Query(1, ge=1),
    page_size: int = Query(12, ge=1, le=100),
    settings: Settings = Depends(get_settings),
):
    parsed_ids = None
    if ids:
        parsed_ids = tuple(
            int(x.strip()) for x in ids.split(",") if x.strip().isdigit() and int(x.strip()) > 0
        )
    filters = {
        "ids": parsed_ids,
        "category": category,
        "make": make,
        "model": model,
        "variant": variant,
        "fuel_type": fuel_type,
        "transmission": transmission,
        "location": location,
        "min_price": min_price,
        "max_price": max_price,
        "min_year": min_year,
        "max_year": max_year,
        "max_km": max_km,
        "q": q,
        "sort": sort,
        "page": page,
        "page_size": page_size,
    }
    cache_key = f"{db_cache_scope(settings.database_path)}:listings:{tuple(sorted(filters.items()))}"
    cached = cache_get(cache_key)
    if cached is not None:
        return cached
    if supabase_rest.is_rest_fallback_enabled(settings):
        return cache_set(cache_key, supabase_rest.search_listings(settings, filters), ttl_seconds=60.0)
    conn = get_connection(settings.database_path)
    try:
        result = search_listings(conn, filters)
        return cache_set(cache_key, result, ttl_seconds=60.0)
    finally:
        conn.close()


@router.get("/mine")
def my_listings(
    user: dict = Depends(require_roles("individual_seller", "dealer", "admin")),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        return search_listings(conn, {"page": 1, "page_size": 50}, seller_id_only=user["id"])
    finally:
        conn.close()


@router.get("/{listing_id}")
def listing_detail(
    listing_id: int,
    user: Optional[dict] = Depends(get_current_user_optional),
    settings: Settings = Depends(get_settings),
):
    if user is None:
        cache_key = f"{db_cache_scope(settings.database_path)}:listings:detail:{listing_id}"
        cached = cache_get(cache_key)
        if cached is not None:
            return cached
        if supabase_rest.is_rest_fallback_enabled(settings):
            detail = supabase_rest.get_listing_detail(settings, listing_id)
            if not detail:
                from fastapi import HTTPException
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Listing not found.")
            return cache_set(cache_key, {"listing": detail}, ttl_seconds=60.0)
        conn = get_connection(settings.database_path)
        try:
            payload = {"listing": get_listing_detail(conn, listing_id, None)}
            return cache_set(cache_key, payload, ttl_seconds=60.0)
        finally:
            conn.close()

    conn = get_connection(settings.database_path)
    try:
        return {"listing": get_listing_detail(conn, listing_id, user)}
    finally:
        conn.close()


@router.post("", status_code=status.HTTP_201_CREATED)
def submit_listing(
    payload: VehicleListingCreateRequest,
    user: dict = Depends(require_roles("individual_seller", "dealer", "admin")),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        listing = create_listing(conn, payload.model_dump(), user)
    scope = db_cache_scope(settings.database_path)
    cache_invalidate_prefix(f"{scope}:listings:")
    cache_invalidate_prefix(f"{scope}:bikes:")
    return {"listing": listing}


@router.patch("/{listing_id}/moderate")
def update_listing_state(
    listing_id: int,
    payload: ListingModerationRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        listing = moderate_listing(
            conn,
            listing_id=listing_id,
            new_state=payload.listing_state,
            actor=user,
            document_review_state=payload.document_review_state,
            featured=payload.featured,
            review_notes=payload.review_notes,
        )
    scope = db_cache_scope(settings.database_path)
    cache_invalidate_prefix(f"{scope}:listings:")
    cache_invalidate_prefix(f"{scope}:bikes:")
    cache_invalidate_prefix(f"{scope}:pubfile:")
    return {"listing": listing}
