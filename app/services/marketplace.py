"""Marketplace domain logic: vehicle search, seller trust separation, listing moderation."""

from __future__ import annotations

import sqlite3
from typing import Any, Optional

from fastapi import HTTPException, status

from app.db import utc_now_iso
from app.services.audit import create_notification, record_audit, record_status_change
from app.services.intelligence import compute_listing_completeness


def _get_seller_trust_summary(conn: sqlite3.Connection, seller_id: int, seller_type: str) -> dict[str, Any]:
    user = conn.execute(
        "SELECT id, full_name, city, state, is_demo FROM users WHERE id = ?",
        (seller_id,),
    ).fetchone()
    sp = conn.execute("SELECT * FROM seller_profiles WHERE user_id = ?", (seller_id,)).fetchone()
    dp = conn.execute("SELECT business_name, city, state FROM dealer_profiles WHERE user_id = ?", (seller_id,)).fetchone()
    badges = [
        r["badge_type"]
        for r in conn.execute(
            """
            SELECT DISTINCT badge_type
            FROM verification_records
            WHERE user_id = ? AND status = 'approved'
            ORDER BY badge_type
            """,
            (seller_id,),
        ).fetchall()
    ]
    rev = conn.execute(
        "SELECT COUNT(*) AS cnt, COALESCE(AVG(rating), 0) AS avg_r FROM reviews WHERE target_user_id = ?",
        (seller_id,),
    ).fetchone()
    completed_orders = conn.execute(
        "SELECT COUNT(*) AS cnt FROM orders WHERE seller_id = ? AND order_status IN ('confirmed_simulated', 'completed_simulated')",
        (seller_id,),
    ).fetchone()["cnt"]

    return {
        "seller_id": seller_id,
        "display_name": dp["business_name"] if (seller_type == "dealer" and dp) else (user["full_name"] if user else "Seller"),
        "seller_type": seller_type,
        "city": (dp["city"] if dp else None) or (user["city"] if user else None),
        "state": (dp["state"] if dp else None) or (user["state"] if user else None),
        "verified_badges": badges,
        "reputation": {
            "rating_avg": round(float(rev["avg_r"]), 2) if rev["cnt"] else (float(sp["rating_avg"]) if sp else 0.0),
            "review_count": int(rev["cnt"]),
            "completed_orders": int(completed_orders),
        },
        "is_demo": bool(user["is_demo"]) if user else False,
    }


def _enrich_listing(conn: sqlite3.Connection, row: sqlite3.Row, include_private_docs: bool = False) -> dict[str, Any]:
    data = dict(row)
    vehicle = dict(conn.execute("SELECT * FROM vehicles WHERE id = ?", (data["vehicle_id"],)).fetchone())
    media_rows = conn.execute(
        """
        SELECT lm.id, lm.file_id, lm.media_role, lm.is_primary, lm.is_private_doc, uf.original_name, uf.mime_type
        FROM listing_media lm
        JOIN uploaded_files uf ON uf.id = lm.file_id
        WHERE lm.listing_id = ?
        ORDER BY lm.is_primary DESC, lm.sort_order ASC, lm.id ASC
        """,
        (data["id"],),
    ).fetchall()

    gallery = []
    private_docs = []
    for m in media_rows:
        item = {
            "id": m["id"],
            "file_id": m["file_id"],
            "media_role": m["media_role"],
            "is_primary": bool(m["is_primary"]),
            "original_name": m["original_name"],
            "url": f"/api/files/{m['file_id']}",
        }
        if m["is_private_doc"]:
            if include_private_docs:
                private_docs.append(item)
        else:
            gallery.append(item)

    seller_trust = _get_seller_trust_summary(conn, data["seller_id"], data["seller_type"])
    completeness = compute_listing_completeness(vehicle, data, len(gallery), seller_trust["verified_badges"])

    approved_ppi = conn.execute(
        """
        SELECT ib.id AS booking_id, ir.recommendation, ir.report_date, ir.version
        FROM inspection_bookings ib
        JOIN inspection_reports ir ON ir.booking_id = ib.id
        WHERE ib.listing_id = ? AND ir.review_status = 'approved'
        ORDER BY ir.version DESC LIMIT 1
        """,
        (data["id"],),
    ).fetchone()

    result = {
        "id": data["id"],
        "vehicle_id": data["vehicle_id"],
        "seller_id": data["seller_id"],
        "seller_type": data["seller_type"],
        "asking_price": data["asking_price"],
        "negotiable": bool(data["negotiable"]),
        "description": data["description"],
        "document_review_state": data["document_review_state"],
        "listing_state": data["listing_state"],
        "featured": bool(data["featured"]),
        "is_demo": bool(data["is_demo"]),
        "review_notes": data["review_notes"] if include_private_docs else None,
        "created_at": data["created_at"],
        "updated_at": data["updated_at"],
        "vehicle": vehicle,
        "gallery": gallery,
        "seller": seller_trust,
        "completeness": completeness,
        "approved_inspection": dict(approved_ppi) if approved_ppi else None,
    }
    if include_private_docs:
        result["private_docs"] = private_docs
    return result


