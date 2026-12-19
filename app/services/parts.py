"""Smart Parts Finder, compatibility verification, simulated part orders, and Reverse Auction logic."""

from __future__ import annotations

import sqlite3
from datetime import datetime, timedelta, timezone
from typing import Any, Optional

from fastapi import HTTPException, status

from app.adapters.payments import SimulatedPaymentAdapter
from app.db import get_setting_float, utc_now_iso
from app.services.audit import create_notification, record_audit, record_status_change


def _model_match(a: str, b: str) -> bool:
    al = a.strip().lower()
    bl = b.strip().lower()
    if not al or not bl:
        return False
    if al in bl or bl in al:
        return True
    at = {t for t in al.replace("-", " ").split() if len(t) >= 2}
    bt = {t for t in bl.replace("-", " ").split() if len(t) >= 2}
    return bool(at and bt and (at.issubset(bt) or bt.issubset(at)))


def _evaluate_fitment(
    fitments: list[dict[str, Any]],
    target_vehicle: Optional[dict[str, Any]],
) -> tuple[str, str, str]:
    """
    Strictly return ('confirmed_fit', 'Confirmed fit', reason) ONLY when reliable fitment rows match
    target category, make, model, year range, and variant/engine constraints.
    """
    if not target_vehicle:
        return (
            "possible_match",
            "Possible match — verify before purchase",
            "Select a vehicle from My Garage or enter exact vehicle specs to verify fitment.",
        )

    t_cat = (target_vehicle.get("category") or "").strip().lower()
    t_make = target_vehicle["make"].strip().lower()
    t_model = target_vehicle["model"].strip().lower()
    t_year = int(target_vehicle["year"])
    t_var = (target_vehicle.get("variant") or "").strip().lower()
    t_eng = (target_vehicle.get("engine_spec") or "").strip().lower()

    best_possible = False
    for f in fitments:
        if t_cat and f["vehicle_category"].strip().lower() != t_cat:
            continue
        if f["make"].strip().lower() != t_make:
            continue
        if not _model_match(f["model"], t_model):
            continue
        if not (int(f["year_from"]) <= t_year <= int(f["year_to"])):
            continue

        variant_ok = True
        if f.get("variant"):
            fv = f["variant"].strip().lower()
            variant_ok = bool(t_var and (fv in t_var or t_var in fv))
        engine_ok = True
        if f.get("engine_spec"):
            fe = f["engine_spec"].strip().lower()
            engine_ok = bool(t_eng and (fe in t_eng or t_eng in fe))

        if f["fitment_confidence"] == "confirmed_fit" and variant_ok and engine_ok:
            return (
                "confirmed_fit",
                "Confirmed fit",
                f"Matched fitment specification for {target_vehicle['year']} {target_vehicle['make']} {target_vehicle['model']}.",
            )
        best_possible = True

    if best_possible:
        return (
            "possible_match",
            "Possible match — verify before purchase",
            "Matches make/model/year range, but variant/engine or confirmed fitment record requires manual check.",
        )
    return (
        "possible_match",
        "Possible match — verify before purchase",
        "No verified fitment record for selected vehicle; check OEM part number before ordering.",
    )


