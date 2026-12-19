#!/usr/bin/env python3
"""Generate motorcycle_image_manifest.json from the live DB and verify all 50 models:
- 50 DB records exist (motorcycle_models + vehicle_listings)
- 50 image paths populated
- 50 physical files exist & are valid readable images
- 50 unique paths & 50 unique SHA-256 image contents
- 50 live HTTP 200 responses
"""

from __future__ import annotations

import hashlib
import json
import sqlite3
import urllib.request
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DB_PATH = ROOT / "data" / "autosphere.db"
MANIFEST_PATH = ROOT / "motorcycle_image_manifest.json"
BASE_URL = "http://127.0.0.1:8001"


def main() -> None:
    conn = sqlite3.connect(str(DB_PATH))
    conn.row_factory = sqlite3.Row

    rows = conn.execute(
        """SELECT id, brand_name, model_name, manufacturing_year, main_image, image_status
           FROM motorcycle_models
           ORDER BY brand_name ASC, model_name ASC"""
    ).fetchall()

    manifest = []
    seen_paths: set[str] = set()
    seen_hashes: dict[str, str] = {}
    missing_files = []
    invalid_files = []
    http_errors = []
    dup_paths = []
    dup_hashes = []

    for r in rows:
        img_path = r["main_image"] or ""
        status = "verified" if (img_path and r["image_status"] == "verified") else "missing"
        entry = {
            "id": r["id"],
            "brand": r["brand_name"],
            "model": r["model_name"],
            "year": r["manufacturing_year"],
            "image_path": img_path,
            "image_status": status,
        }
        manifest.append(entry)

        if not img_path:
            missing_files.append(f"{r['brand_name']} {r['model_name']}")
            continue

        if img_path in seen_paths:
            dup_paths.append(f"{r['brand_name']} {r['model_name']} -> {img_path}")
        seen_paths.add(img_path)

        disk_path = ROOT / img_path.lstrip("/")
        if not disk_path.is_file():
            missing_files.append(f"{r['brand_name']} {r['model_name']} ({disk_path})")
            continue

        try:
            with Image.open(disk_path) as im:
                im.verify()
        except Exception as exc:
            invalid_files.append(f"{r['brand_name']} {r['model_name']}: {exc}")
            continue

        digest = hashlib.sha256(disk_path.read_bytes()).hexdigest()
        if digest in seen_hashes:
            dup_hashes.append(f"{r['brand_name']} {r['model_name']} == {seen_hashes[digest]}")
        else:
            seen_hashes[digest] = f"{r['brand_name']} {r['model_name']}"

        try:
            with urllib.request.urlopen(f"{BASE_URL}{img_path}", timeout=10) as resp:
                resp.read()
                if resp.status != 200:
                    http_errors.append(f"{img_path} -> HTTP {resp.status}")
        except Exception as exc:
            http_errors.append(f"{img_path} -> {exc}")

    # Write manifest
    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    # Also cross-check marketplace listings count
    listing_cnt = conn.execute("SELECT COUNT(*) FROM vehicle_listings vl JOIN vehicles v ON v.id=vl.vehicle_id WHERE v.category='bike'").fetchone()[0]
    listing_imgs = conn.execute("SELECT COUNT(DISTINCT lm.file_id) FROM listing_media lm JOIN vehicle_listings vl ON vl.id=lm.listing_id JOIN vehicles v ON v.id=vl.vehicle_id WHERE v.category='bike' AND lm.is_primary=1").fetchone()[0]
    conn.close()

    print("=== AutoSphere 50-Model Motorcycle Image Audit ===")
    print(f"Manifest written            : {MANIFEST_PATH} ({len(manifest)} entries)")
    print(f"Total brands                : {len({m['brand'] for m in manifest})}")
    print(f"Total motorcycle models     : {len(manifest)}")
    print(f"Marketplace bike listings   : {listing_cnt} (unique primary images: {listing_imgs})")
    print(f"Unique image paths          : {len(seen_paths)}")
    print(f"Unique image SHA-256 hashes : {len(seen_hashes)}")
    print(f"Missing files               : {len(missing_files)}")
    print(f"Invalid image files         : {len(invalid_files)}")
    print(f"HTTP errors (live server)   : {len(http_errors)}")
    print(f"Duplicate paths             : {len(dup_paths)}")
    print(f"Duplicate image contents    : {len(dup_hashes)}")
    for lbl, lst in [("MISSING", missing_files), ("INVALID", invalid_files), ("HTTP", http_errors), ("DUP_PATH", dup_paths), ("DUP_HASH", dup_hashes)]:
        for item in lst:
            print(f"  [{lbl}] {item}")


if __name__ == "__main__":
    main()
