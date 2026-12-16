"""Reverse Auction (buyer part request / seller quotation) REST API routes."""

from __future__ import annotations

from fastapi import APIRouter, Depends, status

from app.config import Settings
from app.db import db_transaction
from app.schemas import (
    AcceptQuotationRequest,
    CounterOfferCreateRequest,
    CounterOfferRespondRequest,
    PartRequestCreateRequest,
    QuotationCreateRequest,
)
from app.security import get_current_user, get_settings, require_roles
from app.services.parts import (
    _enrich_part_request,
    accept_quotation,
    cancel_part_request,
    create_part_request,
    expire_stale_part_requests,
    reopen_part_request,
    respond_to_counter_offer,
    submit_counter_offer,
    submit_quotation,
    withdraw_quotation,
)

router = APIRouter(prefix="/api/reverse-auction", tags=["reverse_auction"])


@router.get("/requests")
def list_part_requests(
    scope: str = "mine",
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        expire_stale_part_requests(conn)
        roles = set(user["roles"])
        if scope == "all" and "admin" in roles:
            rows = conn.execute("SELECT * FROM part_requests ORDER BY created_at DESC, id DESC").fetchall()
        elif scope == "matching" and roles.intersection({"parts_seller", "admin"}):
            rows = conn.execute(
                """
                SELECT * FROM part_requests
                WHERE status IN ('open', 'quoted', 'reopened')
                ORDER BY expires_at ASC
                """
            ).fetchall()
        elif scope == "my_quotes" and roles.intersection({"parts_seller", "admin"}):
            rows = conn.execute(
                """
                SELECT DISTINCT pr.*
                FROM part_requests pr
                JOIN seller_quotations sq ON sq.part_request_id = pr.id
                WHERE sq.seller_id = ?
                ORDER BY pr.updated_at DESC, pr.id DESC
                """,
                (user["id"],),
            ).fetchall()
        else:
            rows = conn.execute(
                "SELECT * FROM part_requests WHERE buyer_id = ? ORDER BY created_at DESC, id DESC",
                (user["id"],),
            ).fetchall()
        return {"requests": [_enrich_part_request(conn, r) for r in rows]}


@router.post("/requests", status_code=status.HTTP_201_CREATED)
def post_part_request(
    payload: PartRequestCreateRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return {"request": create_part_request(conn, payload.model_dump(), user)}


@router.post("/requests/{part_request_id}/quotations", status_code=status.HTTP_201_CREATED)
def create_quotation(
    part_request_id: int,
    payload: QuotationCreateRequest,
    user: dict = Depends(require_roles("parts_seller", "admin")),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return {"request": submit_quotation(conn, part_request_id, payload.model_dump(), user)}


@router.post("/quotations/{quotation_id}/counter", status_code=status.HTTP_201_CREATED)
def counter_quotation(
    quotation_id: int,
    payload: CounterOfferCreateRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return {"request": submit_counter_offer(conn, quotation_id, payload.model_dump(), user)}


@router.post("/quotations/{quotation_id}/counter/respond")
def respond_counter(
    quotation_id: int,
    payload: CounterOfferRespondRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return {"request": respond_to_counter_offer(conn, quotation_id, payload.action, user)}


@router.post("/quotations/{quotation_id}/accept")
def accept_quote(
    quotation_id: int,
    payload: AcceptQuotationRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path, immediate=True) as conn:
        return accept_quotation(conn, quotation_id, payload.model_dump(), user)


@router.post("/quotations/{quotation_id}/withdraw")
def withdraw_quote(
    quotation_id: int,
    user: dict = Depends(require_roles("parts_seller", "admin")),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return {"request": withdraw_quotation(conn, quotation_id, user)}


@router.post("/requests/{part_request_id}/reopen")
def reopen_request(
    part_request_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return {"request": reopen_part_request(conn, part_request_id, user)}


@router.post("/requests/{part_request_id}/cancel")
def cancel_request(
    part_request_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return {"request": cancel_part_request(conn, part_request_id, user)}
