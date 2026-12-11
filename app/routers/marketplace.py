"""Vehicle marketplace REST API endpoints."""

from __future__ import annotations

from typing import Optional
from fastapi import APIRouter, Depends, Query, status

from app.config import Settings
from app.db import db_transaction, get_connection
from app.schemas import ListingModerationRequest, VehicleListingCreateRequest
from app.security import get_current_user, get_current_user_optional, get_settings, require_roles
from app.services.marketplace import create_listing, get_listing_detail, moderate_listing, search_listings

router = APIRouter(prefix="/api/listings", tags=["marketplace"])


@router.get("")
def browse_listings(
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
    conn = get_connection(settings.database_path)
    try:
        return search_listings(
            conn,
            {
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
            },
        )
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
    return {"listing": listing}