def _enrich_joined_listings(
    conn: sqlite3.Connection,
    rows: list[sqlite3.Row],
    include_private_docs: bool = False,
) -> list[dict[str, Any]]:
    if not rows:
        return []

    listing_ids = [r["id"] for r in rows]
    seller_ids = list({r["seller_id"] for r in rows})
    l_ph = ",".join("?" for _ in listing_ids)
    s_ph = ",".join("?" for _ in seller_ids)

    media_by_listing: dict[int, list[sqlite3.Row]] = {lid: [] for lid in listing_ids}
    for m in conn.execute(
        f"""
        SELECT lm.listing_id, lm.id, lm.file_id, lm.media_role, lm.is_primary, lm.is_private_doc, uf.original_name
        FROM listing_media lm
        JOIN uploaded_files uf ON uf.id = lm.file_id
        WHERE lm.listing_id IN ({l_ph})
        ORDER BY lm.is_primary DESC, lm.sort_order ASC, lm.id ASC
        """,
        listing_ids,
    ).fetchall():
        media_by_listing[m["listing_id"]].append(m)

    badges_map: dict[int, list[str]] = {sid: [] for sid in seller_ids}
    for b in conn.execute(
        f"""
        SELECT DISTINCT user_id, badge_type
        FROM verification_records
        WHERE user_id IN ({s_ph}) AND status = 'approved'
        ORDER BY badge_type
        """,
        seller_ids,
    ).fetchall():
        badges_map[b["user_id"]].append(b["badge_type"])

    ppi_map: dict[int, dict[str, Any]] = {}
    for ppi in conn.execute(
        f"""
        SELECT ib.listing_id, ib.id AS booking_id, ir.recommendation, ir.report_date, ir.version
        FROM inspection_bookings ib
        JOIN inspection_reports ir ON ir.booking_id = ib.id
        WHERE ib.listing_id IN ({l_ph}) AND ir.review_status = 'approved'
        ORDER BY ir.version DESC
        """,
        listing_ids,
    ).fetchall():
        if ppi["listing_id"] not in ppi_map:
            ppi_map[ppi["listing_id"]] = {
                "booking_id": ppi["booking_id"],
                "recommendation": ppi["recommendation"],
                "report_date": ppi["report_date"],
                "version": ppi["version"],
            }

    results: list[dict[str, Any]] = []
    for row in rows:
        data = dict(row)
        vehicle = {
            "id": data["v_id"],
            "category": data["v_category"],
            "make": data["v_make"],
            "model": data["v_model"],
            "variant": data["v_variant"],
            "year": data["v_year"],
            "fuel_type": data["v_fuel_type"],
            "transmission": data["v_transmission"],
            "engine_spec": data["v_engine_spec"],
            "color": data["v_color"],
            "odometer_km": data["v_odometer_km"],
            "reg_prefix_masked": data["v_reg_prefix_masked"],
            "city": data["v_city"],
            "state": data["v_state"],
            "is_demo": data["v_is_demo"],
            "created_by": data["v_created_by"],
            "created_at": data["v_created_at"],
        }
        gallery = []
        private_docs = []
        for m in media_by_listing.get(data["id"], []):
            item = {
                "id": m["id"],
                "file_id": m["file_id"],
                "media_role": m["media_role"],
                "is_primary": bool(m["is_primary"]),
                "original_name": m["original_name"],
                "url": f"/api/files/{m['file_id']}",
            }
            if m["is_private_doc"]:
                if include_private_docs:
                    private_docs.append(item)
            else:
                gallery.append(item)

        sid = data["seller_id"]
        stype = data["seller_type"]
        badges = badges_map.get(sid, [])
        rev_cnt = int(data.get("rev_cnt") or 0)
        avg_r = (
            round(float(data.get("rev_avg") or 0), 2)
            if rev_cnt
            else (float(data["sp_rating_avg"]) if data.get("sp_rating_avg") is not None else 0.0)
        )

        seller_trust = {
            "seller_id": sid,
            "display_name": data["dp_business_name"] if (stype == "dealer" and data.get("dp_business_name")) else (data.get("u_full_name") or "Seller"),
            "seller_type": stype,
            "city": data.get("dp_city") or data.get("u_city"),
            "state": data.get("dp_state") or data.get("u_state"),
            "verified_badges": badges,
            "reputation": {
                "rating_avg": avg_r,
                "review_count": rev_cnt,
                "completed_orders": int(data.get("completed_orders_cnt") or 0),
            },
            "is_demo": bool(data.get("u_is_demo")),
        }
        completeness = compute_listing_completeness(vehicle, data, len(gallery), badges)
        result = {
            "id": data["id"],
            "vehicle_id": data["vehicle_id"],
            "seller_id": sid,
            "seller_type": stype,
            "asking_price": data["asking_price"],
            "negotiable": bool(data["negotiable"]),
            "description": data["description"],
            "document_review_state": data["document_review_state"],
            "listing_state": data["listing_state"],
            "featured": bool(data["featured"]),
            "is_demo": bool(data["is_demo"]),
            "review_notes": data["review_notes"] if include_private_docs else None,
            "created_at": data["created_at"],
            "updated_at": data["updated_at"],
            "vehicle": vehicle,
            "gallery": gallery,
            "seller": seller_trust,
            "completeness": completeness,
            "approved_inspection": ppi_map.get(data["id"]),
        }
        if include_private_docs:
            result["private_docs"] = private_docs
        results.append(result)
    return results


