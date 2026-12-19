#!/usr/bin/env python3
"""Upload all 50 verified motorcycle .webp images to Supabase Storage (`motorcycle-images`)
and transactionally update `public.motorcycle_models.main_image` and
`public.motorcycle_images.image_path` (where `is_primary = 1`).

Required in `.env` or environment (never hardcoded):
  SUPABASE_URL=https://hhhbumpxydtwpglfkgjm.supabase.co
  SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
  DATABASE_URL=postgresql://postgres.hhhbumpxydtwpglfkgjm:<password>@aws-0-ap-northeast-1.pooler.supabase.com:6543/postgres

Does NOT touch the KTM 390 Duke homepage hero image (`static/images/hero/ktm-duke-390-hero.png`).
Does NOT modify `image_status`, prices, specs, IDs, or unrelated records.
"""

from __future__ import annotations

import os
import sys
import urllib.error
import urllib.request
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from app.config import _load_dotenv_if_present

_load_dotenv_if_present()

BUCKET = "motorcycle-images"
BIKES_ROOT = ROOT / "static" / "images" / "bikes"


def upload_object(supabase_url: str, service_key: str, object_path: str, local_file: Path) -> str:
    url = f"{supabase_url.rstrip('/')}/storage/v1/object/{BUCKET}/{object_path}"
    data = local_file.read_bytes()
    req = urllib.request.Request(
        url,
        data=data,
        method="POST",
        headers={
            "Authorization": f"Bearer {service_key}",
            "apikey": service_key,
            "Content-Type": "image/webp",
            "x-upsert": "true",
        },
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        if resp.status not in (200, 201):
            raise RuntimeError(f"Upload failed ({resp.status}) for {object_path}")
    return f"{supabase_url.rstrip('/')}/storage/v1/object/public/{BUCKET}/{object_path}"


def verify_public_url(public_url: str) -> None:
    req = urllib.request.Request(public_url, method="GET", headers={"User-Agent": "AutoSphereVerifier/1.0"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        ctype = (resp.headers.get("Content-Type") or "").lower()
        if resp.status != 200 or not ctype.startswith("image/"):
            raise RuntimeError(f"Invalid public URL response: {resp.status} {ctype} for {public_url}")


def main() -> None:
    supabase_url = os.environ.get("SUPABASE_URL", "").strip()
    service_key = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "").strip()
    database_url = os.environ.get("DATABASE_URL", "").strip()

    if not supabase_url or not service_key or not database_url:
        print(
            "ERROR: Missing required environment variables in .env:\n"
            "  SUPABASE_URL=https://hhhbumpxydtwpglfkgjm.supabase.co\n"
            "  SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>\n"
            "  DATABASE_URL=postgresql://postgres.hhhbumpxydtwpglfkgjm:<password>@aws-0-ap-northeast-1.pooler.supabase.com:6543/postgres"
        )
        sys.exit(1)

    if database_url.startswith("postgresql+psycopg2://"):
        database_url = "postgresql://" + database_url[len("postgresql+psycopg2://") :]

    import psycopg2
    import psycopg2.extras

    conn = psycopg2.connect(database_url)
    conn.autocommit = False

    uploaded = 0
    missing = []
    updated = 0

    try:
        cur = conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor)
        cur.execute("SELECT id, brand_name, model_name, main_image FROM public.motorcycle_models ORDER BY id ASC")
        rows = cur.fetchall()
        print(f"Found {len(rows)} motorcycle records in public.motorcycle_models.\n")

        pending_updates: list[tuple[int, str]] = []
        for r in rows:
            rel = (r["main_image"] or "").strip()
            if not rel.startswith("/static/images/bikes/"):
                print(f"  SKIP (already non-local): #{r['id']} {r['brand_name']} {r['model_name']} -> {rel}")
                continue
            local_file = ROOT / rel.lstrip("/")
            if not local_file.is_file():
                missing.append(f"#{r['id']} {r['brand_name']} {r['model_name']} ({local_file})")
                continue
            with Image.open(local_file) as im:
                im.verify()

            object_path = rel[len("/static/images/bikes/") :]
            public_url = upload_object(supabase_url, service_key, object_path, local_file)
            verify_public_url(public_url)
            pending_updates.append((r["id"], public_url))
            uploaded += 1
            print(f"  OK [{uploaded:02d}/50]: {r['brand_name']} {r['model_name']} -> {object_path}")

        if missing:
            raise RuntimeError(f"Aborting DB update — missing files: {missing}")

        for model_id, public_url in pending_updates:
            cur.execute(
                "UPDATE public.motorcycle_models SET main_image = %s WHERE id = %s",
                (public_url, model_id),
            )
            cur.execute(
                "UPDATE public.motorcycle_images SET image_path = %s WHERE motorcycle_model_id = %s AND is_primary = 1",
                (public_url, model_id),
            )
            updated += 1

        conn.commit()
        print(f"\nDONE: uploaded={uploaded}, db_updated={updated}, missing={len(missing)}")
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


if __name__ == "__main__":
    main()
