"""My Garage REST API routes."""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status

from app.config import Settings
from app.db import db_transaction, get_connection, utc_now_iso
from app.schemas import (
    DocumentCreateRequest,
    ExpenseCreateRequest,
    GarageVehicleCreateRequest,
    GarageVehicleUpdateRequest,
    ReminderCreateRequest,
    ReminderStatusRequest,
    ReplacementCreateRequest,
    ServiceRecordCreateRequest,
)
from app.security import get_current_user, get_settings, require_roles
from app.services.garage import (
    _require_garage_owner,
    add_garage_vehicle,
    add_service_record,
    delete_garage_record,
    delete_garage_vehicle,
    get_garage_vehicle_detail,
    get_shared_resale_summary,
    toggle_resale_share,
    update_garage_vehicle,
)

router = APIRouter(prefix="/api/garage", tags=["garage"])


@router.get("/vehicles")
def list_my_garage_vehicles(
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        rows = conn.execute(
            "SELECT id FROM user_garage_vehicles WHERE owner_id = ? ORDER BY created_at DESC",
            (user["id"],),
        ).fetchall()
        vehicles = [get_garage_vehicle_detail(conn, r["id"], user) for r in rows]
        return {"vehicles": vehicles}
    finally:
        conn.close()


@router.post("/vehicles", status_code=status.HTTP_201_CREATED)
def create_garage_vehicle(
    payload: GarageVehicleCreateRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return add_garage_vehicle(conn, payload.model_dump(), user)


@router.get("/vehicles/{garage_vehicle_id}")
def get_garage_vehicle(
    garage_vehicle_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        return get_garage_vehicle_detail(conn, garage_vehicle_id, user)
    finally:
        conn.close()


@router.patch("/vehicles/{garage_vehicle_id}")
def edit_garage_vehicle(
    garage_vehicle_id: int,
    payload: GarageVehicleUpdateRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return update_garage_vehicle(conn, garage_vehicle_id, payload.model_dump(exclude_unset=True), user)


@router.delete("/vehicles/{garage_vehicle_id}")
def remove_garage_vehicle(
    garage_vehicle_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return delete_garage_vehicle(conn, garage_vehicle_id, user)


@router.post("/vehicles/{garage_vehicle_id}/services", status_code=status.HTTP_201_CREATED)
def create_service_record(
    garage_vehicle_id: int,
    payload: ServiceRecordCreateRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return add_service_record(conn, garage_vehicle_id, payload.model_dump(), user, provider_verified=False)


@router.post("/vehicles/{garage_vehicle_id}/services/provider-verified", status_code=status.HTTP_201_CREATED)
def create_provider_verified_service(
    garage_vehicle_id: int,
    payload: ServiceRecordCreateRequest,
    user: dict = Depends(require_roles("garage_partner", "admin")),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return add_service_record(conn, garage_vehicle_id, payload.model_dump(), user, provider_verified=True)


@router.post("/vehicles/{garage_vehicle_id}/replacements", status_code=status.HTTP_201_CREATED)
def create_replacement_record(
    garage_vehicle_id: int,
    payload: ReplacementCreateRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    now = utc_now_iso()
    with db_transaction(settings.database_path) as conn:
        gv = _require_garage_owner(conn, garage_vehicle_id, user)
        if payload.part_id is not None:
            part_row = conn.execute("SELECT id FROM parts WHERE id = ?", (payload.part_id,)).fetchone()
            if not part_row:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Referenced part not found.")
        conn.execute(
            """
            INSERT INTO replacement_records(
                garage_vehicle_id, part_id, part_name, brand, part_type, replaced_date,
                odometer_km, cost, warranty_months, notes, created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                garage_vehicle_id,
                payload.part_id,
                payload.part_name.strip(),
                payload.brand,
                payload.part_type,
                payload.replaced_date,
                payload.odometer_km,
                payload.cost,
                payload.warranty_months,
                payload.notes,
                now,
            ),
        )
        if payload.odometer_km > gv["current_odometer"]:
            conn.execute(
                "UPDATE user_garage_vehicles SET current_odometer = ?, updated_at = ? WHERE id = ?",
                (payload.odometer_km, now, garage_vehicle_id),
            )
        return get_garage_vehicle_detail(conn, garage_vehicle_id, user)


@router.post("/vehicles/{garage_vehicle_id}/reminders", status_code=status.HTTP_201_CREATED)
def create_reminder(
    garage_vehicle_id: int,
    payload: ReminderCreateRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    now = utc_now_iso()
    with db_transaction(settings.database_path) as conn:
        _require_garage_owner(conn, garage_vehicle_id, user)
        conn.execute(
            """
            INSERT INTO maintenance_reminders(
                garage_vehicle_id, title, category, due_date, due_odometer, status, source, notes, created_at, updated_at
            )
            VALUES (?, ?, ?, ?, ?, 'upcoming', 'user', ?, ?, ?)
            """,
            (
                garage_vehicle_id,
                payload.title.strip(),
                payload.category.strip(),
                payload.due_date,
                payload.due_odometer,
                payload.notes,
                now,
                now,
            ),
        )
        return get_garage_vehicle_detail(conn, garage_vehicle_id, user)


@router.patch("/reminders/{reminder_id}")
def update_reminder_status(
    reminder_id: int,
    payload: ReminderStatusRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        rem = conn.execute("SELECT garage_vehicle_id FROM maintenance_reminders WHERE id = ?", (reminder_id,)).fetchone()
        if not rem:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Reminder not found.")
        _require_garage_owner(conn, rem["garage_vehicle_id"], user)
        conn.execute(
            "UPDATE maintenance_reminders SET status = ?, updated_at = ? WHERE id = ?",
            (payload.status, utc_now_iso(), reminder_id),
        )
        return get_garage_vehicle_detail(conn, rem["garage_vehicle_id"], user)


@router.post("/vehicles/{garage_vehicle_id}/expenses", status_code=status.HTTP_201_CREATED)
def create_expense(
    garage_vehicle_id: int,
    payload: ExpenseCreateRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    now = utc_now_iso()
    with db_transaction(settings.database_path) as conn:
        gv = _require_garage_owner(conn, garage_vehicle_id, user)
        if payload.attachment_file_id is not None:
            f = conn.execute("SELECT owner_id FROM uploaded_files WHERE id = ?", (payload.attachment_file_id,)).fetchone()
            if not f or (f["owner_id"] != user["id"] and "admin" not in user["roles"]):
                raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Unauthorized expense attachment.")
            conn.execute("UPDATE uploaded_files SET visibility = 'garage_doc' WHERE id = ?", (payload.attachment_file_id,))
        conn.execute(
            """
            INSERT INTO expense_records(
                garage_vehicle_id, expense_date, category, amount, odometer_km, description, attachment_file_id, created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                garage_vehicle_id,
                payload.expense_date,
                payload.category,
                payload.amount,
                payload.odometer_km,
                payload.description,
                payload.attachment_file_id,
                now,
            ),
        )
        if payload.odometer_km and payload.odometer_km > gv["current_odometer"]:
            conn.execute(
                "UPDATE user_garage_vehicles SET current_odometer = ?, updated_at = ? WHERE id = ?",
                (payload.odometer_km, now, garage_vehicle_id),
            )
        return get_garage_vehicle_detail(conn, garage_vehicle_id, user)


@router.post("/vehicles/{garage_vehicle_id}/documents", status_code=status.HTTP_201_CREATED)
def create_document(
    garage_vehicle_id: int,
    payload: DocumentCreateRequest,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    now = utc_now_iso()
    with db_transaction(settings.database_path) as conn:
        _require_garage_owner(conn, garage_vehicle_id, user)
        if payload.file_id is not None:
            f = conn.execute("SELECT owner_id FROM uploaded_files WHERE id = ?", (payload.file_id,)).fetchone()
            if not f or (f["owner_id"] != user["id"] and "admin" not in user["roles"]):
                raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Unauthorized document file.")
            conn.execute("UPDATE uploaded_files SET visibility = 'garage_doc' WHERE id = ?", (payload.file_id,))
        conn.execute(
            """
            INSERT INTO vehicle_documents(
                garage_vehicle_id, doc_type, title, doc_number_masked, issue_date, expiry_date, file_id, notes, created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                garage_vehicle_id,
                payload.doc_type,
                payload.title.strip(),
                payload.doc_number_masked,
                payload.issue_date,
                payload.expiry_date,
                payload.file_id,
                payload.notes,
                now,
            ),
        )
        return get_garage_vehicle_detail(conn, garage_vehicle_id, user)


@router.post("/vehicles/{garage_vehicle_id}/share")
def set_share_status(
    garage_vehicle_id: int,
    enabled: bool = True,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return toggle_resale_share(conn, garage_vehicle_id, enabled, user)


@router.get("/shared/{share_token}")
def read_shared_summary(
    share_token: str,
    settings: Settings = Depends(get_settings),
):
    conn = get_connection(settings.database_path)
    try:
        return get_shared_resale_summary(conn, share_token)
    finally:
        conn.close()


@router.delete("/services/{record_id}")
def remove_service_record(
    record_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return delete_garage_record(conn, "services", record_id, user)


@router.delete("/replacements/{record_id}")
def remove_replacement_record(
    record_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return delete_garage_record(conn, "replacements", record_id, user)


@router.delete("/reminders/{record_id}")
def remove_reminder_record(
    record_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return delete_garage_record(conn, "reminders", record_id, user)


@router.delete("/expenses/{record_id}")
def remove_expense_record(
    record_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return delete_garage_record(conn, "expenses", record_id, user)


@router.delete("/documents/{record_id}")
def remove_document_record(
    record_id: int,
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    with db_transaction(settings.database_path) as conn:
        return delete_garage_record(conn, "documents", record_id, user)