_LISTING_JOIN_SELECT = """
    vl.*,
    COUNT(*) OVER() AS _total_count,
    v.id AS v_id, v.category AS v_category, v.make AS v_make, v.model AS v_model,
    v.variant AS v_variant, v.year AS v_year, v.fuel_type AS v_fuel_type,
    v.transmission AS v_transmission, v.engine_spec AS v_engine_spec, v.color AS v_color,
    v.odometer_km AS v_odometer_km, v.reg_prefix_masked AS v_reg_prefix_masked,
    v.city AS v_city, v.state AS v_state, v.is_demo AS v_is_demo,
    v.created_by AS v_created_by, v.created_at AS v_created_at,
    u.full_name AS u_full_name, u.city AS u_city, u.state AS u_state, u.is_demo AS u_is_demo,
    sp.rating_avg AS sp_rating_avg,
    dp.business_name AS dp_business_name, dp.city AS dp_city, dp.state AS dp_state,
    COALESCE(rv.cnt, 0) AS rev_cnt,
    COALESCE(rv.avg_r, 0) AS rev_avg,
    COALESCE(od.cnt, 0) AS completed_orders_cnt
"""

_LISTING_JOIN_FROM = """
    FROM vehicle_listings vl
    JOIN vehicles v ON v.id = vl.vehicle_id
    LEFT JOIN users u ON u.id = vl.seller_id
    LEFT JOIN seller_profiles sp ON sp.user_id = vl.seller_id
    LEFT JOIN dealer_profiles dp ON dp.user_id = vl.seller_id
    LEFT JOIN (
        SELECT target_user_id, COUNT(*) AS cnt, COALESCE(AVG(rating), 0) AS avg_r
        FROM reviews
        GROUP BY target_user_id
    ) rv ON rv.target_user_id = vl.seller_id
    LEFT JOIN (
        SELECT seller_id, COUNT(*) AS cnt
        FROM orders
        WHERE order_status IN ('confirmed_simulated', 'completed_simulated')
        GROUP BY seller_id
    ) od ON od.seller_id = vl.seller_id
"""


