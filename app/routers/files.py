"""Access-controlled file upload and authorized download endpoint."""

from __future__ import annotations

from typing import Optional
from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status
from fastapi.responses import FileResponse

from app.adapters.storage import resolve_stored_path, save_validated_file
from app.config import Settings
from app.db import db_transaction, get_connection, utc_now_iso
from app.security import get_current_user, get_current_user_optional, get_settings
from app.services.cache import cache_get, cache_set, db_cache_scope

router = APIRouter(prefix="/api/files", tags=["files"])

ALLOWED_VISIBILITIES = {
    "public_listing",
    "public_part",
    "private_doc",
    "inspection_evidence",
    "garage_doc",
    "chat_attachment",
}


@router.post("/upload", status_code=status.HTTP_201_CREATED)
async def upload_file(
    file: UploadFile = File(...),
    visibility: str = Form("public_listing"),
    access_scope_type: Optional[str] = Form(None),
    access_scope_id: Optional[int] = Form(None),
    user: dict = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
):
    if visibility not in ALLOWED_VISIBILITIES:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid file visibility classification.")
    data = await file.read()
    allow_pdf = visibility in {"private_doc", "garage_doc", "chat_attachment"}
    stored = save_validated_file(
        upload_dir=settings.upload_dir,
        original_name=file.filename or "upload",
        declared_mime=file.content_type,
        data=data,
        max_bytes=settings.max_upload_bytes,
        allow_pdf=allow_pdf,
    )
    now = utc_now_iso()
    with db_transaction(settings.database_path) as conn:
        cur = conn.execute(
            """
            INSERT INTO uploaded_files(
                owner_id, storage_name, original_name, mime_type, size_bytes,
                visibility, access_scope_type, access_scope_id, created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                user["id"],
                stored.storage_name,
                stored.original_name,
                stored.mime_type,
                stored.size_bytes,
                visibility,
                access_scope_type,
                access_scope_id,
                now,
            ),
        )
        file_id = cur.lastrowid
    return {
        "file": {
            "id": file_id,
            "original_name": stored.original_name,
            "mime_type": stored.mime_type,
            "size_bytes": stored.size_bytes,
            "visibility": visibility,
            "url": f"/api/files/{file_id}",
        }
    }


def _can_access_file(conn, row, user: Optional[dict]) -> bool:
    visibility = row["visibility"]
    if visibility == "public_part":
        return True

    user_id = user["id"] if user else None
    roles = set(user["roles"]) if user else set()
    is_admin = "admin" in roles

    if is_admin or (user_id is not None and row["owner_id"] == user_id):
        return True

    if visibility == "public_listing":
        # Public only if attached as non-private gallery media on an approved listing
        approved_media = conn.execute(
            """
            SELECT lm.id
            FROM listing_media lm
            JOIN vehicle_listings vl ON vl.id = lm.listing_id
            WHERE lm.file_id = ? AND lm.is_private_doc = 0 AND vl.listing_state = 'approved'
            LIMIT 1
            """,
            (row["id"],),
        ).fetchone()
        return approved_media is not None

    if user_id is None:
        return False

    if visibility == "private_doc":
        return False

    if visibility == "garage_doc":
        linked_vehicle = conn.execute(
            """
            SELECT 1
            FROM (
                SELECT garage_vehicle_id FROM service_records WHERE attachment_file_id = ?
                UNION ALL
                SELECT garage_vehicle_id FROM expense_records WHERE attachment_file_id = ?
                UNION ALL
                SELECT garage_vehicle_id FROM vehicle_documents WHERE file_id = ?
            ) linked
            JOIN user_garage_vehicles ugv ON ugv.id = linked.garage_vehicle_id
            WHERE ugv.owner_id = ?
            LIMIT 1
            """,
            (row["id"], row["id"], row["id"], user_id),
        ).fetchone()
        return linked_vehicle is not None

    if visibility == "inspection_evidence":
        ev = conn.execute(
            """
            SELECT ib.customer_id, vl.seller_id,
                   EXISTS(
                       SELECT 1 FROM inspection_assignments ia
                       WHERE ia.booking_id = ib.id AND ia.assignee_user_id = ?
                   ) AS is_assignee,
                   EXISTS(
                       SELECT 1 FROM inspection_reports ir
                       WHERE ir.booking_id = ib.id AND ir.review_status = 'approved'
                   ) AS report_approved
            FROM inspection_evidence ie
            JOIN inspection_bookings ib ON ib.id = ie.booking_id
            LEFT JOIN vehicle_listings vl ON vl.id = ib.listing_id
            WHERE ie.file_id = ?
            LIMIT 1
            """,
            (user_id, row["id"]),
        ).fetchone()
        if not ev:
            return False
        if ev["customer_id"] == user_id or ev["is_assignee"]:
            return True
        if ev["seller_id"] == user_id and ev["report_approved"]:
            return True
        return False

    if visibility == "chat_attachment":
        msg = conn.execute(
            """
            SELECT c.participant_a_id, c.participant_b_id
            FROM messages m
            JOIN conversations c ON c.id = m.conversation_id
            WHERE m.attachment_file_id = ?
            LIMIT 1
            """,
            (row["id"],),
        ).fetchone()
        if msg and user_id in (msg["participant_a_id"], msg["participant_b_id"]):
            return True
        return False

    return False


@router.get("/{file_id}")
def get_file(
    file_id: int,
    user: Optional[dict] = Depends(get_current_user_optional),
    settings: Settings = Depends(get_settings),
):
    scope = db_cache_scope(settings.database_path)
    pub_cache_key = f"{scope}:pubfile:{file_id}"
    cached_pub = cache_get(pub_cache_key)
    if cached_pub is not None:
        file_path = resolve_stored_path(settings.upload_dir, cached_pub["storage_name"])
        return FileResponse(
            path=str(file_path),
            media_type=cached_pub["mime_type"],
            filename=cached_pub["original_name"],
            headers={
                "X-Content-Type-Options": "nosniff",
                "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
                "ETag": f'"file-{file_id}-{cached_pub["size_bytes"]}"',
            },
        )

    conn = get_connection(settings.database_path)
    try:
        row = conn.execute("SELECT * FROM uploaded_files WHERE id = ?", (file_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="File not found.")
        if not _can_access_file(conn, row, user):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied for this file.")
        file_path = resolve_stored_path(settings.upload_dir, row["storage_name"])
        visibility = row["visibility"]
        meta = {
            "storage_name": row["storage_name"],
            "mime_type": row["mime_type"],
            "original_name": row["original_name"],
            "size_bytes": row["size_bytes"],
            "visibility": visibility,
        }
        if visibility in ("public_listing", "public_part"):
            # Cache only if publicly accessible even without user auth
            is_public_ok = visibility == "public_part" or _can_access_file(conn, row, None)
            if is_public_ok:
                cache_set(pub_cache_key, meta, ttl_seconds=300.0)
    finally:
        conn.close()

    is_public = meta["visibility"] in ("public_listing", "public_part")
    cache_header = (
        "public, max-age=86400, stale-while-revalidate=604800"
        if is_public
        else ("private, no-store" if meta["visibility"] in ("private_doc", "garage_doc") else "private, max-age=300")
    )
    headers = {"X-Content-Type-Options": "nosniff", "Cache-Control": cache_header}
    if is_public:
        headers["ETag"] = f'"file-{file_id}-{meta["size_bytes"]}"'
    return FileResponse(
        path=str(file_path),
        media_type=meta["mime_type"],
        filename=meta["original_name"],
        headers=headers,
    )
