"""Lightweight stdlib PostgREST read adapter for Supabase when DATABASE_URL is not configured."""

from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor
import json
import logging
import os
import time
import urllib.error
import urllib.parse
import urllib.request
from typing import Any, Optional

from app.config import Settings
from app.services.cache import cache_get, cache_set

logger = logging.getLogger("autosphere.supabase_rest")


def _api_key(settings: Settings) -> Optional[str]:
    return settings.supabase_publishable_key or settings.supabase_anon_key or None


def is_rest_fallback_enabled(settings: Settings) -> bool:
    """Use Supabase PostgREST HTTPS API when no direct Postgres DATABASE_URL is set."""
    if settings.is_postgres:
        return False
    if not (settings.supabase_url and _api_key(settings)):
        return False
    flag = os.environ.get("USE_SUPABASE_REST", "").strip().lower()
    if flag in ("1", "true", "yes"):
        return True
    if flag in ("0", "false", "no"):
        return False
    return bool(os.environ.get("VERCEL") or os.environ.get("VERCEL_ENV"))


def _parse_json(raw: Any, fallback: Any) -> Any:
    if isinstance(raw, (dict, list)):
        return raw
    if not raw:
        return fallback
    try:
        return json.loads(raw)
    except (TypeError, ValueError):
        return fallback