def _enrich_listings_batch(
    conn: sqlite3.Connection,
    rows: list[sqlite3.Row],
    include_private_docs: bool = False,
) -> list[dict[str, Any]]:
    if not rows:
        return []
    if len(rows) == 1:
        return [_enrich_listing(conn, rows[0], include_private_docs=include_private_docs)]

    listing_ids = [r["id"] for r in rows]
    vehicle_ids = list({r["vehicle_id"] for r in rows})
    seller_ids = list({r["seller_id"] for r in rows})

    l_ph = ",".join("?" for _ in listing_ids)
    v_ph = ",".join("?" for _ in vehicle_ids)
    s_ph = ",".join("?" for _ in seller_ids)

    vehicles_map = {
        v["id"]: dict(v)
        for v in conn.execute(f"SELECT * FROM vehicles WHERE id IN ({v_ph})", vehicle_ids).fetchall()
    }

    media_by_listing: dict[int, list[sqlite3.Row]] = {lid: [] for lid in listing_ids}
    for m in conn.execute(
        f"""
        SELECT lm.listing_id, lm.id, lm.file_id, lm.media_role, lm.is_primary, lm.is_private_doc, uf.original_name, uf.mime_type
        FROM listing_media lm
        JOIN uploaded_files uf ON uf.id = lm.file_id
        WHERE lm.listing_id IN ({l_ph})
        ORDER BY lm.is_primary DESC, lm.sort_order ASC, lm.id ASC
        """,
        listing_ids,
    ).fetchall():
        media_by_listing[m["listing_id"]].append(m)

    users_map = {
        u["id"]: u
        for u in conn.execute(
            f"SELECT id, full_name, city, state, is_demo FROM users WHERE id IN ({s_ph})", seller_ids
        ).fetchall()
    }
    sp_map = {
        sp["user_id"]: sp
        for sp in conn.execute(f"SELECT * FROM seller_profiles WHERE user_id IN ({s_ph})", seller_ids).fetchall()
    }
    dp_map = {
        dp["user_id"]: dp
        for dp in conn.execute(
            f"SELECT user_id, business_name, city, state FROM dealer_profiles WHERE user_id IN ({s_ph})", seller_ids
        ).fetchall()
    }
    badges_map: dict[int, list[str]] = {sid: [] for sid in seller_ids}
    for b in conn.execute(
        f"""
        SELECT DISTINCT user_id, badge_type
        FROM verification_records
        WHERE user_id IN ({s_ph}) AND status = 'approved'
        ORDER BY badge_type
        """,
        seller_ids,
    ).fetchall():
        badges_map[b["user_id"]].append(b["badge_type"])

    rev_map = {
        rv["target_user_id"]: rv
        for rv in conn.execute(
            f"SELECT target_user_id, COUNT(*) AS cnt, COALESCE(AVG(rating), 0) AS avg_r FROM reviews WHERE target_user_id IN ({s_ph}) GROUP BY target_user_id",
            seller_ids,
        ).fetchall()
    }
    orders_map = {
        od["seller_id"]: od["cnt"]
        for od in conn.execute(
            f"SELECT seller_id, COUNT(*) AS cnt FROM orders WHERE seller_id IN ({s_ph}) AND order_status IN ('confirmed_simulated', 'completed_simulated') GROUP BY seller_id",
            seller_ids,
        ).fetchall()
    }

    ppi_map: dict[int, dict[str, Any]] = {}
    for ppi in conn.execute(
        f"""
        SELECT ib.listing_id, ib.id AS booking_id, ir.recommendation, ir.report_date, ir.version
        FROM inspection_bookings ib
        JOIN inspection_reports ir ON ir.booking_id = ib.id
        WHERE ib.listing_id IN ({l_ph}) AND ir.review_status = 'approved'
        ORDER BY ir.version DESC
        """,
        listing_ids,
    ).fetchall():
        if ppi["listing_id"] not in ppi_map:
            ppi_map[ppi["listing_id"]] = {
                "booking_id": ppi["booking_id"],
                "recommendation": ppi["recommendation"],
                "report_date": ppi["report_date"],
                "version": ppi["version"],
            }

    results: list[dict[str, Any]] = []
    for row in rows:
        data = dict(row)
        vehicle = vehicles_map[data["vehicle_id"]]
        gallery = []
        private_docs = []
        for m in media_by_listing.get(data["id"], []):
            item = {
                "id": m["id"],
                "file_id": m["file_id"],
                "media_role": m["media_role"],
                "is_primary": bool(m["is_primary"]),
                "original_name": m["original_name"],
                "url": f"/api/files/{m['file_id']}",
            }
            if m["is_private_doc"]:
                if include_private_docs:
                    private_docs.append(item)
            else:
                gallery.append(item)

        sid = data["seller_id"]
        stype = data["seller_type"]
        user = users_map.get(sid)
        sp = sp_map.get(sid)
        dp = dp_map.get(sid)
        badges = badges_map.get(sid, [])
        rev = rev_map.get(sid)
        rev_cnt = int(rev["cnt"]) if rev else 0
        avg_r = round(float(rev["avg_r"]), 2) if rev_cnt else (float(sp["rating_avg"]) if sp else 0.0)

        seller_trust = {
            "seller_id": sid,
            "display_name": dp["business_name"] if (stype == "dealer" and dp) else (user["full_name"] if user else "Seller"),
            "seller_type": stype,
            "city": (dp["city"] if dp else None) or (user["city"] if user else None),
            "state": (dp["state"] if dp else None) or (user["state"] if user else None),
            "verified_badges": badges,
            "reputation": {
                "rating_avg": avg_r,
                "review_count": rev_cnt,
                "completed_orders": int(orders_map.get(sid, 0)),
            },
            "is_demo": bool(user["is_demo"]) if user else False,
        }
        completeness = compute_listing_completeness(vehicle, data, len(gallery), badges)
        result = {
            "id": data["id"],
            "vehicle_id": data["vehicle_id"],
            "seller_id": sid,
            "seller_type": stype,
            "asking_price": data["asking_price"],
            "negotiable": bool(data["negotiable"]),
            "description": data["description"],
            "document_review_state": data["document_review_state"],
            "listing_state": data["listing_state"],
            "featured": bool(data["featured"]),
            "is_demo": bool(data["is_demo"]),
            "review_notes": data["review_notes"] if include_private_docs else None,
            "created_at": data["created_at"],
            "updated_at": data["updated_at"],
            "vehicle": vehicle,
            "gallery": gallery,
            "seller": seller_trust,
            "completeness": completeness,
            "approved_inspection": ppi_map.get(data["id"]),
        }
        if include_private_docs:
            result["private_docs"] = private_docs
        results.append(result)
    return results


