#!/usr/bin/env python3
"""Idempotent academic prototype demo seeder (clearly marks all seeded records with is_demo=1)."""

from __future__ import annotations

import argparse
import json
import os
import secrets
import sys
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from app.config import PLACEHOLDER_SECRET, load_settings
from app.db import db_transaction, run_migrations, utc_now_iso
from app.security import hash_password
from app.services.inspections import CHECKLIST_TEMPLATE
from app.services.intelligence import generate_smart_reminders


def resolve_demo_password(cli_password: str | None) -> tuple[str, bool]:
    if cli_password:
        return cli_password, False
    env_pw = os.environ.get("DEMO_SEED_PASSWORD", "").strip()
    if env_pw and env_pw != "replace-with-local-demo-password":
        return env_pw, False
    return secrets.token_urlsafe(12), True


def main() -> None:
    parser = argparse.ArgumentParser(description="Seed AutoSphere academic prototype demo data.")
    parser.add_argument("--password", help="Password to assign to demo accounts (or set DEMO_SEED_PASSWORD).")
    args = parser.parse_args()

    password, was_generated = resolve_demo_password(args.password)
    pw_hash = hash_password(password)
    settings = load_settings()
    run_migrations(settings)
    now = utc_now_iso()
    today = date.today()

    with db_transaction(settings.database_path) as conn:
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
            cur = conn.execute(
                """
                INSERT INTO users(email, full_name, phone_masked, city, state, password_hash, is_active, is_demo, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, 1, 1, ?, ?)
                """,
                (email, name, phone_m, city, state, pw_hash, now, now),
            )
            user_id = cur.lastrowid
            uid[email] = user_id
            for r in roles:
                conn.execute("INSERT INTO user_roles(user_id, role, created_at) VALUES (?, ?, ?)", (user_id, r, now))

        # Role profiles
        conn.execute(
            "INSERT INTO seller_profiles(user_id, seller_type, bio, city, state, completed_sales, rating_avg, rating_count, updated_at) VALUES (?, 'individual_seller', 'Demo individual owner listing personal vehicle.', 'Pune', 'Maharashtra', 1, 4.6, 2, ?)",
            (uid["seller.demo@autosphere.local"], now),
        )
        conn.execute(
            "INSERT INTO seller_profiles(user_id, seller_type, bio, city, state, completed_sales, rating_avg, rating_count, updated_at) VALUES (?, 'dealer', 'Multi-brand pre-owned cars & bikes demo showroom.', 'Bengaluru', 'Karnataka', 4, 4.8, 5, ?)",
            (uid["dealer.demo@autosphere.local"], now),
        )
        conn.execute(
            "INSERT INTO dealer_profiles(user_id, business_name, gstin_ref, address, authorized_rep, city, state, updated_at) VALUES (?, 'Apex Motors (Demo Dealer)', '29DEMO0000A1Z5', '12 Residency Road, Bengaluru', 'Suresh Rao', 'Bengaluru', 'Karnataka', ?)",
            (uid["dealer.demo@autosphere.local"], now),
        )
        conn.execute(
            """
            INSERT INTO inspector_profiles(user_id, employee_code, specializations_json, service_areas_json, availability_status, city, updated_at)
            VALUES (?, 'INSP-DEMO-01', '["car_ppi","bike_ppi","obd_diagnostics"]', '["Pune","Mumbai"]', 'available', 'Pune', ?)
            """,
            (uid["inspector.demo@autosphere.local"], now),
        )
        conn.execute(
            """
            INSERT INTO garage_partner_profiles(user_id, workshop_name, capabilities_json, service_areas_json, availability_status, city, state, rating_avg, updated_at)
            VALUES (?, 'Precision Pitstop (Demo Partner)', '["car_ppi","bike_ppi","brakes","engine_diagnostics"]', '["Pune"]', 'available', 'Pune', 'Maharashtra', 4.7, ?)
            """,
            (uid["garage.demo@autosphere.local"], now),
        )

        # Distinct verification badges (never vague 100% verified)
        admin_id = uid["admin.demo@autosphere.local"]
        ver_seeds = [
            (uid["seller.demo@autosphere.local"], "identity_verified", "Demo ID checked"),
            (uid["seller.demo@autosphere.local"], "vehicle_documents_reviewed", "Demo RC & insurance reviewed"),
            (uid["dealer.demo@autosphere.local"], "business_verified", "Demo business incorporation reviewed"),
            (uid["dealer.demo@autosphere.local"], "address_reviewed", "Demo dealership address reviewed"),
            (uid["dealer.demo@autosphere.local"], "authorized_dealer", "Demo dealer authorization reviewed"),
        ]
        for target_uid, badge, note in ver_seeds:
            conn.execute(
                """
                INSERT INTO verification_records(user_id, badge_type, status, evidence_note, reviewed_by, review_notes, reviewed_at, created_at)
                VALUES (?, ?, 'approved', ?, ?, 'Demo seed approval', ?, ?)
                """,
                (target_uid, badge, note, admin_id, now, now),
            )

        # Demo Vehicles & Marketplace Listings
        seed_listings = [
            ("car", "Maruti Suzuki", "Swift", "ZXi Plus", 2021, "Petrol", "Manual", "1197 cc K12N", "Metallic Grey", 31500, "MH-12-XX", "Pune", "Maharashtra", uid["seller.demo@autosphere.local"], "individual_seller", 635000, "reviewed", "approved", 1, "[DEMO] Single-owner city-driven Swift ZXi+ with periodic service records."),
            ("car", "Hyundai", "i20", "Sportz IVT", 2020, "Petrol", "Automatic", "1197 cc Kappa", "Polar White", 39000, "KA-01-XX", "Bengaluru", "Karnataka", uid["dealer.demo@autosphere.local"], "dealer", 695000, "reviewed", "approved", 1, "[DEMO] Automatic hatchback, dealer-inspected exterior and clean cabin."),
            ("car", "Tata", "Nexon", "XZ Plus Diesel", 2022, "Diesel", "Manual", "1497 cc Revotorq", "Foliage Green", 24800, "KA-03-XX", "Bengaluru", "Karnataka", uid["dealer.demo@autosphere.local"], "dealer", 955000, "reviewed", "approved", 0, "[DEMO] Highway-touring compact SUV with documented maintenance."),
            ("bike", "Royal Enfield", "Classic 350", "Signals Dual Channel", 2021, "Petrol", "Manual", "349 cc J-Series", "Marsh Grey", 13800, "MH-12-XX", "Pune", "Maharashtra", uid["seller.demo@autosphere.local"], "individual_seller", 172000, "reviewed", "approved", 1, "[DEMO] Well-kept Classic 350 with chain-sprocket recently replaced."),
            ("bike", "Yamaha", "R15 V4", "Racing Blue", 2022, "Petrol", "Manual", "155 cc VVA", "Blue", 10400, "KA-05-XX", "Bengaluru", "Karnataka", uid["dealer.demo@autosphere.local"], "dealer", 158000, "reviewed", "approved", 0, "[DEMO] Clean fairing, dual-channel ABS, stock exhaust."),
            ("car", "Honda", "City", "VX CVT", 2019, "Petrol", "CVT", "1498 cc i-VTEC", "Silver", 51000, "MH-14-XX", "Pune", "Maharashtra", uid["seller.demo@autosphere.local"], "individual_seller", 785000, "pending_review", "pending_review", 0, "[DEMO PENDING] Submitted for admin moderation queue test."),
        ]

        listing_ids: list[int] = []
        vehicle_ids: list[int] = []
        for cat, make, model, var, yr, fuel, trans, eng, col, odo, reg, city, st, sid, stype, price, doc_st, lst_st, feat, desc in seed_listings:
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
            listing_ids.append(lc.lastrowid)

        # Demo My Garage Vehicle for Customer
        cust_id = uid["customer.demo@autosphere.local"]
        gv_cur = conn.execute(
            """
            INSERT INTO user_garage_vehicles(owner_id, vehicle_id, nickname, acquired_source, purchase_date, purchase_price, current_odometer, notes, share_enabled, created_at, updated_at)
            VALUES (?, ?, 'Daily Swift (Demo)', 'platform', ?, 625000, 32400, 'Tracked in demo My Garage', 0, ?, ?)
            """,
            (cust_id, vehicle_ids[0], (today - timedelta(days=180)).isoformat(), now, now),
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
        conn.execute(
            """
            INSERT INTO service_records(garage_vehicle_id, service_date, odometer_km, workshop_name, work_performed, total_cost, record_source, provider_user_id, notes, created_at)
            VALUES (?, ?, 30000, 'Precision Pitstop (Demo Partner)', 'Synthetic engine oil + oil filter + brake inspection', 4650, 'provider_verified', ?, 'Verified by partner workshop', ?)
            """,
            (gv_id, (today - timedelta(days=45)).isoformat(), uid["garage.demo@autosphere.local"], now),
        )
        conn.execute(
            """
            INSERT INTO expense_records(garage_vehicle_id, expense_date, category, amount, odometer_km, description, created_at)
            VALUES (?, ?, 'fuel', 3400, 32200, 'Demo petrol fill-up', ?),
                   (?, ?, 'insurance', 14200, NULL, 'Annual comprehensive policy renewal (demo)', ?)
            """,
            (gv_id, (today - timedelta(days=10)).isoformat(), now, gv_id, (today - timedelta(days=60)).isoformat(), now),
        )
        conn.execute(
            """
            INSERT INTO vehicle_documents(garage_vehicle_id, doc_type, title, doc_number_masked, issue_date, expiry_date, notes, created_at)
            VALUES (?, 'insurance', 'Comprehensive Motor Insurance (Demo)', 'POL-****-4410', ?, ?, 'Due soon demo reminder', ?),
                   (?, 'puc', 'Emission PUC Certificate (Demo)', 'PUC-****-8812', ?, ?, 'Valid demo certificate', ?)
            """,
            (
                gv_id,
                (today - timedelta(days=345)).isoformat(),
                (today + timedelta(days=20)).isoformat(),
                now,
                gv_id,
                (today - timedelta(days=90)).isoformat(),
                (today + timedelta(days=90)).isoformat(),
                now,
            ),
        )

        # Demo Spare Parts Catalog + Fitments + Multi-seller Listings
        parts_seed = [
            ("Front Brake Pad Set (Swift K12)", "Brakes", "brakes", "55810M75J00", "Maruti Genuine Parts", 1, "OEM front disc brake pad kit", "car", "Maruti Suzuki", "Swift", 2018, 2025, "confirmed_fit", 2150, 1890),
            ("Full Synthetic Engine Oil Filter", "Filters & Fluids", "filters_fluids", "16510M68K00", "Mahle / OEM", 0, "Spin-on oil filter for K-Series petrol engines", "car", "Maruti Suzuki", "Swift", 2018, 2025, "confirmed_fit", 390, 340),
            ("Rear Brake Pad Set (i20 Sportz)", "Brakes", "brakes", "58302-C7A00", "Hyundai Mobis", 1, "Safety-critical rear friction pad set", "car", "Hyundai", "i20", 2019, 2024, "confirmed_fit", 2400, 2100),
            ("Heavy-Duty Chain & Sprocket Kit (Classic 350)", "Transmission", "transmission", "RL000481/A", "Rolon / RE OEM", 1, "O-ring drive chain and sprockets", "bike", "Royal Enfield", "Classic 350", 2020, 2025, "confirmed_fit", 2250, 1980),
            ("Iridium Spark Plug (350cc J-Series)", "Electrical", "electrical", "CR7EIX-DEMO", "NGK", 0, "High-durability spark plug (verify thread reach on variant)", "bike", "Royal Enfield", "Classic 350", 2021, 2025, "possible_match", 820, 760),
            ("Front Suspension Strut Assembly", "Suspension", "suspension", "41601M75J00", "Gabriel", 1, "Front shock absorber strut", "car", "Maruti Suzuki", "Swift", 2018, 2025, "possible_match", 3650, 3290),
        ]
        ps1 = uid["parts.demo@autosphere.local"]
        ps2 = uid["parts2.demo@autosphere.local"]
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
            conn.execute(
                """
                INSERT INTO part_listings(part_id, seller_id, condition, price, stock_qty, warranty_terms, return_terms, location, is_demo, status, created_at, updated_at)
                VALUES (?, ?, 'new_oem', ?, 12, '6 months OEM replacement warranty', '7-day unused return', 'Pune, Maharashtra', 1, 'active', ?, ?),
                       (?, ?, 'new_aftermarket', ?, 7, '3 months seller warranty', '7-day box-packed return', 'Mumbai, Maharashtra', 1, 'active', ?, ?)
                """,
                (pid, ps1, p1, now, now, pid, ps2, p2, now, now),
            )

        # Demo Reverse Auction Request + Quotation
        exp_dt = (datetime.now(timezone.utc) + timedelta(hours=72)).replace(microsecond=0).isoformat()
        ra_cur = conn.execute(
            """
            INSERT INTO part_requests(
                buyer_id, garage_vehicle_id, vehicle_category, make, model, variant, year,
                part_name, part_category, oem_number, condition_pref, quantity, budget_max,
                location, notes, expires_at, status, reopen_count, created_at, updated_at
            )
            VALUES (?, ?, 'car', 'Maruti Suzuki', 'Swift', 'ZXi Plus', 2021, 'Left Headlight LED Assembly (Demo Request)', 'Electrical', '35320M75J10', 'new_oem', 1, 9500, 'Pune', 'Looking for genuine sealed unit with invoice', ?, 'quoted', 0, ?, ?)
            """,
            (cust_id, gv_id, exp_dt, now, now),
        )
        ra_id = ra_cur.lastrowid
        conn.execute(
            """
            INSERT INTO seller_quotations(part_request_id, seller_id, unit_price, delivery_fee, condition, fitment_confidence, warranty_terms, delivery_days, notes, status, created_at, updated_at)
            VALUES (?, ?, 8400, 150, 'new_oem', 'confirmed_fit', '12 months OEM warranty', 2, 'In stock at Pune hub (demo quote)', 'submitted', ?, ?)
            """,
            (ra_id, ps1, now, now),
        )

        # Demo Inspection Booking (with approved PPI report showing checked + not_tested items honestly)
        ib_cur = conn.execute(
            """
            INSERT INTO inspection_bookings(customer_id, vehicle_id, listing_id, package_type, preferred_date, location, fee_amount, payment_status, status, notes, created_at, updated_at)
            VALUES (?, ?, ?, 'ppi_standard', ?, 'Pune, Maharashtra', 1499, 'simulated_paid', 'approved', 'Demo completed PPI inspection', ?, ?)
            """,
            (cust_id, vehicle_ids[0], listing_ids[0], (today - timedelta(days=3)).isoformat(), now, now),
        )
        ib_id = ib_cur.lastrowid
        conn.execute(
            """
            INSERT INTO inspection_assignments(booking_id, assignee_user_id, assignee_type, assigned_by, acceptance_state, scheduled_at, created_at, updated_at)
            VALUES (?, ?, 'inspector', ?, 'accepted', ?, ?, ?)
            """,
            (ib_id, uid["inspector.demo@autosphere.local"], admin_id, now, now, now),
        )
        for sec, key, lbl in CHECKLIST_TEMPLATE:
            if sec in ("obd_diagnostics",):
                st, cond, sev, est_l, est_h, def_d = "not_tested", "na", "none", 0, 0, None
            elif sec == "brakes":
                st, cond, sev, est_l, est_h, def_d = "checked", "attention", "minor", 1800, 2500, "Front pads at ~35% life; plan replacement within 5,000 km."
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
            VALUES (?, 1, 'NEGOTIATE', 'Overall body and engine idle observed healthy. Front brake pads nearing service wear (~INR 1,800-2,500). OBD diagnostics marked not_tested.', 'Demo approved inspection report.', 1800, 2500, 'Local workshop brake pad replacement band.', 560000, 680000, 557000, 678000, 'Synthetic + platform demo comparables', 'Visual non-invasive inspection as of report date. Not tested items never imply passed.', ?, ?, ?, 'approved', 'Approved demo PPI report', ?, ?)
            """,
            (ib_id, today.isoformat(), uid["inspector.demo@autosphere.local"], admin_id, now, now),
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
