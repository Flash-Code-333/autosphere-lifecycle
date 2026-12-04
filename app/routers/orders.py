"""Hybrid simulated orders, payment records, commissions, and public fee configuration."""

from __future__ import annotations

from fastapi import APIRouter, Depends

from app.config import Settings
from app.db import get_connection, get_setting_float
from app.security import get_current_user, get_settings

router = APIRouter(prefix="/api/orders", tags=["orders"])


@router.get("/settings/public")
def public_fee_settings(settings: Settings = Depends(get_settings)):
    conn = get_connection(settings.database_path)
    try:
        title_row = conn.execute("SELECT value FROM platform_settings WHERE key = 'platform_title'").fetchone()
        return {
            "platform_title": title_row["value"] if title_row else settings.app_name,
            "inspection_fee_car": get_setting_float(conn, "inspection_fee_car", settings.default_inspection_fee_car),
            "inspection_fee_bike": get_setting_float(conn, "inspection_fee_bike", settings.default_inspection_fee_bike),
            "parts_commission_rate": get_setting_float(conn, "parts_commission_rate", settings.default_parts_commission_rate),
            "inspection_commission_rate": get_setting_float(conn, "inspection_commission_rate", settings.default_inspection_commission_rate),
            "prototype_disclaimer": (
                "Academic ₹0-cost prototype: all orders, checkout states, commissions, and masked calls are simulated."
            ),
        }
    finally:
        conn.close()


@router.get("")
def list_my_orders(
    scope: str = "mine",
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        if scope == "all" and "admin" in user["roles"]:
            rows = conn.execute(
                """
                SELECT o.*, ub.full_name AS buyer_name, us.full_name AS seller_name
                FROM orders o
                JOIN users ub ON ub.id = o.buyer_id
                LEFT JOIN users us ON us.id = o.seller_id
                ORDER BY o.created_at DESC
                """
            ).fetchall()
        else:
            rows = conn.execute(
                """
                SELECT o.*, ub.full_name AS buyer_name, us.full_name AS seller_name
                FROM orders o
                JOIN users ub ON ub.id = o.buyer_id
                LEFT JOIN users us ON us.id = o.seller_id
                WHERE o.buyer_id = ? OR o.seller_id = ?
                ORDER BY o.created_at DESC
                """,
                (user["id"], user["id"]),
            ).fetchall()

        orders = []
        for r in rows:
            od = dict(r)
            od["is_simulated"] = bool(od["is_simulated"])
            pay = conn.execute("SELECT * FROM payment_records WHERE order_id = ? ORDER BY id DESC LIMIT 1", (od["id"],)).fetchone()
            comm = conn.execute("SELECT * FROM commission_records WHERE order_id = ? ORDER BY id DESC LIMIT 1", (od["id"],)).fetchone()
            od["payment_record"] = dict(pay) if pay else None
            od["commission_record"] = dict(comm) if comm else None
            orders.append(od)
        return {"orders": orders}
    finally:
        conn.close()