def search_listings(
    conn: sqlite3.Connection,
    filters: dict[str, Any],
    include_all_states: bool = False,
    seller_id_only: Optional[int] = None,
) -> dict[str, Any]:
    clauses = ["1=1"]
    params: list[Any] = []

    if seller_id_only is not None:
        clauses.append("vl.seller_id = ?")
        params.append(seller_id_only)
    elif not include_all_states:
        clauses.append("vl.listing_state = 'approved'")
    elif filters.get("listing_state"):
        clauses.append("vl.listing_state = ?")
        params.append(filters["listing_state"])

    if filters.get("ids"):
        id_list = [int(x) for x in filters["ids"] if int(x) > 0]
        if id_list:
            placeholders = ",".join("?" for _ in id_list)
            clauses.append(f"vl.id IN ({placeholders})")
            params.extend(id_list)
    if filters.get("category"):
        clauses.append("v.category = ?")
        params.append(filters["category"])
    if filters.get("make"):
        clauses.append("LOWER(v.make) LIKE ?")
        params.append(f"%{filters['make'].strip().lower()}%")
    if filters.get("model"):
        clauses.append("LOWER(v.model) LIKE ?")
        params.append(f"%{filters['model'].strip().lower()}%")
    if filters.get("variant"):
        clauses.append("LOWER(COALESCE(v.variant, '')) LIKE ?")
        params.append(f"%{filters['variant'].strip().lower()}%")
    if filters.get("fuel_type"):
        clauses.append("LOWER(v.fuel_type) = ?")
        params.append(filters["fuel_type"].strip().lower())
    if filters.get("transmission"):
        clauses.append("LOWER(v.transmission) = ?")
        params.append(filters["transmission"].strip().lower())
    if filters.get("location"):
        loc = f"%{filters['location'].strip().lower()}%"
        clauses.append("(LOWER(COALESCE(v.city, '')) LIKE ? OR LOWER(COALESCE(v.state, '')) LIKE ?)")
        params.extend([loc, loc])
    if filters.get("min_price") is not None:
        clauses.append("vl.asking_price >= ?")
        params.append(float(filters["min_price"]))
    if filters.get("max_price") is not None:
        clauses.append("vl.asking_price <= ?")
        params.append(float(filters["max_price"]))
    if filters.get("min_year") is not None:
        clauses.append("v.year >= ?")
        params.append(int(filters["min_year"]))
    if filters.get("max_year") is not None:
        clauses.append("v.year <= ?")
        params.append(int(filters["max_year"]))
    if filters.get("max_km") is not None:
        clauses.append("v.odometer_km <= ?")
        params.append(int(filters["max_km"]))
    if filters.get("q"):
        q = f"%{filters['q'].strip().lower()}%"
        clauses.append(
            "(LOWER(v.make) LIKE ? OR LOWER(v.model) LIKE ? OR LOWER(COALESCE(v.variant, '')) LIKE ? OR LOWER(vl.description) LIKE ? OR LOWER(COALESCE(v.city, '')) LIKE ?)"
        )
        params.extend([q, q, q, q, q])

    where_sql = " AND ".join(clauses)
    sort_map = {
        "newest": "vl.featured DESC, vl.created_at DESC",
        "price_asc": "vl.asking_price ASC",
        "price_desc": "vl.asking_price DESC",
        "year_desc": "v.year DESC",
        "km_asc": "v.odometer_km ASC",
    }
    order_by = sort_map.get(filters.get("sort", "newest"), "vl.featured DESC, vl.created_at DESC")

    page = max(1, int(filters.get("page", 1)))
    page_size = min(100, max(1, int(filters.get("page_size", 12))))
    offset = (page - 1) * page_size

    rows = conn.execute(
        f"""
        SELECT {_LISTING_JOIN_SELECT}
        {_LISTING_JOIN_FROM}
        WHERE {where_sql}
        ORDER BY {order_by}
        LIMIT ? OFFSET ?
        """,
        [*params, page_size, offset],
    ).fetchall()

    total = int(rows[0]["_total_count"]) if rows else 0
    if not rows and offset > 0:
        total = conn.execute(
            f"""
            SELECT COUNT(*) AS cnt
            FROM vehicle_listings vl
            JOIN vehicles v ON v.id = vl.vehicle_id
            WHERE {where_sql}
            """,
            params,
        ).fetchone()["cnt"]

    items = _enrich_joined_listings(conn, rows, include_private_docs=include_all_states or seller_id_only is not None)
    return {"items": items, "total": total, "page": page, "page_size": page_size}


