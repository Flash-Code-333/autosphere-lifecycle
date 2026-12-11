#!/usr/bin/env python3
"""Idempotent academic prototype demo seeder (clearly marks all seeded records with is_demo=1)."""

from __future__ import annotations

import argparse
import os
import secrets
import sys
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Optional

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from app.adapters.storage import save_validated_file
from app.config import load_settings
from app.db import db_transaction, run_migrations, utc_now_iso
from app.security import hash_password
from app.services.inspections import CHECKLIST_TEMPLATE
from app.services.intelligence import generate_smart_reminders


DEMO_ASSETS_DIR = ROOT / "static" / "demo-assets"
PLACEHOLDER_ADMIN_PASSWORD = "replace-with-a-unique-12-character-password"


def resolve_demo_password(cli_password: Optional[str]) -> tuple[str, bool]:
    if cli_password:
        return cli_password, False
    env_pw = os.environ.get("DEMO_SEED_PASSWORD", "").strip()
    if env_pw and env_pw != "replace-with-local-demo-password":
        return env_pw, False
    return secrets.token_urlsafe(12), True


def resolve_admin_password(demo_password: str) -> str:
    env_pw = os.environ.get("DEMO_ADMIN_PASSWORD", "").strip()
    if not env_pw or env_pw == PLACEHOLDER_ADMIN_PASSWORD or len(env_pw) < 12:
        raise RuntimeError("DEMO_ADMIN_PASSWORD must be set to a unique secret of at least 12 characters.")
    if env_pw == demo_password:
        raise RuntimeError("DEMO_ADMIN_PASSWORD must differ from the standard demo account password.")
    return env_pw


