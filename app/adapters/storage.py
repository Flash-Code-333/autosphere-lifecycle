"""Local access-controlled file storage adapter with strict MIME, extension, and magic-byte validation."""

from __future__ import annotations

import uuid
from dataclasses import dataclass
from pathlib import Path
from typing import Optional

from fastapi import HTTPException, status

ALLOWED_TYPES: dict[str, dict[str, object]] = {
    "image/jpeg": {"exts": {".jpg", ".jpeg"}},
    "image/png": {"exts": {".png"}},
    "image/webp": {"exts": {".webp"}},
    "application/pdf": {"exts": {".pdf"}},
}


@dataclass(frozen=True)
class StoredFile:
    storage_name: str
    original_name: str
    mime_type: str
    size_bytes: int


def _detect_magic_mime(data: bytes) -> Optional[str]:
    if len(data) >= 3 and data[:3] == b"\xff\xd8\xff":
        return "image/jpeg"
    if len(data) >= 8 and data[:8] == b"\x89PNG\r\n\x1a\n":
        return "image/png"
    if len(data) >= 12 and data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "image/webp"
    if len(data) >= 4 and data[:4] == b"%PDF":
        return "application/pdf"
    return None


def save_validated_file(
    upload_dir: Path,
    original_name: str,
    declared_mime: Optional[str],
    data: bytes,
    max_bytes: int,
    allow_pdf: bool = True,
) -> StoredFile:
    if not data:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Uploaded file is empty.")
    if len(data) > max_bytes:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"File exceeds maximum allowed size of {max_bytes // (1024 * 1024)} MB.",
        )

    safe_orig = Path(original_name or "upload").name
    ext = Path(safe_orig).suffix.lower()
    detected_mime = _detect_magic_mime(data)
    if not detected_mime or detected_mime not in ALLOWED_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unsupported file format. Allowed formats: JPEG, PNG, WEBP, PDF.",
        )
    if not allow_pdf and detected_mime == "application/pdf":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only image files (JPEG, PNG, WEBP) are allowed for this upload.",
        )

    allowed_exts = ALLOWED_TYPES[detected_mime]["exts"]
    if ext not in allowed_exts:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"File extension '{ext or '(none)'}' does not match detected content type '{detected_mime}'.",
        )

    if declared_mime and declared_mime not in ALLOWED_TYPES and declared_mime != "application/octet-stream":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unsupported declared MIME type.",
        )

    storage_name = f"{uuid.uuid4().hex}{ext}"
    upload_dir.mkdir(parents=True, exist_ok=True)
    target = (upload_dir / storage_name).resolve()
    if target.parent != upload_dir.resolve():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid upload target path.")
    target.write_bytes(data)

    return StoredFile(
        storage_name=storage_name,
        original_name=safe_orig[:180],
        mime_type=detected_mime,
        size_bytes=len(data),
    )


def resolve_stored_path(upload_dir: Path, storage_name: str) -> Path:
    prefix_dirs = {
        "demo-asset:": ("demo-assets", "bike-images"),
        "bike-asset:": ("bike-images", "demo-assets"),
        "part-company-logo:": ("part-logos",),
        "part-asset:": ("part-images",),
    }
    upload_subdirs = {
        "bike-asset:": "bikes",
        "part-company-logo:": "parts_companies",
        "part-asset:": "parts",
    }
    static_root = Path(__file__).resolve().parent.parent.parent / "static"
    for prefix, subdirs in prefix_dirs.items():
        if storage_name.startswith(prefix):
            asset_name = Path(storage_name.split(":", 1)[1]).name
            if prefix == "bike-asset:":
                img_bikes_root = (static_root / "images" / "bikes").resolve()
                if img_bikes_root.is_dir():
                    for match in img_bikes_root.rglob(asset_name):
                        resolved = match.resolve()
                        if str(resolved).startswith(str(img_bikes_root)) and resolved.is_file():
                            return resolved
            if prefix in upload_subdirs:
                up_root = (upload_dir / upload_subdirs[prefix]).resolve()
                if up_root.is_dir():
                    for match in up_root.rglob(asset_name):
                        resolved = match.resolve()
                        if str(resolved).startswith(str(up_root)) and resolved.is_file():
                            return resolved
            for subdir in subdirs:
                base_dir = (static_root / subdir).resolve()
                candidate = (base_dir / asset_name).resolve()
                if candidate.parent == base_dir and candidate.is_file():
                    return candidate
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Asset not found.")

    base = upload_dir.resolve()
    candidate = (base / Path(storage_name).name).resolve()
    if candidate.parent != base or not candidate.is_file():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="File not found on storage.")
    return candidate