def get_listing_detail(conn: sqlite3.Connection, listing_id: int, requester: Optional[dict]) -> dict[str, Any]:
    row = conn.execute(
        f"""
        SELECT {_LISTING_JOIN_SELECT}
        {_LISTING_JOIN_FROM}
        WHERE vl.id = ?
        """,
        (listing_id,),
    ).fetchone()
    if not row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Vehicle listing not found.")
    is_admin = bool(requester and "admin" in requester["roles"])
    is_owner = bool(requester and requester["id"] == row["seller_id"])
    if row["listing_state"] != "approved" and not (is_admin or is_owner):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Vehicle listing not available.")
    return _enrich_joined_listings(conn, [row], include_private_docs=(is_admin or is_owner))[0]


def create_listing(conn: sqlite3.Connection, payload: dict[str, Any], actor: dict) -> dict[str, Any]:
    roles = set(actor["roles"])
    is_admin = "admin" in roles
    if not roles.intersection({"individual_seller", "dealer", "admin"}):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only approved sellers, dealers, or admins can create vehicle listings.",
        )

    seller_type = "dealer" if "dealer" in roles else "individual_seller"
    now = utc_now_iso()
    v_cur = conn.execute(
        """
        INSERT INTO vehicles(
            category, make, model, variant, year, fuel_type, transmission, engine_spec,
            color, odometer_km, reg_prefix_masked, city, state, is_demo, created_by, created_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
        """,
        (
            payload["category"],
            payload["make"].strip(),
            payload["model"].strip(),
            payload.get("variant"),
            payload["year"],
            payload["fuel_type"].strip(),
            payload["transmission"].strip(),
            payload.get("engine_spec"),
            payload.get("color"),
            payload["odometer_km"],
            payload.get("reg_prefix_masked"),
            payload["city"].strip(),
            payload["state"].strip(),
            actor["id"],
            now,
        ),
    )
    vehicle_id = v_cur.lastrowid

    initial_state = "approved" if is_admin else "pending_review"
    doc_state = "pending_review" if payload.get("private_doc_file_ids") else "not_submitted"
    l_cur = conn.execute(
        """
        INSERT INTO vehicle_listings(
            vehicle_id, seller_id, seller_type, asking_price, negotiable, description,
            document_review_state, listing_state, featured, is_demo, reviewed_by, created_at, updated_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?, ?)
        """,
        (
            vehicle_id,
            actor["id"],
            seller_type,
            payload["asking_price"],
            1 if payload.get("negotiable", True) else 0,
            payload["description"].strip(),
            doc_state,
            initial_state,
            actor["id"] if is_admin else None,
            now,
            now,
        ),
    )
    listing_id = l_cur.lastrowid

    gallery_ids = list(dict.fromkeys(payload.get("gallery_file_ids", [])))
    priv_ids = list(dict.fromkeys(payload.get("private_doc_file_ids", [])))
    if set(gallery_ids).intersection(priv_ids):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="A file cannot be both a public gallery image and a private document.")

    for idx, fid in enumerate(gallery_ids):
        f = conn.execute("SELECT id, owner_id, mime_type, visibility FROM uploaded_files WHERE id = ?", (fid,)).fetchone()
        if not f or (f["owner_id"] != actor["id"] and not is_admin):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=f"Unauthorized gallery file {fid}.")
        if f["mime_type"] == "application/pdf" or f["visibility"] in ("private_doc", "garage_doc"):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"Gallery file {fid} must be a public image (not PDF or private document).")
        conn.execute(
            """
            INSERT INTO listing_media(listing_id, file_id, media_role, is_primary, is_private_doc, sort_order, created_at)
            VALUES (?, ?, 'gallery', ?, 0, ?, ?)
            """,
            (listing_id, fid, 1 if idx == 0 else 0, idx, now),
        )

    for idx, fid in enumerate(priv_ids):
        f = conn.execute("SELECT id, owner_id FROM uploaded_files WHERE id = ?", (fid,)).fetchone()
        if not f or (f["owner_id"] != actor["id"] and not is_admin):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=f"Unauthorized private document file {fid}.")
        conn.execute("UPDATE uploaded_files SET visibility = 'private_doc' WHERE id = ?", (fid,))
        conn.execute(
            """
            INSERT INTO listing_media(listing_id, file_id, media_role, is_primary, is_private_doc, sort_order, created_at)
            VALUES (?, ?, 'registration_doc', 0, 1, ?, ?)
            """,
            (listing_id, fid, idx, now),
        )

    record_status_change(conn, "vehicle_listing", listing_id, None, initial_state, actor["id"], "Listing submitted")
    record_audit(conn, actor["id"], actor["roles"][0], "listing_created", "vehicle_listing", listing_id, {"state": initial_state})
    row = conn.execute("SELECT * FROM vehicle_listings WHERE id = ?", (listing_id,)).fetchone()
    return _enrich_listing(conn, row, include_private_docs=True)


