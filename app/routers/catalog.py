"""Normalized catalog REST API endpoints (brands, motorcycle_models, suppliers, part_categories, spare_parts)."""

from __future__ import annotations

import json
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status

from app.adapters import supabase_rest
from app.config import Settings
from app.db import get_connection
from app.security import get_settings

router = APIRouter(prefix="/api/catalog", tags=["catalog"])


def _parse_json(raw: Optional[str], fallback):
    if not raw:
        return fallback
    try:
        return json.loads(raw)
    except (TypeError, ValueError):
        return fallback


@router.get("/brands")
def list_brands(settings: Settings = Depends(get_settings)):
    if supabase_rest.is_rest_fallback_enabled(settings):
        return supabase_rest.list_brands(settings)
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            """
            SELECT b.*,
                   COUNT(m.id) AS model_count,
                   SUM(CASE WHEN m.image_status = 'verified' THEN 1 ELSE 0 END) AS verified_images
            FROM brands b
            LEFT JOIN motorcycle_models m ON m.brand_id = b.id
            GROUP BY b.id
            ORDER BY b.name ASC
            """
        ).fetchall()
        return {"brands": [dict(r) for r in rows], "total": len(rows)}
    finally:
        conn.close()


@router.get("/motorcycles")
def list_motorcycles(
    brand: Optional[str] = None,
    category: Optional[str] = None,
    q: Optional[str] = None,
    settings: Settings = Depends(get_settings),
):
    if supabase_rest.is_rest_fallback_enabled(settings):
        return supabase_rest.list_motorcycles(settings, brand=brand, category=category, q=q)
    conn = get_connection(settings.database_path)
    try:
        clauses = ["1=1"]
        args: list = []
        if brand:
            clauses.append("LOWER(m.brand_name) = ?")
            args.append(brand.strip().lower())
        if category:
            clauses.append("LOWER(m.bike_category) = ?")
            args.append(category.strip().lower())
        if q:
            like = f"%{q.strip().lower()}%"
            clauses.append("(LOWER(m.brand_name) LIKE ? OR LOWER(m.model_name) LIKE ? OR LOWER(m.description) LIKE ?)")
            args.extend([like, like, like])
        rows = conn.execute(
            f"""
            SELECT m.*,
                   mi.image_path AS primary_image_path,
                   COALESCE(NULLIF(mi.image_path, ''), m.main_image) AS primary_image_url
            FROM motorcycle_models m
            LEFT JOIN motorcycle_images mi
              ON mi.motorcycle_model_id = m.id AND mi.is_primary = 1
            WHERE {' AND '.join(clauses)}
            ORDER BY m.brand_name ASC, m.model_name ASC
            """,
            args,
        ).fetchall()
        items = []
        for r in rows:
            d = dict(r)
            d["specifications"] = _parse_json(d.pop("specifications_json", "{}"), {})
            items.append(d)
        return {"motorcycles": items, "total": len(items)}
    finally:
        conn.close()


@router.get("/motorcycles/{model_id}")
def get_motorcycle(model_id: int, settings: Settings = Depends(get_settings)):
    if supabase_rest.is_rest_fallback_enabled(settings):
        res = supabase_rest.get_motorcycle(settings, model_id)
        if not res:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Motorcycle model not found.")
        return res
    conn = get_connection(settings.database_path)
    try:
        row = conn.execute("SELECT * FROM motorcycle_models WHERE id = ?", (model_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Motorcycle model not found.")
        d = dict(row)
        d["specifications"] = _parse_json(d.pop("specifications_json", "{}"), {})
        imgs = conn.execute(
            "SELECT id, image_path, is_primary, sort_order FROM motorcycle_images WHERE motorcycle_model_id = ? ORDER BY is_primary DESC, sort_order ASC",
            (model_id,),
        ).fetchall()
        compat_parts = conn.execute(
            """
            SELECT sp.id, sp.part_name, sp.manufacturer, sp.price, sp.stock_quantity, sp.image_path,
                   pc.name AS category_name, s.company_name AS supplier_name, mpc.fitment_confidence
            FROM motorcycle_part_compatibility mpc
            JOIN spare_parts sp ON sp.id = mpc.spare_part_id
            JOIN part_categories pc ON pc.id = sp.category_id
            JOIN suppliers s ON s.id = sp.supplier_id
            WHERE mpc.motorcycle_model_id = ?
            ORDER BY sp.part_name ASC
            """,
            (model_id,),
        ).fetchall()
        d["gallery"] = [dict(i) for i in imgs]
        d["compatible_parts"] = [dict(p) for p in compat_parts]
        return {"motorcycle": d}
    finally:
        conn.close()


@router.get("/suppliers")
def list_suppliers(settings: Settings = Depends(get_settings)):
    if supabase_rest.is_rest_fallback_enabled(settings):
        return supabase_rest.list_suppliers(settings)
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            """
            SELECT s.*, COUNT(sp.id) AS part_count
            FROM suppliers s
            LEFT JOIN spare_parts sp ON sp.supplier_id = s.id
            GROUP BY s.id
            ORDER BY s.company_name ASC
            """
        ).fetchall()
        items = []
        for r in rows:
            d = dict(r)
            d["parts_supplied"] = _parse_json(d.pop("parts_supplied_json", "[]"), [])
            d["brand_compatibility"] = _parse_json(d.pop("brand_compatibility_json", "[]"), [])
            items.append(d)
        return {"suppliers": items, "total": len(items)}
    finally:
        conn.close()


@router.get("/part-categories")
def list_part_categories(settings: Settings = Depends(get_settings)):
    if supabase_rest.is_rest_fallback_enabled(settings):
        return supabase_rest.list_part_categories(settings)
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            """
            SELECT pc.*, COUNT(sp.id) AS part_count
            FROM part_categories pc
            LEFT JOIN spare_parts sp ON sp.category_id = pc.id
            GROUP BY pc.id
            ORDER BY pc.name ASC
            """
        ).fetchall()
        return {"categories": [dict(r) for r in rows], "total": len(rows)}
    finally:
        conn.close()