def search_parts(conn: sqlite3.Connection, params: dict[str, Any], user: Optional[dict]) -> dict[str, Any]:
    target_vehicle: Optional[dict[str, Any]] = None
    if params.get("garage_vehicle_id") is not None:
        if not user:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Sign in to filter using My Garage.")
        gv = conn.execute(
            """
            SELECT ugv.owner_id, v.*
            FROM user_garage_vehicles ugv
            JOIN vehicles v ON v.id = ugv.vehicle_id
            WHERE ugv.id = ?
            """,
            (params["garage_vehicle_id"],),
        ).fetchone()
        if not gv or (gv["owner_id"] != user["id"] and "admin" not in user["roles"]):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Unauthorized garage vehicle filter.")
        target_vehicle = dict(gv)
    elif params.get("make") and params.get("model") and params.get("year"):
        target_vehicle = {
            "category": params.get("vehicle_category") or None,
            "make": params["make"],
            "model": params["model"],
            "year": int(params["year"]),
            "variant": params.get("variant"),
            "engine_spec": params.get("engine_spec"),
        }

    clauses = ["1=1"]
    sql_args: list[Any] = []
    if params.get("system_zone"):
        clauses.append("p.system_zone = ?")
        sql_args.append(params["system_zone"])
    if params.get("oem_number"):
        clauses.append("LOWER(COALESCE(p.oem_number, '')) LIKE ?")
        sql_args.append(f"%{params['oem_number'].strip().lower()}%")
    if params.get("q"):
        q = f"%{params['q'].strip().lower()}%"
        clauses.append("(LOWER(p.name) LIKE ? OR LOWER(p.category) LIKE ? OR LOWER(p.brand) LIKE ? OR LOWER(COALESCE(p.oem_number, '')) LIKE ? OR LOWER(COALESCE(p.description, '')) LIKE ?)")
        sql_args.extend([q, q, q, q, q])

    parts_rows = conn.execute(
        f"SELECT p.* FROM parts p WHERE {' AND '.join(clauses)} ORDER BY p.id DESC",
        sql_args,
    ).fetchall()

    if not parts_rows:
        return {"target_vehicle": target_vehicle, "parts": []}

    part_ids = [r["id"] for r in parts_rows]
    ph = ",".join("?" for _ in part_ids)

    fitments_by_part: dict[int, list[dict[str, Any]]] = {pid: [] for pid in part_ids}
    for f in conn.execute(f"SELECT * FROM part_fitments WHERE part_id IN ({ph})", part_ids).fetchall():
        fitments_by_part[f["part_id"]].append(dict(f))

    condition_filter = params.get("condition")
    listing_clauses = [f"pl.part_id IN ({ph})", "pl.status = 'active'"]
    l_args: list[Any] = list(part_ids)
    if condition_filter:
        listing_clauses.append("pl.condition = ?")
        l_args.append(condition_filter)

    listings_by_part: dict[int, list[dict[str, Any]]] = {pid: [] for pid in part_ids}
    for l in conn.execute(
        f"""
        SELECT pl.*,
               u.full_name AS seller_name,
               u.city AS seller_city,
               pcp.company_name,
               pcp.slug AS company_slug,
               pcp.specialization AS company_specialization,
               pcp.logo_file_id AS company_logo_file_id,
               pcp.status AS company_status,
               COALESCE((SELECT AVG(rating) FROM reviews WHERE target_user_id = pl.seller_id), 0) AS seller_rating
        FROM part_listings pl
        JOIN users u ON u.id = pl.seller_id
        LEFT JOIN parts_company_profiles pcp ON pcp.user_id = pl.seller_id
        WHERE {' AND '.join(listing_clauses)}
        ORDER BY pl.price ASC
        """,
        l_args,
    ).fetchall():
        ld = dict(l)
        ld["image_url"] = f"/api/files/{ld['image_file_id']}" if ld.get("image_file_id") else None
        ld["company_logo_url"] = (
            f"/api/files/{ld['company_logo_file_id']}" if ld.get("company_logo_file_id") else None
        )
        listings_by_part[ld["part_id"]].append(ld)

    active_alerts: set[int] = set()
    if user:
        for ar in conn.execute(
            f"SELECT part_id FROM part_availability_alerts WHERE user_id = ? AND active = 1 AND part_id IN ({ph})",
            [user["id"], *part_ids],
        ).fetchall():
            active_alerts.add(ar["part_id"])

    zones = sorted({r["system_zone"] for r in parts_rows})
    z_ph = ",".join("?" for _ in zones)
    parts_by_zone: dict[str, list[dict[str, Any]]] = {z: [] for z in zones}
    for ap in conn.execute(
        f"SELECT id, name, brand, oem_number, system_zone FROM parts WHERE system_zone IN ({z_ph}) ORDER BY id DESC",
        zones,
    ).fetchall():
        parts_by_zone[ap["system_zone"]].append({"id": ap["id"], "name": ap["name"], "brand": ap["brand"], "oem_number": ap["oem_number"]})

    f_cat = (params.get("vehicle_category") or "").strip().lower()
    f_make = (params.get("make") or "").strip().lower()
    f_model = (params.get("model") or "").strip().lower()
    f_year = int(params["year"]) if params.get("year") else None

    results: list[dict[str, Any]] = []
    for pr in parts_rows:
        part = dict(pr)
        fitments = fitments_by_part.get(part["id"], [])

        if target_vehicle:
            t_cat = (target_vehicle.get("category") or "").strip().lower()
            t_make = target_vehicle["make"].strip().lower()
            t_model = target_vehicle["model"].strip().lower()
            matches_vehicle = any(
                (not t_cat or f["vehicle_category"].lower() == t_cat)
                and f["make"].lower() == t_make
                and _model_match(f["model"], t_model)
                for f in fitments
            )
            if not matches_vehicle and not params.get("oem_number") and not params.get("q"):
                continue
        elif f_cat or f_make or f_model or f_year:
            def _fit_ok(f: dict[str, Any]) -> bool:
                if f_cat and f["vehicle_category"].strip().lower() != f_cat:
                    return False
                if f_make and f_make not in f["make"].strip().lower():
                    return False
                if f_model and not _model_match(f["model"], f_model):
                    return False
                if f_year and not (int(f["year_from"]) <= f_year <= int(f["year_to"])):
                    return False
                return True

            if not any(_fit_ok(f) for f in fitments):
                continue

        fit_status, fit_label, fit_reason = _evaluate_fitment(fitments, target_vehicle)
        listings = listings_by_part.get(part["id"], [])
        if condition_filter and not listings:
            continue

        alts = [a for a in parts_by_zone.get(part["system_zone"], []) if a["id"] != part["id"]][:3]

        part["is_safety_critical"] = bool(part["is_safety_critical"])
        part["safety_warning"] = (
            "Safety-critical component: verify exact OEM specification and fitment before installation."
            if part["is_safety_critical"]
            else None
        )
        part["fitments"] = fitments
        part["fitment_status"] = fit_status
        part["fitment_label"] = fit_label
        part["fitment_reason"] = fit_reason
        part["listings"] = listings
        part["image_url"] = next((l["image_url"] for l in listings if l.get("image_url")), None)
        part["min_price"] = min((l["price"] for l in listings), default=None)
        part["max_price"] = max((l["price"] for l in listings), default=None)
        part["alternatives"] = alts
        part["user_alert_active"] = part["id"] in active_alerts
        results.append(part)

    # Prioritize confirmed_fit first when filtering by vehicle
    if target_vehicle:
        results.sort(key=lambda item: (0 if item["fitment_status"] == "confirmed_fit" else 1, item.get("min_price") or 9e9))

    return {
        "target_vehicle": target_vehicle,
        "parts": results,
    }


