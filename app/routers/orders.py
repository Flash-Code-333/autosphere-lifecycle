"""Hybrid simulated orders, payment records, commissions, and public fee configuration."""

from __future__ import annotations

from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field

from app.config import Settings
from app.db import db_transaction, get_connection, get_setting_float, utc_now_iso
from app.security import get_current_user, get_settings
from app.services.audit import create_notification, record_audit, record_status_change
from app.services.cache import cache_get, cache_set, db_cache_scope

router = APIRouter(prefix="/api/orders", tags=["orders"])

CANCELLABLE_ORDER_STATUSES = {"created_simulated", "confirmed_simulated"}


class OrderCancelRequest(BaseModel):
    reason: Optional[str] = Field(default=None, max_length=400)


@router.get("/settings/public")
def public_fee_settings(settings: Settings = Depends(get_settings)):
    cache_key = f"{db_cache_scope(settings.database_path)}:public_settings"
    cached = cache_get(cache_key)
    if cached is not None:
        return cached

    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            """
            SELECT key, value FROM platform_settings
            WHERE key IN ('platform_title', 'inspection_fee_bike', 'parts_commission_rate', 'inspection_commission_rate')
            """
        ).fetchall()
        vals = {r["key"]: r["value"] for r in rows}

        def _float_or(key: str, default: float) -> float:
            try:
                return float(vals[key]) if key in vals else default
            except (TypeError, ValueError):
                return default

        payload = {
            "platform_title": vals.get("platform_title") or settings.app_name,
            "inspection_fee_bike": _float_or("inspection_fee_bike", settings.default_inspection_fee_bike),
            "parts_commission_rate": _float_or("parts_commission_rate", settings.default_parts_commission_rate),
            "inspection_commission_rate": _float_or("inspection_commission_rate", settings.default_inspection_commission_rate),
            "prototype_disclaimer": (
                "Academic ₹0-cost prototype: all orders, checkout states, commissions, and masked calls are simulated."
            ),
        }
        return cache_set(cache_key, payload, ttl_seconds=60.0)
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


@router.post("/{order_id}/cancel")
def cancel_order(
    order_id: int,
    payload: Optional[OrderCancelRequest] = None,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    reason = (payload.reason or "").strip() if payload and payload.reason else "Cancelled by user"
    now = utc_now_iso()

    with db_transaction(settings.database_path, immediate=True) as conn:
        order = conn.execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone()
        if not order:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order not found.")

        is_admin = "admin" in user["roles"]
        if order["buyer_id"] != user["id"] and not is_admin:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not authorized to cancel this order.")

        old_status = order["order_status"]
        if old_status not in CANCELLABLE_ORDER_STATUSES:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Order in status '{old_status}' cannot be cancelled.",
            )

        updated_row = conn.execute(
            """
            UPDATE orders
            SET order_status = 'cancelled', updated_at = ?
            WHERE id = ? AND order_status IN ('created_simulated', 'confirmed_simulated')
            RETURNING id
            """,
            (now, order_id),
        ).fetchone()
        if not updated_row:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Order is no longer eligible for cancellation.",
            )

        pay = conn.execute(
            "SELECT * FROM payment_records WHERE order_id = ? ORDER BY id DESC LIMIT 1",
            (order_id,),
        ).fetchone()
        comm = conn.execute(
            "SELECT * FROM commission_records WHERE order_id = ? ORDER BY id DESC LIMIT 1",
            (order_id,),
        ).fetchone()

        pay_dict = dict(pay) if pay else None
        if pay_dict and pay_dict["status"] == "simulated_paid":
            refund_notice = (
                "Order cancelled. Automatic refund is not supported in this simulated payment adapter; "
                "payment remains recorded as 'simulated_paid' pending manual follow-up."
            )
        elif pay_dict and pay_dict["status"] == "simulated_pending":
            refund_notice = "Order cancelled. No simulated payment was settled ('simulated_pending')."
        else:
            refund_notice = "Order cancelled."

        record_status_change(conn, "order", order_id, old_status, "cancelled", user["id"], reason)
        record_audit(
            conn,
            user["id"],
            "admin" if is_admin else user["roles"][0],
            "order_cancelled",
            "order",
            order_id,
            {"old_status": old_status, "reason": reason, "payment_status": pay_dict["status"] if pay_dict else None},
        )
        if order["seller_id"] and order["seller_id"] != user["id"]:
            create_notification(
                conn,
                order["seller_id"],
                f"Order #{order_id} Cancelled",
                f"Order #{order_id} ({order['item_summary']}) was cancelled.",
                "/account",
            )

        refreshed = dict(conn.execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone())
        refreshed["is_simulated"] = bool(refreshed["is_simulated"])
        refreshed["payment_record"] = pay_dict
        refreshed["commission_record"] = dict(comm) if comm else None

    return {
        "order": refreshed,
        "refund_notice": refund_notice,
    }
