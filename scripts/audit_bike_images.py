#!/usr/bin/env python3
"""Automated audit of every bike model image in AutoSphere (SQLite or PostgreSQL).

Checks:
1. Model record exists.
2. Image reference exists.
3. Image file exists on disk.
4. Image is readable.
5. Resolution check.
6. True RGBA transparency check.
7. Uniqueness (no incorrectly shared generic image across models).
"""

from __future__ import annotations

import os
import sqlite3
import sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from app.adapters.storage import resolve_stored_path
from app.config import load_settings


def main() -> None:
    settings = load_settings()
    if settings.is_postgres:
        import psycopg2
        import psycopg2.extras

        dsn = settings.database_url
        conn = psycopg2.connect(dsn)
        cur = conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor)
        cur.execute(
            """
            SELECT v.id, v.make, v.model, v.variant, lm.file_id, uf.storage_name, uf.mime_type
            FROM public.vehicles v
            JOIN public.vehicle_listings vl ON vl.vehicle_id = v.id
            LEFT JOIN public.listing_media lm ON lm.listing_id = vl.id AND lm.is_primary = 1
            LEFT JOIN public.uploaded_files uf ON uf.id = lm.file_id
            WHERE v.category = 'bike'
            ORDER BY v.make, v.model
            """
        )
        rows = [dict(r) for r in cur.fetchall()]
        conn.close()
        backend = "PostgreSQL"
    else:
        conn = sqlite3.connect(str(settings.database_path))
        conn.row_factory = sqlite3.Row
        rows = [
            dict(r)
            for r in conn.execute(
                """
                SELECT v.id, v.make, v.model, v.variant, lm.file_id, uf.storage_name, uf.mime_type
                FROM vehicles v
                JOIN vehicle_listings vl ON vl.vehicle_id = v.id
                LEFT JOIN listing_media lm ON lm.listing_id = vl.id AND lm.is_primary = 1
                LEFT JOIN uploaded_files uf ON uf.id = lm.file_id
                WHERE v.category = 'bike'
                ORDER BY v.make, v.model
                """
            ).fetchall()
        ]
        conn.close()
        backend = "SQLite"

    seen_storage: dict[str, int] = {}
    valid = 0
    missing = 0
    broken = 0
    non_transparent = 0
    low_res = 0

    for r in rows:
        sn = r.get("storage_name")
        if not sn or not r.get("file_id"):
            missing += 1
            print(f"MISSING: {r['make']} {r['model']}")
            continue
        seen_storage[sn] = seen_storage.get(sn, 0) + 1
        try:
            p = resolve_stored_path(settings.upload_dir, sn)
            im = Image.open(p)
            w, h = im.size
            if w < 800 or h < 500:
                low_res += 1
            arr = np.array(im.convert("RGBA"))
            has_alpha = im.mode == "RGBA" and bool((arr[:, :, 3] < 10).any())
            if not has_alpha:
                non_transparent += 1
            valid += 1
        except Exception as exc:
            broken += 1
            print(f"BROKEN: {r['make']} {r['model']} ({sn}): {exc}")

    duplicates = sum(c - 1 for c in seen_storage.values() if c > 1)
    print(f"\n=== AutoSphere Bike Image Audit ({backend}) ===")
    print(f"Total bike models           : {len(rows)}")
    print(f"Models with valid images    : {valid}")
    print(f"Models missing images       : {missing}")
    print(f"Broken image references     : {broken}")
    print(f"Non-transparent images      : {non_transparent}")
    print(f"Low-res (<800x500) images   : {low_res}")
    print(f"Incorrectly duplicated      : {duplicates}")


if __name__ == "__main__":
    main()