@router.get("/parts")
def list_spare_parts(
    category: Optional[str] = None,
    supplier: Optional[str] = None,
    model_id: Optional[int] = None,
    q: Optional[str] = None,
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        clauses = ["1=1"]
        args: list = []
        joins = ""
        if category:
            clauses.append("(LOWER(pc.slug) = ? OR LOWER(pc.name) = ?)")
            c = category.strip().lower()
            args.extend([c, c])
        if supplier:
            clauses.append("(LOWER(s.slug) = ? OR LOWER(s.company_name) LIKE ?)")
            sv = supplier.strip().lower()
            args.extend([sv, f"%{sv}%"])
        if model_id is not None:
            joins += " JOIN motorcycle_part_compatibility mpc ON mpc.spare_part_id = sp.id AND mpc.motorcycle_model_id = ? "
            args.insert(0, model_id)
        if q:
            like = f"%{q.strip().lower()}%"
            clauses.append("(LOWER(sp.part_name) LIKE ? OR LOWER(sp.manufacturer) LIKE ? OR LOWER(sp.description) LIKE ?)")
            args.extend([like, like, like])
        rows = conn.execute(
            f"""
            SELECT sp.*, pc.name AS category_name, pc.slug AS category_slug,
                   s.company_name AS supplier_name, s.website AS supplier_website
            FROM spare_parts sp
            JOIN part_categories pc ON pc.id = sp.category_id
            JOIN suppliers s ON s.id = sp.supplier_id
            {joins}
            WHERE {' AND '.join(clauses)}
            ORDER BY sp.part_name ASC
            """,
            args,
        ).fetchall()
        items = []
        for r in rows:
            d = dict(r)
            d["specifications"] = _parse_json(d.pop("specifications_json", "{}"), {})
            compat = conn.execute(
                """
                SELECT m.id, m.brand_name, m.model_name, mpc.fitment_confidence
                FROM motorcycle_part_compatibility mpc
                JOIN motorcycle_models m ON m.id = mpc.motorcycle_model_id
                WHERE mpc.spare_part_id = ?
                ORDER BY m.brand_name, m.model_name
                """,
                (d["id"],),
            ).fetchall()
            d["compatible_models"] = [dict(c) for c in compat]
            items.append(d)
        return {"parts": items, "total": len(items)}
    finally:
        conn.close()


@router.get("/audit")
def catalog_image_audit(settings: Settings = Depends(get_settings)):
    conn = get_connection(settings.database_path)
    try:
        missing_bikes = [
            f"{r['brand_name']} {r['model_name']}"
            for r in conn.execute(
                "SELECT brand_name, model_name FROM motorcycle_models WHERE image_status != 'verified' OR main_image IS NULL ORDER BY brand_name, model_name"
            ).fetchall()
        ]
        missing_parts = [
            f"{r['manufacturer']} — {r['part_name']}"
            for r in conn.execute(
                "SELECT manufacturer, part_name FROM spare_parts WHERE image_status != 'verified' OR image_path IS NULL ORDER BY part_name"
            ).fetchall()
        ]
        return {
            "brands_count": conn.execute("SELECT COUNT(*) AS cnt FROM brands").fetchone()["cnt"],
            "motorcycle_models_count": conn.execute("SELECT COUNT(*) AS cnt FROM motorcycle_models").fetchone()["cnt"],
            "verified_motorcycle_images": conn.execute("SELECT COUNT(*) AS cnt FROM motorcycle_models WHERE image_status = 'verified' AND main_image IS NOT NULL").fetchone()["cnt"],
            "missing_motorcycle_images": missing_bikes,
            "suppliers_count": conn.execute("SELECT COUNT(*) AS cnt FROM suppliers").fetchone()["cnt"],
            "part_categories_count": conn.execute("SELECT COUNT(*) AS cnt FROM part_categories").fetchone()["cnt"],
            "spare_parts_count": conn.execute("SELECT COUNT(*) AS cnt FROM spare_parts").fetchone()["cnt"],
            "verified_part_images": conn.execute("SELECT COUNT(*) AS cnt FROM spare_parts WHERE image_status = 'verified' AND image_path IS NOT NULL").fetchone()["cnt"],
            "missing_part_images": missing_parts,
        }
    finally:
        conn.close()