def list_parts_companies(conn: sqlite3.Connection, active_only: bool = True) -> list[dict[str, Any]]:
    import json

    where = "WHERE pcp.status = 'active'" if active_only else ""
    rows = conn.execute(
        f"""
        SELECT pcp.*,
               u.full_name,
               u.is_active AS user_is_active,
               (SELECT COUNT(*) FROM part_listings pl WHERE pl.seller_id = pcp.user_id AND pl.status = 'active') AS product_count
        FROM parts_company_profiles pcp
        JOIN users u ON u.id = pcp.user_id
        {where}
        ORDER BY pcp.company_name ASC
        """
    ).fetchall()
    out: list[dict[str, Any]] = []
    for r in rows:
        d = dict(r)
        try:
            d["categories"] = json.loads(d.get("categories_json") or "[]")
        except (TypeError, ValueError):
            d["categories"] = []
        d["logo_url"] = f"/api/files/{d['logo_file_id']}" if d.get("logo_file_id") else None
        d["is_demo"] = bool(d.get("is_demo"))
        d["rating_avg"] = float(d.get("rating_avg") or 0.0)
        d["id"] = d["user_id"]
        out.append(d)
    return out


def get_parts_company_products(conn: sqlite3.Connection, company_id: int) -> dict[str, Any]:
    import json

    comp_row = conn.execute(
        """
        SELECT pcp.*, u.full_name, u.is_active AS user_is_active
        FROM parts_company_profiles pcp
        JOIN users u ON u.id = pcp.user_id
        WHERE pcp.user_id = ?
        """,
        (company_id,),
    ).fetchone()
    if not comp_row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Parts company not found.")

    company = dict(comp_row)
    try:
        company["categories"] = json.loads(company.get("categories_json") or "[]")
    except (TypeError, ValueError):
        company["categories"] = []
    company["logo_url"] = f"/api/files/{company['logo_file_id']}" if company.get("logo_file_id") else None
    company["is_demo"] = bool(company.get("is_demo"))
    company["rating_avg"] = float(company.get("rating_avg") or 0.0)
    company["id"] = company["user_id"]

    rows = conn.execute(
        """
        SELECT pl.*, p.name, p.category, p.system_zone, p.oem_number, p.brand,
               p.is_safety_critical, p.description
        FROM part_listings pl
        JOIN parts p ON p.id = pl.part_id
        WHERE pl.seller_id = ? AND pl.status = 'active'
        ORDER BY p.name ASC
        """,
        (company_id,),
    ).fetchall()

    products: list[dict[str, Any]] = []
    for r in rows:
        item = dict(r)
        item["is_safety_critical"] = bool(item.get("is_safety_critical"))
        item["image_url"] = f"/api/files/{item['image_file_id']}" if item.get("image_file_id") else None
        fitments = [
            dict(f)
            for f in conn.execute("SELECT * FROM part_fitments WHERE part_id = ? ORDER BY id ASC", (item["part_id"],)).fetchall()
        ]
        item["fitments"] = fitments
        item["company_name"] = company["company_name"]
        item["company_logo_url"] = company["logo_url"]
        products.append(item)

    company["product_count"] = len(products)
    return {"company": company, "products": products}


def get_part_product_detail(conn: sqlite3.Connection, part_id: int) -> dict[str, Any]:
    row = conn.execute("SELECT * FROM parts WHERE id = ?", (part_id,)).fetchone()
    if not row:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Part product not found.")
    part = dict(row)
    part["is_safety_critical"] = bool(part.get("is_safety_critical"))
    fitments = [
        dict(f)
        for f in conn.execute("SELECT * FROM part_fitments WHERE part_id = ? ORDER BY fitment_confidence ASC, id ASC", (part_id,)).fetchall()
    ]
    listings = []
    for l in conn.execute(
        """
        SELECT pl.*,
               u.full_name AS seller_name,
               u.city AS seller_city,
               pcp.company_name,
               pcp.slug AS company_slug,
               pcp.specialization AS company_specialization,
               pcp.logo_file_id AS company_logo_file_id
        FROM part_listings pl
        JOIN users u ON u.id = pl.seller_id
        LEFT JOIN parts_company_profiles pcp ON pcp.user_id = pl.seller_id
        WHERE pl.part_id = ? AND pl.status = 'active'
        ORDER BY pl.price ASC
        """,
        (part_id,),
    ).fetchall():
        ld = dict(l)
        ld["image_url"] = f"/api/files/{ld['image_file_id']}" if ld.get("image_file_id") else None
        ld["company_logo_url"] = (
            f"/api/files/{ld['company_logo_file_id']}" if ld.get("company_logo_file_id") else None
        )
        listings.append(ld)

    part["fitments"] = fitments
    part["listings"] = listings
    part["image_url"] = next((l["image_url"] for l in listings if l.get("image_url")), None)
    return part