def fetch_table(settings: Settings, table: str, params: Optional[dict[str, str]] = None) -> list[dict[str, Any]]:
    base = (settings.supabase_url or "").rstrip("/")
    key = _api_key(settings) or ""
    query = urllib.parse.urlencode(params or {"select": "*"}, safe="(),.*:")
    url = f"{base}/rest/v1/{urllib.parse.quote(table)}?{query}"
    last_exc: Optional[Exception] = None
    for attempt in range(2):
        t0 = time.perf_counter()
        req = urllib.request.Request(
            url,
            headers={
                "apikey": key,
                "Authorization": f"Bearer {key}",
                "Accept": "application/json",
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=12) as resp:
                rows = json.loads(resp.read().decode("utf-8"))
            elapsed_ms = (time.perf_counter() - t0) * 1000.0
            logger.debug("Supabase REST GET %s (%d rows, %.1f ms)", table, len(rows), elapsed_ms)
            return rows
        except urllib.error.HTTPError as exc:
            elapsed_ms = (time.perf_counter() - t0) * 1000.0
            last_exc = exc
            logger.warning("Supabase REST HTTP %s on %s (%.1f ms, attempt %d)", exc.code, table, elapsed_ms, attempt + 1)
            if exc.code < 500 or attempt == 1:
                raise
        except Exception as exc:
            elapsed_ms = (time.perf_counter() - t0) * 1000.0
            last_exc = exc
            logger.warning("Supabase REST error on %s (%.1f ms, attempt %d): %s", table, elapsed_ms, attempt + 1, type(exc).__name__)
            if attempt == 1:
                raise
        time.sleep(0.15)
    raise last_exc  # pragma: no cover


def _fetch_parallel(settings: Settings, specs: list[tuple[str, Optional[dict[str, str]]]]) -> list[list[dict[str, Any]]]:
    if len(specs) <= 1:
        return [fetch_table(settings, t, p) for t, p in specs]
    with ThreadPoolExecutor(max_workers=min(4, len(specs))) as pool:
        futures = [pool.submit(fetch_table, settings, t, p) for t, p in specs]
        return [f.result() for f in futures]


def _bike_image_map(settings: Settings) -> dict[tuple[str, str], str]:
    """Map (lower(brand_name), lower(model_name)) -> primary image URL from Supabase."""
    cache_key = f"supa_rest:{settings.supabase_project_ref or 'default'}:bike_image_map"
    cached = cache_get(cache_key)
    if cached is not None:
        return cached
    models, images = _fetch_parallel(
        settings,
        [
            ("motorcycle_models", {"select": "id,brand_name,model_name,main_image"}),
            ("motorcycle_images", {"select": "motorcycle_model_id,image_path,is_primary", "is_primary": "eq.1"}),
        ],
    )
    primary_by_id = {
        int(i["motorcycle_model_id"]): i["image_path"]
        for i in images
        if i.get("image_path")
    }
    mapping: dict[tuple[str, str], str] = {}
    for m in models:
        url = primary_by_id.get(int(m["id"])) or m.get("main_image")
        if url:
            mapping[(str(m.get("brand_name", "")).strip().lower(), str(m.get("model_name", "")).strip().lower())] = url
    return cache_set(cache_key, mapping, ttl_seconds=60.0)


def _resolve_bike_image(img_map: dict[tuple[str, str], str], make: str, model: str) -> Optional[str]:
    mk_low = make.strip().lower()
    m_low = model.strip().lower()
    k = (mk_low, m_low)
    if k in img_map:
        return img_map[k]
    # Handle brand alias mismatches such as vehicles.make="BMW" vs motorcycle_models.brand_name="BMW Motorrad"
    for (b, m), url in img_map.items():
        brand_match = (b == mk_low) or b.startswith(mk_low) or mk_low.startswith(b)
        if brand_match and m == m_low:
            return url
    for (b, m), url in img_map.items():
        brand_match = (b == mk_low) or b.startswith(mk_low) or mk_low.startswith(b)
        if brand_match and (m in m_low or m_low in m):
            return url
    return None


def list_brands(settings: Settings) -> dict[str, Any]:
    brands = fetch_table(settings, "brands", {"select": "*", "order": "name.asc"})
    models = fetch_table(settings, "motorcycle_models", {"select": "id,brand_id,image_status"})
    counts: dict[int, int] = {}
    verified: dict[int, int] = {}
    for m in models:
        bid = int(m["brand_id"])
        counts[bid] = counts.get(bid, 0) + 1
        if m.get("image_status") == "verified":
            verified[bid] = verified.get(bid, 0) + 1
    out = []
    for b in brands:
        bid = int(b["id"])
        row = dict(b)
        row["model_count"] = counts.get(bid, 0)
        row["verified_images"] = verified.get(bid, 0)
        out.append(row)
    return {"brands": out, "total": len(out)}


def list_motorcycles(
    settings: Settings,
    brand: Optional[str] = None,
    category: Optional[str] = None,
    q: Optional[str] = None,
) -> dict[str, Any]:
    models = fetch_table(
        settings,
        "motorcycle_models",
        {"select": "*", "order": "brand_name.asc,model_name.asc"},
    )
    images = fetch_table(
        settings,
        "motorcycle_images",
        {"select": "motorcycle_model_id,image_path,is_primary", "is_primary": "eq.1"},
    )
    primary_by_id = {
        int(i["motorcycle_model_id"]): i["image_path"]
        for i in images
        if i.get("image_path")
    }
    b_f = brand.strip().lower() if brand else None
    c_f = category.strip().lower() if category else None
    q_f = q.strip().lower() if q else None
    items = []
    for m in models:
        if b_f and str(m.get("brand_name", "")).strip().lower() != b_f:
            continue
        if c_f and str(m.get("bike_category", "")).strip().lower() != c_f:
            continue
        if q_f:
            hay = f"{m.get('brand_name', '')} {m.get('model_name', '')} {m.get('description', '')}".lower()
            if q_f not in hay:
                continue
        d = dict(m)
        primary_img = primary_by_id.get(int(d["id"])) or d.get("main_image")
        d["primary_image_path"] = primary_by_id.get(int(d["id"]))
        d["primary_image_url"] = primary_img
        d["specifications"] = _parse_json(d.pop("specifications_json", "{}"), {})
        items.append(d)
    return {"motorcycles": items, "total": len(items)}


def get_motorcycle(settings: Settings, model_id: int) -> Optional[dict[str, Any]]:
    rows = fetch_table(settings, "motorcycle_models", {"select": "*", "id": f"eq.{model_id}"})
    if not rows:
        return None
    d = dict(rows[0])
    d["specifications"] = _parse_json(d.pop("specifications_json", "{}"), {})
    imgs = fetch_table(
        settings,
        "motorcycle_images",
        {
            "select": "id,image_path,is_primary,sort_order",
            "motorcycle_model_id": f"eq.{model_id}",
            "order": "is_primary.desc,sort_order.asc",
        },
    )
    compat = fetch_table(
        settings,
        "motorcycle_part_compatibility",
        {"select": "spare_part_id,fitment_confidence", "motorcycle_model_id": f"eq.{model_id}"},
    )
    part_ids = {int(c["spare_part_id"]): c.get("fitment_confidence") for c in compat}
    compat_parts = []
    if part_ids:
        parts = fetch_table(settings, "spare_parts", {"select": "*"})
        cats = {int(c["id"]): c["name"] for c in fetch_table(settings, "part_categories", {"select": "id,name"})}
        sups = {int(s["id"]): s["company_name"] for s in fetch_table(settings, "suppliers", {"select": "id,company_name"})}
        for p in parts:
            pid = int(p["id"])
            if pid in part_ids:
                compat_parts.append(
                    {
                        "id": pid,
                        "part_name": p.get("part_name"),
                        "manufacturer": p.get("manufacturer"),
                        "price": p.get("price"),
                        "stock_quantity": p.get("stock_quantity"),
                        "image_path": p.get("image_path"),
                        "category_name": cats.get(int(p["category_id"])),
                        "supplier_name": sups.get(int(p["supplier_id"])),
                        "fitment_confidence": part_ids[pid],
                    }
                )
        compat_parts.sort(key=lambda x: str(x.get("part_name") or ""))
    d["gallery"] = imgs
    d["compatible_parts"] = compat_parts
    return {"motorcycle": d}


def list_suppliers(settings: Settings) -> dict[str, Any]:
    sups = fetch_table(settings, "suppliers", {"select": "*", "order": "company_name.asc"})
    parts = fetch_table(settings, "spare_parts", {"select": "id,supplier_id"})
    counts: dict[int, int] = {}
    for p in parts:
        sid = int(p["supplier_id"])
        counts[sid] = counts.get(sid, 0) + 1
    items = []
    for s in sups:
        d = dict(s)
        d["part_count"] = counts.get(int(d["id"]), 0)
        d["parts_supplied"] = _parse_json(d.pop("parts_supplied_json", "[]"), [])
        d["brand_compatibility"] = _parse_json(d.pop("brand_compatibility_json", "[]"), [])
        items.append(d)
    return {"suppliers": items, "total": len(items)}


def list_part_categories(settings: Settings) -> dict[str, Any]:
    cats = fetch_table(settings, "part_categories", {"select": "*", "order": "name.asc"})
    parts = fetch_table(settings, "spare_parts", {"select": "id,category_id"})
    counts: dict[int, int] = {}
    for p in parts:
        cid = int(p["category_id"])
        counts[cid] = counts.get(cid, 0) + 1
    items = []
    for c in cats:
        d = dict(c)
        d["part_count"] = counts.get(int(d["id"]), 0)
        items.append(d)
    return {"categories": items, "total": len(items)}


def list_bike_brands(settings: Settings) -> dict[str, Any]:
    listings = fetch_table(settings, "vehicle_listings", {"select": "id,vehicle_id,listing_state", "listing_state": "eq.approved"})
    vehicles = {int(v["id"]): v for v in fetch_table(settings, "vehicles", {"select": "id,category,make,model"})}
    by_make: dict[str, dict[str, Any]] = {}
    for l in listings:
        v = vehicles.get(int(l["vehicle_id"]))
        if not v or v.get("category") != "bike":
            continue
        make = str(v.get("make", "")).strip()
        entry = by_make.setdefault(make, {"brand": make, "models": set(), "listing_count": 0})
        entry["models"].add(v.get("model"))
        entry["listing_count"] += 1
    brands = [
        {"brand": k, "model_count": len(v["models"]), "listing_count": v["listing_count"]}
        for k, v in sorted(by_make.items())
    ]
    return {"brands": brands}


def list_bike_models(settings: Settings, brand: Optional[str] = None, q: Optional[str] = None) -> dict[str, Any]:
    listings = fetch_table(
        settings,
        "vehicle_listings",
        {"select": "id,vehicle_id,asking_price,listing_state", "listing_state": "eq.approved", "order": "id.asc"},
    )
    vehicles = {int(v["id"]): v for v in fetch_table(settings, "vehicles", {"select": "*"})}
    img_map = _bike_image_map(settings)
    b_f = brand.strip().lower() if brand else None
    q_f = q.strip().lower() if q else None
    models = []
    for l in listings:
        v = vehicles.get(int(l["vehicle_id"]))
        if not v or v.get("category") != "bike":
            continue
        if b_f and str(v.get("make", "")).strip().lower() != b_f:
            continue
        if q_f:
            hay = f"{v.get('make', '')} {v.get('model', '')} {v.get('variant') or ''}".lower()
            if q_f not in hay:
                continue
        img_url = _resolve_bike_image(img_map, str(v.get("make", "")), str(v.get("model", "")))
        models.append(
            {
                "vehicle_id": v["id"],
                "listing_id": l["id"],
                "brand": v.get("make"),
                "model": v.get("model"),
                "variant": v.get("variant"),
                "year": v.get("year"),
                "engine_spec": v.get("engine_spec"),
                "color": v.get("color"),
                "asking_price": l.get("asking_price"),
                "city": v.get("city"),
                "state": v.get("state"),
                "image_file_id": None,
                "image_url": img_url,
            }
        )
    models.sort(key=lambda x: (str(x.get("brand") or ""), str(x.get("model") or ""), int(x["listing_id"])))
    return {"models": models, "total": len(models)}


def _build_listing_dict(
    l: dict[str, Any],
    v: dict[str, Any],
    img_url: Optional[str],
) -> dict[str, Any]:
    gallery = (
        [
            {
                "id": int(l["id"]),
                "file_id": None,
                "media_role": "exterior",
                "is_primary": True,
                "original_name": f"{v.get('make', '')} {v.get('model', '')}".strip(),
                "url": img_url,
            }
        ]
        if img_url
        else []
    )
    return {
        "id": l["id"],
        "vehicle_id": l["vehicle_id"],
        "seller_id": l.get("seller_id"),
        "seller_type": l.get("seller_type", "dealer"),
        "asking_price": float(l.get("asking_price") or 0),
        "negotiable": bool(l.get("negotiable")),
        "description": l.get("description") or "",
        "document_review_state": l.get("document_review_state", "approved"),
        "listing_state": l.get("listing_state", "approved"),
        "featured": bool(l.get("featured")),
        "is_demo": bool(l.get("is_demo", True)),
        "review_notes": None,
        "created_at": l.get("created_at"),
        "updated_at": l.get("updated_at"),
        "vehicle": v,
        "gallery": gallery,
        "seller": {
            "seller_id": l.get("seller_id"),
            "display_name": "AutoSphere Verified Catalog",
            "seller_type": l.get("seller_type", "dealer"),
            "city": v.get("city"),
            "state": v.get("state"),
            "verified_badges": ["dealer_verified"],
            "reputation": {"rating_avg": 4.8, "review_count": 12, "completed_orders": 8},
            "is_demo": True,
        },
        "completeness": {"score": 92, "label": "High"},
        "approved_inspection": None,
    }


def list_bike_filters(settings: Settings) -> dict[str, Any]:
    cache_key = f"supa_rest:{settings.supabase_project_ref or 'default'}:bikes:filters"
    cached = cache_get(cache_key)
    if cached is not None:
        return cached
    listings, raw_vehicles = _fetch_parallel(
        settings,
        [
            ("vehicle_listings", {"select": "id,vehicle_id", "listing_state": "eq.approved"}),
            ("vehicles", {"select": "id,category,make,city,state", "category": "eq.bike"}),
        ],
    )
    vehicles = {int(v["id"]): v for v in raw_vehicles}
    makes_set: set[str] = set()
    states_set: set[str] = set()
    cities_set: set[str] = set()
    cities_by_state: dict[str, set[str]] = {}
    for l in listings:
        v = vehicles.get(int(l["vehicle_id"]))
        if not v:
            continue
        make = str(v.get("make") or "").strip()
        city = str(v.get("city") or "").strip()
        st = str(v.get("state") or "").strip()
        if make:
            makes_set.add(make)
        if st:
            states_set.add(st)
            cities_by_state.setdefault(st, set())
        if city:
            cities_set.add(city)
            if st:
                cities_by_state.setdefault(st, set()).add(city)
    payload = {
        "makes": sorted(makes_set, key=str.lower),
        "states": sorted(states_set, key=str.lower),
        "cities": sorted(cities_set, key=str.lower),
        "cities_by_state": {k: sorted(v, key=str.lower) for k, v in sorted(cities_by_state.items(), key=lambda kv: kv[0].lower())},
    }
    return cache_set(cache_key, payload, ttl_seconds=60.0)


def list_bike_options(settings: Settings) -> dict[str, Any]:
    cache_key = f"supa_rest:{settings.supabase_project_ref or 'default'}:bikes:options"
    cached = cache_get(cache_key)
    if cached is not None:
        return cached
    listings, raw_vehicles = _fetch_parallel(
        settings,
        [
            ("vehicle_listings", {"select": "id,vehicle_id,asking_price,featured,created_at", "listing_state": "eq.approved"}),
            ("vehicles", {"select": "id,category,year,make,model", "category": "eq.bike"}),
        ],
    )
    vehicles = {int(v["id"]): v for v in raw_vehicles}
    items = []
    for l in listings:
        v = vehicles.get(int(l["vehicle_id"]))
        if not v:
            continue
        items.append(
            {
                "id": l["id"],
                "asking_price": l.get("asking_price"),
                "year": v.get("year"),
                "make": v.get("make"),
                "model": v.get("model"),
                "_featured": bool(l.get("featured")),
                "_created_at": l.get("created_at") or "",
            }
        )
    items.sort(key=lambda x: (0 if x["_featured"] else 1, x["_created_at"]), reverse=False)
    for it in items:
        it.pop("_featured", None)
        it.pop("_created_at", None)
    return cache_set(cache_key, {"items": items}, ttl_seconds=60.0)


def search_listings(settings: Settings, filters: dict[str, Any]) -> dict[str, Any]:
    raw_listings, raw_vehicles = _fetch_parallel(
        settings,
        [
            ("vehicle_listings", {"select": "*", "listing_state": "eq.approved", "order": "id.desc"}),
            ("vehicles", {"select": "*"}),
        ],
    )
    vehicles = {int(v["id"]): v for v in raw_vehicles}
    img_map = _bike_image_map(settings)

    cat = (filters.get("category") or "").strip().lower()
    make = (filters.get("make") or "").strip().lower()
    model = (filters.get("model") or "").strip().lower()
    variant = (filters.get("variant") or "").strip().lower()
    fuel = (filters.get("fuel_type") or "").strip().lower()
    trans = (filters.get("transmission") or "").strip().lower()
    loc = (filters.get("location") or "").strip().lower()
    q = (filters.get("q") or "").strip().lower()
    min_price = filters.get("min_price")
    max_price = filters.get("max_price")
    min_year = filters.get("min_year")
    max_year = filters.get("max_year")
    max_km = filters.get("max_km")

    matched: list[dict[str, Any]] = []
    for l in raw_listings:
        v = vehicles.get(int(l["vehicle_id"]))
        if not v:
            continue
        if cat and str(v.get("category") or "").strip().lower() != cat:
            continue
        if make and make not in str(v.get("make") or "").lower():
            continue
        if model and model not in str(v.get("model") or "").lower():
            continue
        if variant and variant not in str(v.get("variant") or "").lower():
            continue
        if fuel and str(v.get("fuel_type") or "").strip().lower() != fuel:
            continue
        if trans and str(v.get("transmission") or "").strip().lower() != trans:
            continue
        if loc and loc not in f"{v.get('city', '')} {v.get('state', '')}".lower():
            continue
        price = float(l.get("asking_price") or 0)
        year = int(v.get("year") or 0)
        km = int(v.get("odometer_km") or 0)
        if min_price is not None and price < float(min_price):
            continue
        if max_price is not None and price > float(max_price):
            continue
        if min_year is not None and year < int(min_year):
            continue
        if max_year is not None and year > int(max_year):
            continue
        if max_km is not None and km > int(max_km):
            continue
        if q:
            hay = f"{v.get('make', '')} {v.get('model', '')} {v.get('variant') or ''} {l.get('description') or ''} {v.get('city') or ''}".lower()
            if q not in hay:
                continue
        img_url = _resolve_bike_image(img_map, str(v.get("make", "")), str(v.get("model", "")))
        matched.append(_build_listing_dict(l, v, img_url))

    sort = (filters.get("sort") or "newest").strip().lower()
    if sort == "price_asc":
        matched.sort(key=lambda x: x["asking_price"])
    elif sort == "price_desc":
        matched.sort(key=lambda x: -x["asking_price"])
    elif sort == "year_desc":
        matched.sort(key=lambda x: -(int(x["vehicle"].get("year") or 0)))
    elif sort == "km_asc":
        matched.sort(key=lambda x: int(x["vehicle"].get("odometer_km") or 0))
    else:
        matched.sort(key=lambda x: (0 if x["featured"] else 1, -int(x["id"])))

    page = max(1, int(filters.get("page") or 1))
    page_size = max(1, min(100, int(filters.get("page_size") or 12)))
    total = len(matched)
    start = (page - 1) * page_size
    items = matched[start : start + page_size]
    total_pages = max(1, (total + page_size - 1) // page_size)
    return {
        "items": items,
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": total_pages,
    }


def get_listing_detail(settings: Settings, listing_id: int) -> Optional[dict[str, Any]]:
    rows = fetch_table(settings, "vehicle_listings", {"select": "*", "id": f"eq.{listing_id}"})
    if not rows:
        return None
    l = rows[0]
    v_rows = fetch_table(settings, "vehicles", {"select": "*", "id": f"eq.{l['vehicle_id']}"})
    if not v_rows:
        return None
    img_map = _bike_image_map(settings)
    img_url = _resolve_bike_image(img_map, str(v_rows[0].get("make", "")), str(v_rows[0].get("model", "")))
    return _build_listing_dict(l, v_rows[0], img_url)