def moderate_listing(
    conn: sqlite3.Connection,
    listing_id: int,
    new_state: str,
    actor: dict,
    document_review_state: Optional[str] = None,
    featured: Optional[bool] = None,
    review_notes: Optional[str] = None,
) -> dict[str, Any]:
    row = conn.execute("SELECT * FROM vehicle_listings WHERE id = ?", (listing_id,)).fetchone()
    if not row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Listing not found.")

    is_admin = "admin" in actor["roles"]
    is_owner = row["seller_id"] == actor["id"]

    if not is_admin:
        if not is_owner or new_state not in ("paused", "sold", "archived", "pending_review"):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only admins can approve or reject listings.")
        if row["listing_state"] == "rejected" and new_state not in ("pending_review", "archived"):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Rejected listings can only be resubmitted or archived.")
        if document_review_state is not None or featured is not None:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only admins can set review state or featured status.")

    now = utc_now_iso()
    conn.execute(
        """
        UPDATE vehicle_listings
        SET listing_state = ?,
            document_review_state = COALESCE(?, document_review_state),
            featured = COALESCE(?, featured),
            review_notes = COALESCE(?, review_notes),
            reviewed_by = CASE WHEN ? = 1 THEN ? ELSE reviewed_by END,
            updated_at = ?
        WHERE id = ?
        """,
        (
            new_state,
            document_review_state,
            (1 if featured else 0) if featured is not None else None,
            review_notes,
            1 if is_admin else 0,
            actor["id"],
            now,
            listing_id,
        ),
    )
    record_status_change(conn, "vehicle_listing", listing_id, row["listing_state"], new_state, actor["id"], review_notes)
    record_audit(
        conn,
        actor["id"],
        "admin" if is_admin else "seller",
        "listing_moderated",
        "vehicle_listing",
        listing_id,
        {"old_state": row["listing_state"], "new_state": new_state, "doc_state": document_review_state},
    )
    if is_admin and row["seller_id"] != actor["id"]:
        create_notification(
            conn,
            row["seller_id"],
            f"Listing #{listing_id} status updated to {new_state}",
            review_notes or f"Your vehicle listing status is now {new_state}.",
            f"/listings/{listing_id}",
        )
    updated = conn.execute("SELECT * FROM vehicle_listings WHERE id = ?", (listing_id,)).fetchone()
    return _enrich_listing(conn, updated, include_private_docs=True)