def create_part_listing(conn: sqlite3.Connection, payload: dict[str, Any], actor: dict) -> dict[str, Any]:
    if not set(actor["roles"]).intersection({"parts_seller", "admin"}):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only parts sellers or admins can list spare parts.")

    now = utc_now_iso()
    part_id = payload.get("part_id")
    if part_id is None:
        if not payload.get("name") or not payload.get("category") or not payload.get("brand"):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Part name, category, and brand are required when creating a new part.")
        p_cur = conn.execute(
            """
            INSERT INTO parts(name, category, system_zone, oem_number, brand, is_safety_critical, description, is_demo, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?)
            """,
            (
                payload["name"].strip(),
                payload["category"].strip(),
                payload["system_zone"],
                payload.get("oem_number"),
                payload["brand"].strip(),
                1 if payload.get("is_safety_critical") else 0,
                payload.get("description"),
                now,
            ),
        )
        part_id = p_cur.lastrowid

        if payload.get("fitment_make") and payload.get("fitment_model"):
            conn.execute(
                """
                INSERT INTO part_fitments(
                    part_id, vehicle_category, make, model, variant, year_from, year_to, fitment_confidence
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    part_id,
                    payload["vehicle_category"],
                    payload["fitment_make"].strip(),
                    payload["fitment_model"].strip(),
                    payload.get("fitment_variant"),
                    payload["year_from"],
                    payload["year_to"],
                    payload["fitment_confidence"],
                ),
            )
    else:
        existing = conn.execute("SELECT id FROM parts WHERE id = ?", (part_id,)).fetchone()
        if not existing:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Referenced part catalog entry not found.")

    l_cur = conn.execute(
        """
        INSERT INTO part_listings(
            part_id, seller_id, condition, price, stock_qty, warranty_terms, return_terms, location, is_demo, status, created_at, updated_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, 'active', ?, ?)
        """,
        (
            part_id,
            actor["id"],
            payload["condition"],
            payload["price"],
            payload["stock_qty"],
            payload["warranty_terms"].strip(),
            payload["return_terms"].strip(),
            payload["location"].strip(),
            now,
            now,
        ),
    )
    listing_id = l_cur.lastrowid

    # Notify subscribers if stock > 0
    if payload["stock_qty"] > 0:
        subs = conn.execute(
            "SELECT user_id FROM part_availability_alerts WHERE part_id = ? AND active = 1",
            (part_id,),
        ).fetchall()
        for s in subs:
            create_notification(
                conn,
                s["user_id"],
                "Part Back in Stock",
                f"A seller listed stock for part #{part_id} at INR {payload['price']:,.0f}.",
                "/parts",
            )

    record_audit(conn, actor["id"], actor["roles"][0], "part_listing_created", "part_listing", listing_id, {"part_id": part_id})
    row = conn.execute("SELECT * FROM part_listings WHERE id = ?", (listing_id,)).fetchone()
    return dict(row)


def create_simulated_part_order(conn: sqlite3.Connection, payload: dict[str, Any], buyer: dict) -> dict[str, Any]:
    if not payload.get("confirm_simulated_order"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Explicit confirmation required to place simulated order.")

    pl = conn.execute(
        """
        SELECT pl.*, p.name AS part_name
        FROM part_listings pl
        JOIN parts p ON p.id = pl.part_id
        WHERE pl.id = ? AND pl.status = 'active'
        """,
        (payload["part_listing_id"],),
    ).fetchone()
    if not pl:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Active part listing not found.")
    qty = int(payload["quantity"])
    if pl["stock_qty"] < qty:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Requested quantity exceeds available stock.")
    if pl["seller_id"] == buyer["id"]:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="You cannot order your own listing.")

    now = utc_now_iso()
    reserved = conn.execute(
        """
        UPDATE part_listings
        SET stock_qty = stock_qty - ?, updated_at = ?
        WHERE id = ? AND status = 'active' AND stock_qty >= ?
        RETURNING id
        """,
        (qty, now, pl["id"], qty),
    ).fetchone()
    if not reserved:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Requested quantity exceeds available stock.")

    subtotal = round(float(pl["price"]) * qty, 2)
    comm_rate = get_setting_float(conn, "parts_commission_rate", 0.05)
    comm_amount = round(subtotal * comm_rate, 2)

    o_cur = conn.execute(
        """
        INSERT INTO orders(
            order_type, buyer_id, seller_id, reference_id, item_summary,
            subtotal, commission_rate, commission_amount, total_amount,
            payment_mode, order_status, is_simulated, created_at, updated_at
        )
        VALUES ('part_listing', ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed_simulated', 1, ?, ?)
        """,
        (
            buyer["id"],
            pl["seller_id"],
            pl["id"],
            f"{qty}x {pl['part_name']} ({pl['condition']})",
            subtotal,
            comm_rate,
            comm_amount,
            subtotal,
            "direct_offline" if payload["payment_method"] == "direct_agreed" else "simulated_platform",
            now,
            now,
        ),
    )
    order_id = o_cur.lastrowid
    pay_res = SimulatedPaymentAdapter().process_simulated_payment(order_id, subtotal, payload["payment_method"])
    conn.execute(
        """
        INSERT INTO payment_records(order_id, payer_id, amount, method, status, simulated_ref, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        (order_id, buyer["id"], subtotal, payload["payment_method"], pay_res.status, pay_res.simulated_ref, now),
    )
    conn.execute(
        """
        INSERT INTO commission_records(order_id, payee_id, gross_amount, commission_rate, commission_amount, net_amount, settlement_status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, 'simulated_pending', ?)
        """,
        (order_id, pl["seller_id"], subtotal, comm_rate, comm_amount, round(subtotal - comm_amount, 2), now),
    )
    record_audit(conn, buyer["id"], buyer["roles"][0], "part_order_simulated", "order", order_id, {"part_listing_id": pl["id"], "qty": qty})
    create_notification(
        conn,
        pl["seller_id"],
        f"Simulated Part Order #{order_id}",
        f"{buyer['full_name']} placed a simulated demo order for {qty}x {pl['part_name']}.",
        "/account",
    )
    order = dict(conn.execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone())
    order["simulated_payment"] = {
        "simulated_ref": pay_res.simulated_ref,
        "status": pay_res.status,
        "disclaimer": pay_res.disclaimer,
    }
    return order


# --- Reverse Auction Domain ---

def expire_stale_part_requests(conn: sqlite3.Connection) -> None:
    now = utc_now_iso()
    stale = conn.execute(
        """
        SELECT id, status
        FROM part_requests
        WHERE status IN ('open', 'quoted', 'reopened') AND expires_at < ?
        """,
        (now,),
    ).fetchall()
    for row in stale:
        conn.execute("UPDATE part_requests SET status = 'expired', updated_at = ? WHERE id = ?", (now, row["id"]))
        record_status_change(conn, "part_request", row["id"], row["status"], "expired", None, "Expiry timer elapsed")


def _enrich_part_request(conn: sqlite3.Connection, row: sqlite3.Row) -> dict[str, Any]:
    req = dict(row)
    buyer = conn.execute("SELECT id, full_name, city FROM users WHERE id = ?", (req["buyer_id"],)).fetchone()
    req["buyer_name"] = buyer["full_name"] if buyer else "Buyer"

    quotes = []
    q_rows = conn.execute(
        """
        SELECT sq.*, u.full_name AS seller_name, u.city AS seller_city,
               COALESCE((SELECT AVG(rating) FROM reviews WHERE target_user_id = sq.seller_id), 0) AS seller_rating,
               (SELECT COUNT(*) FROM orders WHERE seller_id = sq.seller_id AND order_status IN ('confirmed_simulated', 'completed_simulated')) AS seller_completed_orders
        FROM seller_quotations sq
        JOIN users u ON u.id = sq.seller_id
        WHERE sq.part_request_id = ?
        ORDER BY (sq.unit_price * ? + sq.delivery_fee) ASC, sq.created_at ASC
        """,
        (req["id"], req["quantity"]),
    ).fetchall()
    for qr in q_rows:
        qd = dict(qr)
        qd["fitment_label"] = (
            "Confirmed fit" if qd["fitment_confidence"] == "confirmed_fit" else "Possible match — verify before purchase"
        )
        qd["counter_offers"] = [
            dict(co)
            for co in conn.execute(
                """
                SELECT co.*, u.full_name AS sender_name
                FROM counter_offers co
                JOIN users u ON u.id = co.sender_id
                WHERE co.quotation_id = ?
                ORDER BY co.created_at ASC, co.id ASC
                """,
                (qd["id"],),
            ).fetchall()
        ]
        effective_unit = qd["unit_price"]
        if qd["counter_offers"]:
            latest_co = qd["counter_offers"][-1]
            if latest_co["status"] in ("accepted", "pending"):
                effective_unit = latest_co["proposed_price"]
        qd["effective_unit_price"] = effective_unit
        qd["effective_total"] = round(float(effective_unit) * int(req["quantity"]) + float(qd["delivery_fee"]), 2)
        quotes.append(qd)

    req["quotations"] = quotes
    return req


def create_part_request(conn: sqlite3.Connection, payload: dict[str, Any], buyer: dict) -> dict[str, Any]:
    now_dt = datetime.now(timezone.utc).replace(microsecond=0)
    now = now_dt.isoformat()
    expires_at = (now_dt + timedelta(hours=int(payload.get("expires_in_hours", 72)))).isoformat()

    if payload.get("garage_vehicle_id") is not None:
        gv = conn.execute("SELECT owner_id FROM user_garage_vehicles WHERE id = ?", (payload["garage_vehicle_id"],)).fetchone()
        if not gv or (gv["owner_id"] != buyer["id"] and "admin" not in buyer["roles"]):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Unauthorized garage vehicle reference.")

    cur = conn.execute(
        """
        INSERT INTO part_requests(
            buyer_id, garage_vehicle_id, vehicle_category, make, model, variant, year,
            part_name, part_category, oem_number, condition_pref, quantity, budget_max,
            location, notes, expires_at, status, reopen_count, created_at, updated_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'open', 0, ?, ?)
        """,
        (
            buyer["id"],
            payload.get("garage_vehicle_id"),
            payload["vehicle_category"],
            payload["make"].strip(),
            payload["model"].strip(),
            payload.get("variant"),
            payload["year"],
            payload["part_name"].strip(),
            payload["part_category"].strip(),
            payload.get("oem_number"),
            payload["condition_pref"],
            payload["quantity"],
            payload.get("budget_max"),
            payload["location"].strip(),
            payload.get("notes"),
            expires_at,
            now,
            now,
        ),
    )
    req_id = cur.lastrowid
    record_status_change(conn, "part_request", req_id, None, "open", buyer["id"], "Reverse auction part request posted")
    record_audit(conn, buyer["id"], buyer["roles"][0], "part_request_created", "part_request", req_id)
    row = conn.execute("SELECT * FROM part_requests WHERE id = ?", (req_id,)).fetchone()
    return _enrich_part_request(conn, row)


def submit_quotation(conn: sqlite3.Connection, part_request_id: int, payload: dict[str, Any], seller: dict) -> dict[str, Any]:
    if not set(seller["roles"]).intersection({"parts_seller", "admin"}):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only parts sellers can submit quotations.")
    expire_stale_part_requests(conn)
    req = conn.execute("SELECT * FROM part_requests WHERE id = ?", (part_request_id,)).fetchone()
    if not req:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Part request not found.")
    if req["buyer_id"] == seller["id"]:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Cannot submit a quotation on your own request.")
    if req["status"] not in ("open", "quoted", "reopened"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"Cannot quote a request in status '{req['status']}'.")
    part_listing_id = payload.get("part_listing_id")
    if part_listing_id is not None:
        pl_row = conn.execute(
            "SELECT seller_id, status, stock_qty FROM part_listings WHERE id = ?",
            (part_listing_id,),
        ).fetchone()
        if not pl_row:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Referenced part listing not found.")
        if pl_row["seller_id"] != seller["id"]:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot reference another seller's part listing.")
        if pl_row["status"] != "active" or pl_row["stock_qty"] < req["quantity"]:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Referenced part listing does not have enough active stock.")

    now = utc_now_iso()
    q_cur = conn.execute(
        """
        INSERT INTO seller_quotations(
            part_request_id, seller_id, part_listing_id, unit_price, delivery_fee, condition,
            fitment_confidence, warranty_terms, delivery_days, notes, status, created_at, updated_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'submitted', ?, ?)
        """,
        (
            part_request_id,
            seller["id"],
            payload.get("part_listing_id"),
            payload["unit_price"],
            payload["delivery_fee"],
            payload["condition"],
            payload["fitment_confidence"],
            payload["warranty_terms"].strip(),
            payload["delivery_days"],
            payload.get("notes"),
            now,
            now,
        ),
    )
    if req["status"] in ("open", "reopened"):
        conn.execute("UPDATE part_requests SET status = 'quoted', updated_at = ? WHERE id = ?", (now, part_request_id))
        record_status_change(conn, "part_request", part_request_id, req["status"], "quoted", seller["id"], f"Quotation #{q_cur.lastrowid} received")

    create_notification(
        conn,
        req["buyer_id"],
        f"New Quotation for '{req['part_name']}'",
        f"{seller['full_name']} quoted INR {payload['unit_price']:,.0f}/unit (+INR {payload['delivery_fee']:,.0f} delivery).",
        "/reverse-auction",
    )
    record_audit(conn, seller["id"], "parts_seller", "quotation_submitted", "seller_quotation", q_cur.lastrowid, {"part_request_id": part_request_id})
    updated_req = conn.execute("SELECT * FROM part_requests WHERE id = ?", (part_request_id,)).fetchone()
    return _enrich_part_request(conn, updated_req)


def submit_counter_offer(conn: sqlite3.Connection, quotation_id: int, payload: dict[str, Any], user: dict) -> dict[str, Any]:
    q = conn.execute("SELECT * FROM seller_quotations WHERE id = ?", (quotation_id,)).fetchone()
    if not q:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Quotation not found.")
    if q["status"] in ("accepted", "rejected", "withdrawn"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"Quotation is already '{q['status']}'.")
    req = conn.execute("SELECT * FROM part_requests WHERE id = ?", (q["part_request_id"],)).fetchone()
    if req["status"] not in ("open", "quoted", "reopened"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Request is no longer open for negotiation.")

    if user["id"] == req["buyer_id"]:
        sender_role = "buyer"
        notify_id = q["seller_id"]
    elif user["id"] == q["seller_id"] or "admin" in user["roles"]:
        sender_role = "seller"
        notify_id = req["buyer_id"]
    else:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only buyer or quoting seller can counteroffer.")

    now = utc_now_iso()
    # Mark prior pending counters superseded
    conn.execute(
        "UPDATE counter_offers SET status = 'rejected' WHERE quotation_id = ? AND status = 'pending'",
        (quotation_id,),
    )
    conn.execute(
        """
        INSERT INTO counter_offers(quotation_id, sender_id, sender_role, proposed_price, message, status, created_at)
        VALUES (?, ?, ?, ?, ?, 'pending', ?)
        """,
        (quotation_id, user["id"], sender_role, payload["proposed_price"], payload.get("message"), now),
    )
    conn.execute("UPDATE seller_quotations SET status = 'countered', updated_at = ? WHERE id = ?", (now, quotation_id))
    create_notification(
        conn,
        notify_id,
        f"Counteroffer on Quote #{quotation_id}",
        f"{user['full_name']} proposed INR {payload['proposed_price']:,.0f}/unit.",
        "/reverse-auction",
    )
    record_audit(conn, user["id"], sender_role, "counter_offer_sent", "seller_quotation", quotation_id, {"price": payload["proposed_price"]})
    updated_req = conn.execute("SELECT * FROM part_requests WHERE id = ?", (req["id"],)).fetchone()
    return _enrich_part_request(conn, updated_req)


def accept_quotation(conn: sqlite3.Connection, quotation_id: int, payload: dict[str, Any], buyer: dict) -> dict[str, Any]:
    if not payload.get("confirm_simulated_order"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Explicit confirmation required to accept quotation and create simulated order.")

    expire_stale_part_requests(conn)
    q = conn.execute("SELECT * FROM seller_quotations WHERE id = ?", (quotation_id,)).fetchone()
    if not q:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Quotation not found.")
    req = conn.execute("SELECT * FROM part_requests WHERE id = ?", (q["part_request_id"],)).fetchone()
    if req["buyer_id"] != buyer["id"] and "admin" not in buyer["roles"]:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only the request buyer can accept a quotation.")
    if req["status"] not in ("open", "quoted", "reopened"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"Cannot accept quotation when request is '{req['status']}'.")
    if q["status"] in ("rejected", "withdrawn", "accepted"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"Cannot accept quotation in status '{q['status']}'.")

    now = utc_now_iso()
    claimed_request = conn.execute(
        """
        UPDATE part_requests SET status = 'accepted', updated_at = ?
        WHERE id = ? AND status IN ('open', 'quoted', 'reopened')
        RETURNING id
        """,
        (now, req["id"]),
    ).fetchone()
    if not claimed_request:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Request is no longer open for acceptance.")

    accepted_quote = conn.execute(
        """
        UPDATE seller_quotations SET status = 'accepted', updated_at = ?
        WHERE id = ? AND status NOT IN ('rejected', 'withdrawn', 'accepted')
        RETURNING id
        """,
        (now, quotation_id),
    ).fetchone()
    if not accepted_quote:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Quotation is no longer available.")

    if q["part_listing_id"] is not None:
        qty = int(req["quantity"])
        reserved = conn.execute(
            """
            UPDATE part_listings
            SET stock_qty = stock_qty - ?, updated_at = ?
            WHERE id = ? AND seller_id = ? AND status = 'active' AND stock_qty >= ?
            RETURNING id
            """,
            (qty, now, q["part_listing_id"], q["seller_id"], qty),
        ).fetchone()
        if not reserved:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Referenced part listing is no longer active or has insufficient stock.",
            )

    latest_co = conn.execute(
        "SELECT * FROM counter_offers WHERE quotation_id = ? ORDER BY id DESC LIMIT 1",
        (quotation_id,),
    ).fetchone()
    unit_price = float(q["unit_price"])
    if latest_co and latest_co["status"] in ("pending", "accepted"):
        unit_price = float(latest_co["proposed_price"])
        conn.execute("UPDATE counter_offers SET status = 'accepted' WHERE id = ?", (latest_co["id"],))

    subtotal = round(unit_price * int(req["quantity"]) + float(q["delivery_fee"]), 2)
    comm_rate = get_setting_float(conn, "parts_commission_rate", 0.05)
    comm_amount = round(subtotal * comm_rate, 2)

    conn.execute(
        "UPDATE seller_quotations SET status = 'rejected', updated_at = ? WHERE part_request_id = ? AND id != ?",
        (now, req["id"], quotation_id),
    )

    o_cur = conn.execute(
        """
        INSERT INTO orders(
            order_type, buyer_id, seller_id, reference_id, item_summary,
            subtotal, commission_rate, commission_amount, total_amount,
            payment_mode, order_status, is_simulated, created_at, updated_at
        )
        VALUES ('reverse_auction', ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed_simulated', 1, ?, ?)
        """,
        (
            req["buyer_id"],
            q["seller_id"],
            quotation_id,
            f"Reverse Auction: {req['quantity']}x {req['part_name']} ({req['make']} {req['model']})",
            subtotal,
            comm_rate,
            comm_amount,
            subtotal,
            "direct_offline" if payload["payment_method"] == "direct_agreed" else "simulated_platform",
            now,
            now,
        ),
    )
    order_id = o_cur.lastrowid
    pay_res = SimulatedPaymentAdapter().process_simulated_payment(order_id, subtotal, payload["payment_method"])
    conn.execute(
        """
        INSERT INTO payment_records(order_id, payer_id, amount, method, status, simulated_ref, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        (order_id, req["buyer_id"], subtotal, payload["payment_method"], pay_res.status, pay_res.simulated_ref, now),
    )
    conn.execute(
        """
        INSERT INTO commission_records(order_id, payee_id, gross_amount, commission_rate, commission_amount, net_amount, settlement_status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, 'simulated_pending', ?)
        """,
        (order_id, q["seller_id"], subtotal, comm_rate, comm_amount, round(subtotal - comm_amount, 2), now),
    )

    record_status_change(conn, "part_request", req["id"], req["status"], "accepted", buyer["id"], f"Accepted quote #{quotation_id}")
    record_audit(conn, buyer["id"], "customer", "quotation_accepted_simulated_order", "order", order_id, {"quotation_id": quotation_id, "total": subtotal})
    create_notification(
        conn,
        q["seller_id"],
        f"Quotation #{quotation_id} Accepted (Demo Order #{order_id})",
        f"{buyer['full_name']} accepted your quotation for {req['part_name']}.",
        "/account",
    )

    updated_req = conn.execute("SELECT * FROM part_requests WHERE id = ?", (req["id"],)).fetchone()
    order = dict(conn.execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone())
    order["simulated_payment"] = {
        "simulated_ref": pay_res.simulated_ref,
        "status": pay_res.status,
        "disclaimer": pay_res.disclaimer,
    }
    return {"request": _enrich_part_request(conn, updated_req), "order": order}


def reopen_part_request(conn: sqlite3.Connection, part_request_id: int, buyer: dict) -> dict[str, Any]:
    req = conn.execute("SELECT * FROM part_requests WHERE id = ?", (part_request_id,)).fetchone()
    if not req:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Part request not found.")
    if req["buyer_id"] != buyer["id"] and "admin" not in buyer["roles"]:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only the request buyer can reopen it.")
    if req["status"] == "accepted":
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Accepted requests cannot be reopened.")

    now_dt = datetime.now(timezone.utc).replace(microsecond=0)
    new_exp = (now_dt + timedelta(hours=72)).isoformat()
    conn.execute(
        """
        UPDATE part_requests
        SET status = 'reopened', expires_at = ?, reopen_count = reopen_count + 1, updated_at = ?
        WHERE id = ?
        """,
        (new_exp, now_dt.isoformat(), part_request_id),
    )
    record_status_change(conn, "part_request", part_request_id, req["status"], "reopened", buyer["id"], "Reopened for fresh quotations")
    updated = conn.execute("SELECT * FROM part_requests WHERE id = ?", (part_request_id,)).fetchone()
    return _enrich_part_request(conn, updated)


def respond_to_counter_offer(conn: sqlite3.Connection, quotation_id: int, action: str, actor: dict) -> dict[str, Any]:
    q = conn.execute("SELECT * FROM seller_quotations WHERE id = ?", (quotation_id,)).fetchone()
    if not q:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Quotation not found.")
    req = conn.execute("SELECT * FROM part_requests WHERE id = ?", (q["part_request_id"],)).fetchone()
    if req["status"] not in ("open", "quoted", "reopened"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Request is no longer active.")

    latest_co = conn.execute(
        "SELECT * FROM counter_offers WHERE quotation_id = ? AND status = 'pending' ORDER BY id DESC LIMIT 1",
        (quotation_id,),
    ).fetchone()
    if not latest_co:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="No pending counteroffer to respond to.")

    is_admin = "admin" in actor["roles"]
    if latest_co["sender_role"] == "buyer" and actor["id"] != q["seller_id"] and not is_admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only the quoting seller can respond to this counteroffer.")
    if latest_co["sender_role"] == "seller" and actor["id"] != req["buyer_id"] and not is_admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only the request buyer can respond to this counteroffer.")

    now = utc_now_iso()
    conn.execute("UPDATE counter_offers SET status = ? WHERE id = ?", (action, latest_co["id"]))
    if action == "accepted":
        conn.execute(
            "UPDATE seller_quotations SET unit_price = ?, status = 'submitted', updated_at = ? WHERE id = ?",
            (latest_co["proposed_price"], now, quotation_id),
        )
    else:
        conn.execute(
            "UPDATE seller_quotations SET status = 'submitted', updated_at = ? WHERE id = ?",
            (now, quotation_id),
        )

    create_notification(
        conn,
        latest_co["sender_id"],
        f"Counteroffer {action.title()} on Quote #{quotation_id}",
        f"{actor['full_name']} {action} your proposed price of INR {latest_co['proposed_price']:,.0f}/unit.",
        "/reverse-auction",
    )
    record_audit(conn, actor["id"], actor["roles"][0], f"counter_offer_{action}", "seller_quotation", quotation_id, {"price": latest_co["proposed_price"]})
    updated = conn.execute("SELECT * FROM part_requests WHERE id = ?", (req["id"],)).fetchone()
    return _enrich_part_request(conn, updated)


def cancel_part_request(conn: sqlite3.Connection, part_request_id: int, buyer: dict) -> dict[str, Any]:
    req = conn.execute("SELECT * FROM part_requests WHERE id = ?", (part_request_id,)).fetchone()
    if not req:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Part request not found.")
    if req["buyer_id"] != buyer["id"] and "admin" not in buyer["roles"]:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only the request buyer can cancel it.")
    if req["status"] in ("accepted", "cancelled"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"Cannot cancel a request in status '{req['status']}'.")

    now = utc_now_iso()
    conn.execute("UPDATE part_requests SET status = 'cancelled', updated_at = ? WHERE id = ?", (now, part_request_id))
    conn.execute(
        "UPDATE seller_quotations SET status = 'rejected', updated_at = ? WHERE part_request_id = ? AND status IN ('submitted', 'countered')",
        (now, part_request_id),
    )
    record_status_change(conn, "part_request", part_request_id, req["status"], "cancelled", buyer["id"], "Cancelled by buyer")
    record_audit(conn, buyer["id"], buyer["roles"][0], "part_request_cancelled", "part_request", part_request_id)
    updated = conn.execute("SELECT * FROM part_requests WHERE id = ?", (part_request_id,)).fetchone()
    return _enrich_part_request(conn, updated)


def withdraw_quotation(conn: sqlite3.Connection, quotation_id: int, seller: dict) -> dict[str, Any]:
    q = conn.execute("SELECT * FROM seller_quotations WHERE id = ?", (quotation_id,)).fetchone()
    if not q:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Quotation not found.")
    if q["seller_id"] != seller["id"] and "admin" not in seller["roles"]:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only the quoting seller can withdraw this quotation.")
    if q["status"] in ("accepted", "rejected", "withdrawn"):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"Quotation is already '{q['status']}'.")

    now = utc_now_iso()
    conn.execute("UPDATE seller_quotations SET status = 'withdrawn', updated_at = ? WHERE id = ?", (now, quotation_id))
    remaining = conn.execute(
        "SELECT COUNT(*) AS cnt FROM seller_quotations WHERE part_request_id = ? AND status IN ('submitted', 'countered')",
        (q["part_request_id"],),
    ).fetchone()["cnt"]
    req = conn.execute("SELECT * FROM part_requests WHERE id = ?", (q["part_request_id"],)).fetchone()
    if remaining == 0 and req["status"] == "quoted":
        conn.execute("UPDATE part_requests SET status = 'open', updated_at = ? WHERE id = ?", (now, req["id"]))
        record_status_change(conn, "part_request", req["id"], "quoted", "open", seller["id"], "Only active quote withdrawn")

    create_notification(
        conn,
        req["buyer_id"],
        f"Quotation #{quotation_id} Withdrawn",
        f"{seller['full_name']} withdrew their quotation for {req['part_name']}.",
        "/reverse-auction",
    )
    record_audit(conn, seller["id"], seller["roles"][0], "quotation_withdrawn", "seller_quotation", quotation_id)
    updated = conn.execute("SELECT * FROM part_requests WHERE id = ?", (req["id"],)).fetchone()
    return _enrich_part_request(conn, updated)