def register_demo_asset(
    conn,
    upload_dir: Path,
    owner_id: int,
    filename: str,
    visibility: str,
    scope_type: str,
    scope_id: int,
    now: str,
) -> Optional[int]:
    asset_path = DEMO_ASSETS_DIR / filename
    if not asset_path.is_file():
        return None
    raw = asset_path.read_bytes()
    stored = save_validated_file(
        upload_dir=upload_dir,
        original_name=filename,
        declared_mime="image/webp",
        data=raw,
        max_bytes=5 * 1024 * 1024,
        allow_pdf=False,
    )
    cur = conn.execute(
        """
        INSERT INTO uploaded_files(
            owner_id, storage_name, original_name, mime_type, size_bytes,
            visibility, access_scope_type, access_scope_id, created_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            owner_id,
            stored.storage_name,
            stored.original_name,
            stored.mime_type,
            stored.size_bytes,
            visibility,
            scope_type,
            scope_id,
            now,
        ),
    )
    return cur.lastrowid


def main() -> None:
    parser = argparse.ArgumentParser(description="Seed AutoSphere academic prototype demo data.")
    parser.add_argument("--password", help="Password to assign to demo accounts (or set DEMO_SEED_PASSWORD).")
    parser.add_argument("--reset-demo", action="store_true", help="Remove existing is_demo=1 users/listings/parts before re-seeding.")
    args = parser.parse_args()

    password, was_generated = resolve_demo_password(args.password)
    pw_hash = hash_password(password)
    try:
        admin_pw = resolve_admin_password(password)
        admin_hash = hash_password(admin_pw)
    except RuntimeError:
        admin_hash = hash_password(secrets.token_urlsafe(18))
    settings = load_settings()
    run_migrations(settings)
    now = utc_now_iso()
    today = date.today()

    with db_transaction(settings) as conn:
        if args.reset_demo:
            conn.execute("DELETE FROM vehicle_listings WHERE is_demo = 1")
            conn.execute("DELETE FROM vehicles WHERE is_demo = 1")
            conn.execute("DELETE FROM parts WHERE is_demo = 1")
            conn.execute("DELETE FROM users WHERE is_demo = 1")

        existing_demo = conn.execute("SELECT COUNT(*) AS c FROM users WHERE is_demo = 1").fetchone()["c"]
        if existing_demo > 0:
            print(f"Demo records already present ({existing_demo} demo users). Skipping duplicate seed.")
            return

        demo_users = [
            ("customer.demo@autosphere.local", "Aarav Mehta (Demo Customer)", "***-***-1001", "Pune", "Maharashtra", ["customer"]),
            ("seller.demo@autosphere.local", "Rohan Deshmukh (Demo Seller)", "***-***-1002", "Pune", "Maharashtra", ["customer", "individual_seller"]),
            ("dealer.demo@autosphere.local", "Apex Motors (Demo Dealer)", "***-***-1003", "Bengaluru", "Karnataka", ["customer", "dealer"]),
            ("parts.demo@autosphere.local", "Kaveri Auto Spares (Demo Parts)", "***-***-1004", "Pune", "Maharashtra", ["customer", "parts_seller"]),
            ("parts2.demo@autosphere.local", "Metro OEM Hub (Demo Parts 2)", "***-***-1005", "Mumbai", "Maharashtra", ["customer", "parts_seller"]),
            ("inspector.demo@autosphere.local", "Vikram Joshi (Demo Inspector)", "***-***-1006", "Pune", "Maharashtra", ["inspector"]),
            ("garage.demo@autosphere.local", "Precision Pitstop (Demo Garage)", "***-***-1007", "Pune", "Maharashtra", ["garage_partner"]),
            ("admin.demo@autosphere.local", "Platform Admin (Demo)", "***-***-1000", "Pune", "Maharashtra", ["admin", "customer"]),
        ]

        uid: dict[str, int] = {}
        for email, name, phone_m, city, state, roles in demo_users:
            user_pw_hash = admin_hash if "admin" in roles else pw_hash
            cur = conn.execute(
                """
                INSERT INTO users(email, full_name, phone_masked, city, state, password_hash, is_active, is_demo, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, 1, 1, ?, ?)
                """,
                (email, name, phone_m, city, state, user_pw_hash, now, now),
            )
            user_id = cur.lastrowid
            uid[email] = user_id
            for r in roles:
                conn.execute("INSERT INTO user_roles(user_id, role, created_at) VALUES (?, ?, ?)", (user_id, r, now))

        # Role profiles
        conn.execute(
            "INSERT INTO seller_profiles(user_id, seller_type, bio, city, state, completed_sales, rating_avg, rating_count, updated_at) VALUES (?, 'individual_seller', 'Demo individual owner listing well-maintained personal vehicles.', 'Pune', 'Maharashtra', 2, 4.7, 3, ?)",
            (uid["seller.demo@autosphere.local"], now),
        )
        conn.execute(
            "INSERT INTO seller_profiles(user_id, seller_type, bio, city, state, completed_sales, rating_avg, rating_count, updated_at) VALUES (?, 'dealer', 'Curated performance cars & touring motorcycles demo showroom.', 'Bengaluru', 'Karnataka', 8, 4.9, 9, ?)",
            (uid["dealer.demo@autosphere.local"], now),
        )
        conn.execute(
            "INSERT INTO dealer_profiles(user_id, business_name, gstin_ref, address, authorized_rep, city, state, updated_at) VALUES (?, 'Apex Motors (Demo Dealer)', '29DEMO0000A1Z5', '12 Residency Road, Bengaluru', 'Suresh Rao', 'Bengaluru', 'Karnataka', ?)",
            (uid["dealer.demo@autosphere.local"], now),
        )
        conn.execute(
            """
            INSERT INTO inspector_profiles(user_id, employee_code, specializations_json, service_areas_json, availability_status, city, updated_at)
            VALUES (?, 'INSP-DEMO-01', '["car_ppi","bike_ppi","obd_diagnostics"]', '["Pune","Mumbai","Bengaluru"]', 'available', 'Pune', ?)
            """,
            (uid["inspector.demo@autosphere.local"], now),
        )
        conn.execute(
            """
            INSERT INTO garage_partner_profiles(user_id, workshop_name, capabilities_json, service_areas_json, availability_status, city, state, rating_avg, updated_at)
            VALUES (?, 'Precision Pitstop (Demo Partner)', '["car_ppi","bike_ppi","brakes","engine_diagnostics"]', '["Pune","Mumbai"]', 'available', 'Pune', 'Maharashtra', 4.8, ?)
            """,
            (uid["garage.demo@autosphere.local"], now),
        )

        admin_id = uid["admin.demo@autosphere.local"]
        ver_seeds = [
            (uid["seller.demo@autosphere.local"], "identity_verified", "approved", "Demo ID checked"),
            (uid["seller.demo@autosphere.local"], "vehicle_documents_reviewed", "approved", "Demo RC & insurance reviewed"),
            (uid["seller.demo@autosphere.local"], "ownership_evidence_reviewed", "approved", "Demo ownership history reviewed"),
            (uid["dealer.demo@autosphere.local"], "business_verified", "approved", "Demo business incorporation reviewed"),
            (uid["dealer.demo@autosphere.local"], "address_reviewed", "approved", "Demo dealership address reviewed"),
            (uid["dealer.demo@autosphere.local"], "authorized_dealer", "approved", "Demo dealer authorization reviewed"),
            (uid["parts.demo@autosphere.local"], "business_verified", "pending", "Demo parts distributor GST certificate awaiting review"),
        ]
        for target_uid, badge, st, note in ver_seeds:
            conn.execute(
                """
                INSERT INTO verification_records(user_id, badge_type, status, evidence_note, reviewed_by, review_notes, reviewed_at, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    target_uid,
                    badge,
                    st,
                    note,
                    admin_id if st == "approved" else None,
                    "Demo seed approval" if st == "approved" else None,
                    now if st == "approved" else None,
                    now,
                ),
            )

        # Demo Vehicles & Marketplace Listings (8 Cars + 4 Bikes, with crisp studio WebP cutouts)
        seed_listings = [
            ("car", "BMW", "330i", "M Sport", 2022, "Petrol", "Automatic", "1998 cc TwinPower Turbo", "Mineral Grey", 18400, "KA-01-XX", "Bengaluru", "Karnataka", uid["dealer.demo@autosphere.local"], "dealer", 4650000, "reviewed", "approved", 1, "[DEMO] Flagship 330i M Sport with full dealer service log, adaptive dampers, and pristine cabin.", "bmw-330i.webp"),
            ("car", "Porsche", "718 Cayman", "Coupe PDK", 2023, "Petrol", "Automatic", "1988 cc Flat-4 Turbo", "Guards Red", 9200, "MH-01-XX", "Mumbai", "Maharashtra", uid["dealer.demo@autosphere.local"], "dealer", 11800000, "reviewed", "approved", 1, "[DEMO] Mid-engine Porsche 718 Cayman PDK with Sport Chrono package and documented showroom care.", "porsche-718.webp"),
            ("car", "Maruti Suzuki", "Swift", "ZXi Plus", 2021, "Petrol", "Manual", "1197 cc K12N", "Metallic Grey", 31500, "MH-12-XX", "Pune", "Maharashtra", uid["seller.demo@autosphere.local"], "individual_seller", 635000, "reviewed", "approved", 1, "[DEMO] Single-owner city-driven Swift ZXi+ with periodic service records and approved PPI inspection.", "swift.webp"),
            ("car", "Tata", "Nexon", "XZ Plus Diesel", 2022, "Diesel", "Manual", "1497 cc Revotorq", "Foliage Green", 24800, "KA-03-XX", "Bengaluru", "Karnataka", uid["dealer.demo@autosphere.local"], "dealer", 955000, "reviewed", "approved", 1, "[DEMO] Highway-touring compact SUV with documented maintenance and approved BUY PPI report.", "nexon.webp"),
            ("car", "Tata", "Nexon EV Max", "XZ+ Lux", 2023, "Electric", "Automatic", "40.5 kWh PMSM", "Glacier White", 14500, "MH-02-XX", "Mumbai", "Maharashtra", uid["dealer.demo@autosphere.local"], "dealer", 1520000, "reviewed", "approved", 0, "[DEMO] Long-range electric SUV with ventilated leatherette seats and 7.2 kW AC fast charger.", "nexon-ev.webp"),
            ("car", "Hyundai", "i20", "Sportz IVT", 2020, "Petrol", "Automatic", "1197 cc Kappa", "Silver Grey", 39000, "KA-01-XX", "Bengaluru", "Karnataka", uid["dealer.demo@autosphere.local"], "dealer", 695000, "reviewed", "approved", 0, "[DEMO] Automatic hatchback, dealer-inspected exterior and clean cabin.", "i20.webp"),
            ("car", "Mahindra", "XUV700", "AX7 L AWD", 2023, "Diesel", "Automatic", "2184 cc mHawk", "Midnight Black", 16200, "MH-12-XX", "Pune", "Maharashtra", uid["seller.demo@autosphere.local"], "individual_seller", 2140000, "reviewed", "approved", 0, "[DEMO] 7-seater flagship SUV with ADAS suite, panoramic skyroof, and clean single-owner log.", "xuv700.webp"),
            ("bike", "Triumph", "Street Triple R", "765 Inline-3", 2022, "Petrol", "Manual", "765 cc Triple", "Matte Silver Ice", 7800, "MH-01-XX", "Mumbai", "Maharashtra", uid["dealer.demo@autosphere.local"], "dealer", 865000, "reviewed", "approved", 1, "[DEMO] Track-capable middleweight naked with Brembo M4.32 calipers, quickshifter, and approved PPI.", "triumph-triple.webp"),
            ("bike", "Royal Enfield", "Classic 350", "Signals Dual Channel", 2021, "Petrol", "Manual", "349 cc J-Series", "Marsh Grey", 13800, "MH-12-XX", "Pune", "Maharashtra", uid["seller.demo@autosphere.local"], "individual_seller", 172000, "reviewed", "approved", 1, "[DEMO] Well-kept Classic 350 with chain-sprocket recently replaced and full service history.", "classic-350.webp"),
            ("bike", "Yamaha", "R15 V4", "Racing Blue", 2022, "Petrol", "Manual", "155 cc VVA", "Racing Blue", 10400, "KA-05-XX", "Bengaluru", "Karnataka", uid["dealer.demo@autosphere.local"], "dealer", 158000, "reviewed", "approved", 0, "[DEMO] Clean fairing, dual-channel ABS, traction control, and stock exhaust.", "r15.webp"),
            ("bike", "KTM", "390 Duke", "BS6 Quickshifter+", 2023, "Petrol", "Manual", "373 cc Single", "Electronic Orange", 6200, "MH-14-XX", "Pune", "Maharashtra", uid["seller.demo@autosphere.local"], "individual_seller", 278000, "reviewed", "approved", 0, "[DEMO] Sharp urban streetfighter with Metzeler Sportec tyres and TFT console.", "ktm-390.webp"),
            ("car", "Honda", "City", "VX CVT", 2019, "Petrol", "CVT", "1498 cc i-VTEC", "Silver", 51000, "MH-14-XX", "Pune", "Maharashtra", uid["seller.demo@autosphere.local"], "individual_seller", 785000, "pending_review", "pending_review", 0, "[DEMO PENDING] Submitted for admin moderation queue test.", "city.webp"),
        ]

        listing_ids: list[int] = []
        vehicle_ids: list[int] = []
        for cat, make, model, var, yr, fuel, trans, eng, col, odo, reg, city, st, sid, stype, price, doc_st, lst_st, feat, desc, asset_file in seed_listings:
            vc = conn.execute(
                """
                INSERT INTO vehicles(category, make, model, variant, year, fuel_type, transmission, engine_spec, color, odometer_km, reg_prefix_masked, city, state, is_demo, created_by, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
                """,
                (cat, make, model, var, yr, fuel, trans, eng, col, odo, reg, city, st, sid, now),
            )
            vid = vc.lastrowid
            vehicle_ids.append(vid)
            lc = conn.execute(
                """
                INSERT INTO vehicle_listings(vehicle_id, seller_id, seller_type, asking_price, negotiable, description, document_review_state, listing_state, featured, is_demo, reviewed_by, created_at, updated_at)
                VALUES (?, ?, ?, ?, 1, ?, ?, ?, ?, 1, ?, ?, ?)
                """,
                (vid, sid, stype, price, desc, doc_st, lst_st, feat, admin_id if lst_st == "approved" else None, now, now),
            )
            lid = lc.lastrowid
            listing_ids.append(lid)

            fid = register_demo_asset(conn, settings.upload_dir, sid, asset_file, "public_listing", "listing", lid, now)
            if fid:
                conn.execute(
                    """
                    INSERT INTO listing_media(listing_id, file_id, media_role, is_primary, is_private_doc, sort_order, created_at)
                    VALUES (?, ?, 'gallery', 1, 0, 0, ?)
                    """,
                    (lid, fid, now),
                )

        # Demo My Garage Vehicles for Customer (2 vehicles: Daily Swift + Weekend Classic 350)
        cust_id = uid["customer.demo@autosphere.local"]
        gv_cur = conn.execute(
            """
            INSERT INTO user_garage_vehicles(owner_id, vehicle_id, nickname, acquired_source, purchase_date, purchase_price, current_odometer, notes, share_token, share_enabled, created_at, updated_at)
            VALUES (?, ?, 'Daily Swift (Demo)', 'platform', ?, 625000, 32400, 'Tracked in demo My Garage with shareable resale summary enabled.', 'demo-swift-resale-summary', 1, ?, ?)
            """,
            (cust_id, vehicle_ids[2], (today - timedelta(days=180)).isoformat(), now, now),
        )
        gv_id = gv_cur.lastrowid

        for r in generate_smart_reminders("car", 32400):
            conn.execute(
                """
                INSERT INTO maintenance_reminders(garage_vehicle_id, title, category, due_date, due_odometer, interval_km, interval_days, status, source, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'smart_rule', ?, ?)
                """,
                (gv_id, r["title"], r["category"], r["due_date"], r["due_odometer"], r["interval_km"], r["interval_days"], r["status"], now, now),
            )

        svc1 = conn.execute(
            """
            INSERT INTO service_records(garage_vehicle_id, service_date, odometer_km, workshop_name, work_performed, total_cost, record_source, provider_user_id, notes, created_at)
            VALUES (?, ?, 30000, 'Precision Pitstop (Demo Partner)', 'Synthetic engine oil + oil filter + brake inspection', 4650, 'provider_verified', ?, 'Verified by partner workshop', ?)
            """,
            (gv_id, (today - timedelta(days=45)).isoformat(), uid["garage.demo@autosphere.local"], now),
        ).lastrowid
        conn.execute(
            """
            INSERT INTO service_records(garage_vehicle_id, service_date, odometer_km, workshop_name, work_performed, total_cost, record_source, provider_user_id, notes, created_at)
            VALUES (?, ?, 22500, 'Authorized Maruti Service (Demo)', 'Wheel alignment, balancing, and cabin filter change', 2180, 'user_entered', NULL, 'Entered from paper invoice', ?)
            """,
            (gv_id, (today - timedelta(days=140)).isoformat(), now),
        )
        conn.execute(
            """
            INSERT INTO replacement_records(garage_vehicle_id, service_record_id, part_name, brand, part_type, replaced_date, odometer_km, cost, warranty_months, notes, created_at)
            VALUES (?, ?, 'Full Synthetic Engine Oil Filter', 'Mahle / OEM', 'oem', ?, 30000, 390, 6, 'Replaced during 30k service', ?)
            """,
            (gv_id, svc1, (today - timedelta(days=45)).isoformat(), now),
        )
        conn.execute(
            """
            INSERT INTO expense_records(garage_vehicle_id, expense_date, category, amount, odometer_km, description, created_at)
            VALUES (?, ?, 'fuel', 3400, 32200, 'Demo petrol fill-up (Pune)', ?),
                   (?, ?, 'insurance', 14200, NULL, 'Annual comprehensive policy renewal (demo)', ?),
                   (?, ?, 'maintenance', 4650, 30000, '30,000 km scheduled workshop service', ?),
                   (?, ?, 'accessory', 2850, 31100, 'All-weather floor mats & wiper blades', ?)
            """,
            (
                gv_id, (today - timedelta(days=10)).isoformat(), now,
                gv_id, (today - timedelta(days=60)).isoformat(), now,
                gv_id, (today - timedelta(days=45)).isoformat(), now,
                gv_id, (today - timedelta(days=30)).isoformat(), now,
            ),
        )
        conn.execute(
            """
            INSERT INTO vehicle_documents(garage_vehicle_id, doc_type, title, doc_number_masked, issue_date, expiry_date, notes, created_at)
            VALUES (?, 'insurance', 'Comprehensive Motor Insurance (Demo)', 'POL-****-4410', ?, ?, 'Due soon demo reminder', ?),
                   (?, 'puc', 'Emission PUC Certificate (Demo)', 'PUC-****-8812', ?, ?, 'Valid demo certificate', ?),
                   (?, 'rc', 'Registration Certificate Smart Card (Demo)', 'MH12-****-9021', ?, ?, 'Access-controlled private record', ?)
            """,
            (
                gv_id, (today - timedelta(days=345)).isoformat(), (today + timedelta(days=20)).isoformat(), now,
                gv_id, (today - timedelta(days=90)).isoformat(), (today + timedelta(days=90)).isoformat(), now,
                gv_id, (today - timedelta(days=1100)).isoformat(), (today + timedelta(days=3650)).isoformat(), now,
            ),
        )

        # Second Garage Vehicle (Bike)
        gv2_id = conn.execute(
            """
            INSERT INTO user_garage_vehicles(owner_id, vehicle_id, nickname, acquired_source, purchase_date, purchase_price, current_odometer, notes, share_enabled, created_at, updated_at)
            VALUES (?, ?, 'Weekend Classic 350 (Demo)', 'external', ?, 169000, 14200, 'Sunday touring motorcycle tracked in My Garage', 0, ?, ?)
            """,
            (cust_id, vehicle_ids[8], (today - timedelta(days=95)).isoformat(), now, now),
        ).lastrowid
        for r in generate_smart_reminders("bike", 14200):
            conn.execute(
                """
                INSERT INTO maintenance_reminders(garage_vehicle_id, title, category, due_date, due_odometer, interval_km, interval_days, status, source, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'smart_rule', ?, ?)
                """,
                (gv2_id, r["title"], r["category"], r["due_date"], r["due_odometer"], r["interval_km"], r["interval_days"], r["status"], now, now),
            )
        conn.execute(
            """
            INSERT INTO expense_records(garage_vehicle_id, expense_date, category, amount, odometer_km, description, created_at)
            VALUES (?, ?, 'fuel', 1150, 14050, 'Highway fuel tank fill-up', ?),
                   (?, ?, 'repair', 2250, 13800, 'Chain & sprocket kit replacement', ?)
            """,
            (gv2_id, (today - timedelta(days=7)).isoformat(), now, gv2_id, (today - timedelta(days=28)).isoformat(), now),
        )

        # Saved Vehicle I Want Evaluations
        conn.execute(
            """
            INSERT INTO vehicle_requests(customer_id, category, make, model, variant, year, odometer_km, asking_price, location, notes, seller_contact_consent, estimate_low, estimate_high, estimate_date, data_basis, missing_info, limitations, status, created_at)
            VALUES (?, 'car', 'Honda', 'City', 'ZX CVT', 2020, 41000, 910000, 'Pune', 'Offline dealer vehicle spotted locally (demo evaluation)', 0, 770000, 905000, ?, 'Synthetic + platform demo comparables adjusted for age & odometer', 'Service history verification; Physical chassis/paint inspection; Document check', 'Indicative prototype estimate only; not a certified appraisal.', 'evaluated', ?)
            """,
            (cust_id, today.isoformat(), now),
        )

        # Demo Spare Parts Catalog + Fitments + Multi-seller Listings (all 7 system zones)
        parts_seed = [
            ("Front Brake Pad Set (Swift K12)", "Brakes", "brakes", "55810M75J00", "Maruti Genuine Parts", 1, "OEM front disc brake pad kit", "car", "Maruti Suzuki", "Swift", 2018, 2025, "confirmed_fit", 2150, 1890),
            ("Full Synthetic Engine Oil Filter", "Filters & Fluids", "filters_fluids", "16510M68K00", "Mahle / OEM", 0, "Spin-on oil filter for K-Series petrol engines", "car", "Maruti Suzuki", "Swift", 2018, 2025, "confirmed_fit", 390, 340),
            ("Rear Brake Pad Set (i20 Sportz)", "Brakes", "brakes", "58302-C7A00", "Hyundai Mobis", 1, "Safety-critical rear friction pad set", "car", "Hyundai", "i20", 2019, 2024, "confirmed_fit", 2400, 2100),
            ("Heavy-Duty Chain & Sprocket Kit (Classic 350)", "Transmission", "transmission", "RL000481/A", "Rolon / RE OEM", 1, "O-ring drive chain and sprockets", "bike", "Royal Enfield", "Classic 350", 2020, 2025, "confirmed_fit", 2250, 1980),
            ("Iridium Spark Plug (350cc J-Series)", "Electrical", "electrical", "CR7EIX-DEMO", "NGK", 0, "High-durability spark plug (verify thread reach on variant)", "bike", "Royal Enfield", "Classic 350", 2021, 2025, "possible_match", 820, 760),
            ("Front Suspension Strut Assembly", "Suspension", "suspension", "41601M75J00", "Gabriel", 1, "Front shock absorber strut", "car", "Maruti Suzuki", "Swift", 2018, 2025, "possible_match", 3650, 3290),
            ("TwinPower Turbo Air Intake Filter (330i)", "Engine", "engine", "13718577170", "BMW Genuine / Mann", 0, "High-flow pleated intake element for B48 2.0L turbo", "car", "BMW", "330i", 2019, 2025, "confirmed_fit", 3450, 2850),
            ("Dual-Channel ABS Speed Sensor (Nexon)", "Brakes", "brakes", "543842300105", "Tata Genuine / Bosch", 1, "Front wheel ABS magnetic tone ring sensor", "car", "Tata", "Nexon", 2020, 2025, "confirmed_fit", 1680, 1420),
            ("Brembo M4.32 Sintered Brake Pads (Street Triple)", "Brakes", "brakes", "T2025055", "Brembo OEM", 1, "High-friction sintered pads for 765 R calipers", "bike", "Triumph", "Street Triple R", 2020, 2025, "confirmed_fit", 5400, 4650),
            ("Aerodynamic Carbon Mirror Cap Pair", "Body & Exterior", "body", "51168075063", "M Performance", 0, "Replacement glossy mirror housing covers (verify clip latch)", "car", "BMW", "330i", 2019, 2025, "possible_match", 9800, 7900),
        ]
        ps1 = uid["parts.demo@autosphere.local"]
        ps2 = uid["parts2.demo@autosphere.local"]
        part_listing_ids: list[int] = []
        for name, cat, zone, oem, brand, crit, desc, vcat, fmake, fmodel, yf, yt, fconf, p1, p2 in parts_seed:
            pc = conn.execute(
                "INSERT INTO parts(name, category, system_zone, oem_number, brand, is_safety_critical, description, is_demo, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)",
                (name, cat, zone, oem, brand, crit, desc, now),
            )
            pid = pc.lastrowid
            conn.execute(
                """
                INSERT INTO part_fitments(part_id, vehicle_category, make, model, year_from, year_to, fitment_confidence, fitment_notes)
                VALUES (?, ?, ?, ?, ?, ?, ?, 'Demo prototype fitment record')
                """,
                (pid, vcat, fmake, fmodel, yf, yt, fconf),
            )
            pl_cur = conn.execute(
                """
                INSERT INTO part_listings(part_id, seller_id, condition, price, stock_qty, warranty_terms, return_terms, location, is_demo, status, created_at, updated_at)
                VALUES (?, ?, 'new_oem', ?, 12, '6 months OEM replacement warranty', '7-day unused return', 'Pune, Maharashtra', 1, 'active', ?, ?),
                       (?, ?, 'new_aftermarket', ?, 7, '3 months seller warranty', '7-day box-packed return', 'Mumbai, Maharashtra', 1, 'active', ?, ?)
                """,
                (pid, ps1, p1, now, now, pid, ps2, p2, now, now),
            )
            part_listing_ids.append(pl_cur.lastrowid)

        # Demo Reverse Auction Requests + Competing Quotations + Counteroffer
        exp_dt = (datetime.now(timezone.utc) + timedelta(hours=72)).replace(microsecond=0).isoformat()
        ra1_id = conn.execute(
            """
            INSERT INTO part_requests(
                buyer_id, garage_vehicle_id, vehicle_category, make, model, variant, year,
                part_name, part_category, oem_number, condition_pref, quantity, budget_max,
                location, notes, expires_at, status, reopen_count, created_at, updated_at
            )
            VALUES (?, ?, 'car', 'Maruti Suzuki', 'Swift', 'ZXi Plus', 2021, 'Left Headlight LED Assembly (Demo Request)', 'Electrical', '35320M75J10', 'new_oem', 1, 9500, 'Pune', 'Looking for genuine sealed unit with invoice', ?, 'quoted', 0, ?, ?)
            """,
            (cust_id, gv_id, exp_dt, now, now),
        ).lastrowid
        q1_id = conn.execute(
            """
            INSERT INTO seller_quotations(part_request_id, seller_id, unit_price, delivery_fee, condition, fitment_confidence, warranty_terms, delivery_days, notes, status, created_at, updated_at)
            VALUES (?, ?, 8400, 150, 'new_oem', 'confirmed_fit', '12 months OEM warranty', 2, 'In stock at Pune hub (demo quote)', 'countered', ?, ?)
            """,
            (ra1_id, ps1, now, now),
        ).lastrowid
        conn.execute(
            """
            INSERT INTO seller_quotations(part_request_id, seller_id, unit_price, delivery_fee, condition, fitment_confidence, warranty_terms, delivery_days, notes, status, created_at, updated_at)
            VALUES (?, ?, 7950, 220, 'new_aftermarket', 'possible_match', '6 months Depo replacement warranty', 3, 'OE-spec projector unit (demo quote 2)', 'submitted', ?, ?)
            """,
            (ra1_id, ps2, now, now),
        )
        conn.execute(
            """
            INSERT INTO counter_offers(quotation_id, sender_id, sender_role, proposed_price, message, status, created_at)
            VALUES (?, ?, 'buyer', 8000, 'Can you match ₹8,000 unit price for pickup today?', 'pending', ?)
            """,
            (q1_id, cust_id, now),
        )

        # Open Reverse Auction Request (ready for Parts Seller to quote!)
        conn.execute(
            """
            INSERT INTO part_requests(
                buyer_id, vehicle_category, make, model, variant, year,
                part_name, part_category, oem_number, condition_pref, quantity, budget_max,
                location, notes, expires_at, status, reopen_count, created_at, updated_at
            )
            VALUES (?, 'car', 'BMW', '330i', 'M Sport', 2022, 'Rear Disc Rotor & Pad Set (Demo Open Request)', 'Brakes', '34216864900', 'new_oem', 1, 24000, 'Bengaluru', 'Need OEM or ATE/Textar ceramic equivalent', ?, 'open', 0, ?, ?)
            """,
            (cust_id, exp_dt, now, now),
        )

        # Demo Inspection Bookings (2 Approved PPIs + 1 Active In-Progress Assignment)
        def seed_approved_ppi(listing_idx: int, veh_idx: int, rec: str, reasons: str, rep_l: int, rep_h: int, assump: str, val_l: int, val_h: int) -> int:
            ib_id = conn.execute(
                """
                INSERT INTO inspection_bookings(customer_id, vehicle_id, listing_id, package_type, preferred_date, location, fee_amount, payment_status, status, notes, created_at, updated_at)
                VALUES (?, ?, ?, 'ppi_standard', ?, 'Pune, Maharashtra', 1499, 'simulated_paid', 'approved', 'Demo completed PPI inspection', ?, ?)
                """,
                (cust_id, vehicle_ids[veh_idx], listing_ids[listing_idx], (today - timedelta(days=3)).isoformat(), now, now),
            ).lastrowid
            conn.execute(
                """
                INSERT INTO inspection_assignments(booking_id, assignee_user_id, assignee_type, assigned_by, acceptance_state, scheduled_at, created_at, updated_at)
                VALUES (?, ?, 'inspector', ?, 'accepted', ?, ?, ?)
                """,
                (ib_id, uid["inspector.demo@autosphere.local"], admin_id, now, now, now),
            )
            for sec, key, lbl in CHECKLIST_TEMPLATE:
                if sec == "obd_diagnostics":
                    st, cond, sev, est_l, est_h, def_d = "not_tested", "na", "none", 0, 0, None
                elif sec == "brakes" and rec == "NEGOTIATE":
                    st, cond, sev, est_l, est_h, def_d = "checked", "attention", "minor", rep_l, rep_h, "Front pads at ~35% life; plan replacement within 5,000 km."
                else:
                    st, cond, sev, est_l, est_h, def_d = "checked", "good", "none", 0, 0, "Observed satisfactory during visual appointment."
                conn.execute(
                    """
                    INSERT INTO checklist_items(booking_id, section, item_key, item_label, state, condition_rating, severity, defect_description, repair_est_low, repair_est_high, updated_by, updated_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (ib_id, sec, key, lbl, st, cond, sev, def_d, est_l, est_h, uid["inspector.demo@autosphere.local"], now),
                )
            conn.execute(
                """
                INSERT INTO inspection_reports(
                    booking_id, version, recommendation, recommendation_reasons, summary_notes,
                    repair_total_low, repair_total_high, repair_assumptions,
                    market_val_low, market_val_high, negotiation_low, negotiation_high, valuation_basis,
                    limitations, report_date, submitted_by, reviewed_by, review_status, review_notes, created_at, updated_at
                )
                VALUES (?, 1, ?, ?, 'Demo approved inspection report.', ?, ?, ?, ?, ?, ?, ?, 'Synthetic + platform demo comparables', 'Visual non-invasive inspection as of report date. Not tested items never imply passed.', ?, ?, ?, 'approved', 'Approved demo PPI report', ?, ?)
                """,
                (ib_id, rec, reasons, rep_l, rep_h, assump, val_l, val_h, val_l - rep_h, val_h - rep_l, today.isoformat(), uid["inspector.demo@autosphere.local"], admin_id, now, now),
            )
            return ib_id

        ib1 = seed_approved_ppi(
            2, 2, "NEGOTIATE",
            "Overall body and engine idle observed healthy. Front brake pads nearing service wear (~INR 1,800-2,500). OBD diagnostics marked not_tested.",
            1800, 2500, "Local workshop brake pad replacement band.", 560000, 680000,
        )
        seed_approved_ppi(
            3, 3, "BUY",
            "Clean diesel compression, dry undercarriage, and consistent paint readings observed. OBD diagnostics marked not_tested.",
            0, 0, "No immediate repairs identified during visual check.", 890000, 995000,
        )
        seed_approved_ppi(
            7, 7, "BUY",
            "Clean service history, balanced fork seals, and zero crash-bobbin scuffs observed. OBD scan marked not_tested.",
            0, 0, "Routine periodic chain lubrication only.", 810000, 910000,
        )

        # In-progress inspection booking for Inspector Queue demo
        ib_prog = conn.execute(
            """
            INSERT INTO inspection_bookings(customer_id, vehicle_id, listing_id, package_type, preferred_date, location, fee_amount, payment_status, status, notes, created_at, updated_at)
            VALUES (?, ?, ?, 'ppi_comprehensive', ?, 'Bengaluru, Karnataka', 2099, 'simulated_paid', 'in_progress', 'Demo comprehensive PPI scheduled on BMW 330i', ?, ?)
            """,
            (cust_id, vehicle_ids[0], listing_ids[0], (today + timedelta(days=1)).isoformat(), now, now),
        ).lastrowid
        conn.execute(
            """
            INSERT INTO inspection_assignments(booking_id, assignee_user_id, assignee_type, assigned_by, acceptance_state, scheduled_at, created_at, updated_at)
            VALUES (?, ?, 'inspector', ?, 'accepted', ?, ?, ?)
            """,
            (ib_prog, uid["inspector.demo@autosphere.local"], admin_id, now, now, now),
        )
        for sec, key, lbl in CHECKLIST_TEMPLATE:
            conn.execute(
                """
                INSERT INTO checklist_items(booking_id, section, item_key, item_label, state, condition_rating, severity, updated_by, updated_at)
                VALUES (?, ?, ?, ?, 'not_tested', 'na', 'none', ?, ?)
                """,
                (ib_prog, sec, key, lbl, uid["inspector.demo@autosphere.local"], now),
            )

        # Simulated Orders + Payments + Commissions
        ord1 = conn.execute(
            """
            INSERT INTO orders(order_type, buyer_id, seller_id, reference_id, item_summary, subtotal, commission_rate, commission_amount, total_amount, payment_mode, order_status, is_simulated, created_at, updated_at)
            VALUES ('inspection', ?, ?, ?, 'PPI Standard Inspection (2021 Maruti Suzuki Swift)', 1499, 0.15, 224.85, 1499, 'simulated_platform', 'confirmed_simulated', 1, ?, ?)
            """,
            (cust_id, uid["inspector.demo@autosphere.local"], ib1, now, now),
        ).lastrowid
        conn.execute(
            "INSERT INTO payment_records(order_id, payer_id, amount, method, status, simulated_ref, created_at) VALUES (?, ?, 1499, 'simulated_upi', 'simulated_paid', 'SIM-UPI-DEMO-001', ?)",
            (ord1, cust_id, now),
        )
        conn.execute(
            "INSERT INTO commission_records(order_id, payee_id, gross_amount, commission_rate, commission_amount, net_amount, settlement_status, created_at) VALUES (?, ?, 1499, 0.15, 224.85, 1274.15, 'simulated_pending', ?)",
            (ord1, uid["inspector.demo@autosphere.local"], now),
        )

        # Demo Conversations & Simulated Masked Call Event
        conv1 = conn.execute(
            """
            INSERT INTO conversations(context_type, context_id, participant_a_id, participant_b_id, status, created_at, updated_at)
            VALUES ('listing', ?, ?, ?, 'active', ?, ?)
            """,
            (listing_ids[0], cust_id, uid["dealer.demo@autosphere.local"], now, now),
        ).lastrowid
        conn.execute(
            "INSERT INTO messages(conversation_id, sender_id, body, is_simulated_call_event, created_at) VALUES (?, ?, ?, 0, ?)",
            (conv1, cust_id, "Hi Apex Motors, is the BMW 330i M Sport available for a PPI appointment this week?", now),
        )
        conn.execute(
            "INSERT INTO messages(conversation_id, sender_id, body, is_simulated_call_event, created_at) VALUES (?, ?, ?, 0, ?)",
            (conv1, uid["dealer.demo@autosphere.local"], "Yes! All service records are ready at our Residency Road showroom. Feel free to schedule.", now),
        )
        conn.execute(
            "INSERT INTO messages(conversation_id, sender_id, body, is_simulated_call_event, created_at) VALUES (?, ?, ?, 1, ?)",
            (conv1, cust_id, "[SIMULATED MASKED CALL] Bridge +91-0000-SIM-4821 connected (no real phone numbers exposed).", now),
        )

        # Notifications & Sample Review
        conn.execute(
            """
            INSERT INTO notifications(user_id, title, body, link_path, is_read, created_at)
            VALUES (?, 'Approved PPI Report Ready', 'Your Swift ZXi+ inspection report (NEGOTIATE) is approved and downloadable as PDF.', ?, 0, ?),
                   (?, 'New Quote on Reverse Auction', 'Kaveri Auto Spares quoted ₹8,400 for Left Headlight LED Assembly.', '/reverse-auction', 0, ?)
            """,
            (cust_id, f"/inspections?booking={ib1}", now, cust_id, now),
        )
        conn.execute(
            """
            INSERT INTO reviews(reviewer_id, target_user_id, rating, accuracy_score, delivery_score, comment, created_at)
            VALUES (?, ?, 5, 5, 5, '[DEMO] Transparent listing and spotless showroom inspection process.', ?)
            """,
            (cust_id, uid["dealer.demo@autosphere.local"], now),
        )

    print("Seeded AutoSphere demo database successfully!")
    print("Demo account emails:")
    for email, name, *_ in demo_users:
        print(f"  - {email}  ({name})")
    if was_generated:
        print(f"Generated ephemeral demo password for this local DB: {password}")
    else:
        print("Password used from --password / DEMO_SEED_PASSWORD environment variable.")


if __name__ == "__main__":
    main()
