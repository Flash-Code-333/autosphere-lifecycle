#!/usr/bin/env python3
"""Seed production-style real-time inventory, admin/staff accounts, garage, PPI & spare parts data (is_demo=0).

Usage:
  python scripts/seed_realtime.py --reset-demo
"""

from __future__ import annotations

import argparse
import sys
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from app.config import load_settings
from app.db import db_transaction, run_migrations, utc_now_iso
from app.security import hash_password
from app.services.inspections import CHECKLIST_TEMPLATE
from app.services.intelligence import generate_smart_reminders


BIKE_CATALOG = [
    # 1. KTM (5 bikes)
    ("KTM", "390 Duke", "Gen-3 LC4c", 2024, "Petrol", "Manual", "399 cc LC4c · 6-Speed QS", "Electronic Orange", 1450, "KA03-****-9402", "Bengaluru", "Karnataka", 288000, 1, "Single-owner Gen-3 390 Duke with bidirectional quickshifter, launch control, and complete KTM authorized service file.", "bike-asset:ktm.webp", "dealer"),
    ("KTM", "RC 390", "GP Edition", 2023, "Petrol", "Manual", "373 cc Single · 6-Speed Slipper", "Factory Racing Blue/Orange", 4200, "MH12-****-3908", "Pune", "Maharashtra", 274000, 0, "WP Apex adjustable suspension, curved TFT dash, cornering ABS, stock Metzeler rubber.", "bike-asset:ktm.webp", "individual_seller"),
    ("KTM", "390 Adventure", "SW Spoke Wheel", 2023, "Petrol", "Manual", "373 cc Single · 6-Speed", "Rally Orange", 6800, "MH01-****-7712", "Mumbai", "Maharashtra", 312000, 0, "Factory tubed spoke wheels, adjustable WP forks, bash plate & pannier racks fitted.", "bike-asset:ktm.webp", "dealer"),
    ("KTM", "250 Duke", "Gen-3 SOHC", 2024, "Petrol", "Manual", "249 cc Single · 6-Speed QS+", "Ceramic White", 2100, "TS09-****-5120", "Hyderabad", "Telangana", 218000, 0, "Clean city streetfighter with ride-by-wire, slipper clutch, and zero track usage.", "bike-asset:ktm.webp", "individual_seller"),
    ("KTM", "200 Duke", "ABS BS6", 2022, "Petrol", "Manual", "199.5 cc DOHC · 6-Speed", "Dark Galvano", 11900, "TN01-****-2044", "Chennai", "Tamil Nadu", 154000, 0, "Commuter-maintained 200 Duke, chain kit replaced at 10,000 km.", "bike-asset:ktm.webp", "individual_seller"),

    # 2. Triumph (5 bikes)
    ("Triumph", "Street Triple 765", "RS", 2023, "Petrol", "Manual", "765 cc Inline-3 · 6-Speed QS", "Cosmic Yellow", 3400, "KA01-****-7650", "Bengaluru", "Karnataka", 1095000, 1, "Brembo Stylema calipers, Ohlins STX40 rear shock, Pirelli Supercorsa SP V3 tires.", "bike-asset:triumph.webp", "dealer"),
    ("Triumph", "Speed 400", "TR-Series", 2024, "Petrol", "Manual", "398 cc TR-Series · 6-Speed", "Carnival Red", 1800, "MH14-****-4001", "Pune", "Maharashtra", 226000, 0, "First service completed at Triumph Pune with bar-end mirrors and radiator guard.", "bike-asset:triumph.webp", "individual_seller"),
    ("Triumph", "Scrambler 400 X", "Dual-Sport", 2024, "Petrol", "Manual", "398 cc TR-Series · 6-Speed", "Matt Khaki Green", 2950, "MH02-****-4019", "Mumbai", "Maharashtra", 254000, 0, "19-inch front wheel, switchable traction control, Triumph sump shield.", "bike-asset:triumph.webp", "dealer"),
    ("Triumph", "Trident 660", "Roadster", 2022, "Petrol", "Manual", "660 cc Inline-3 · 6-Speed", "Sapphire Black", 7800, "DL03-****-6604", "New Delhi", "Delhi", 685000, 0, "Smooth middleweight triple with Triumph Shift Assist and Michelin Road 5s.", "bike-asset:triumph.webp", "dealer"),
    ("Triumph", "Tiger 900", "Rally Pro", 2023, "Petrol", "Manual", "888 cc T-Plane Triple · 6-Speed", "Matt Khaki / White", 9400, "CH01-****-9007", "Chandigarh", "Chandigarh", 1380000, 0, "Showa long-travel suspension, heated grips/seats, Triumph expedition panniers included.", "bike-asset:triumph.webp", "dealer"),

    # 3. Royal Enfield (5 bikes)
    ("Royal Enfield", "Classic 350", "Signals Marsh Grey", 2024, "Petrol", "Manual", "349 cc J-Series · 5-Speed", "Marsh Grey", 3100, "MH12-****-3501", "Pune", "Maharashtra", 196000, 1, "Dual-channel ABS, Tripper navigation pod, touring seats, and full authorized log.", "bike-asset:royal-enfield.webp", "individual_seller"),
    ("Royal Enfield", "Himalayan 450", "Hanle Black Tubeless", 2024, "Petrol", "Manual", "452 cc Sherpa · 6-Speed", "Hanle Black", 4150, "KA05-****-4509", "Bengaluru", "Karnataka", 278000, 0, "Factory cross-spoke tubeless wheels, Showa USD forks, Rally engine guard.", "bike-asset:royal-enfield.webp", "dealer"),
    ("Royal Enfield", "Interceptor 650", "Canyon Red", 2023, "Petrol", "Manual", "648 cc Parallel-Twin · 6-Speed", "Canyon Red", 6200, "MH03-****-6502", "Mumbai", "Maharashtra", 295000, 0, "Alloy wheels with Vredestein Centauro ST radials, clean valve clearance history.", "bike-asset:royal-enfield.webp", "individual_seller"),
    ("Royal Enfield", "Continental GT 650", "Mr Clean Chrome", 2023, "Petrol", "Manual", "648 cc Parallel-Twin · 6-Speed", "Mr Clean Chrome", 4900, "KL07-****-6508", "Kochi", "Kerala", 318000, 0, "Single-seat cowl + clip-on ergonomics, garage-kept chrome tank with PPF.", "bike-asset:royal-enfield.webp", "dealer"),
    ("Royal Enfield", "Super Meteor 650", "Celestial Touring", 2024, "Petrol", "Manual", "648 cc Parallel-Twin · 6-Speed", "Celestial Blue", 2600, "HR26-****-6511", "Gurugram", "Haryana", 352000, 0, "Touring windscreen, pillion backrest, and LED headlamps cleanly maintained.", "bike-asset:royal-enfield.webp", "dealer"),

    # 4. Yamaha (5 bikes)
    ("Yamaha", "YZF-R15M", "World GP / Carbon", 2024, "Petrol", "Manual", "155 cc VVA · 6-Speed QS", "Metallic Grey / Carbon", 2750, "TN09-****-1551", "Chennai", "Tamil Nadu", 186000, 1, "Factory upshift quickshifter, traction control, upside-down forks, mint panels.", "bike-asset:yamaha.webp", "individual_seller"),
    ("Yamaha", "MT-15 V2", "Deluxe MotoGP", 2024, "Petrol", "Manual", "155 cc VVA · 6-Speed", "Cyan Storm", 3400, "KA02-****-1504", "Bengaluru", "Karnataka", 158000, 0, "Bluetooth Y-Connect cluster, dual-channel ABS, fresh Yamaha Motul service.", "bike-asset:yamaha.webp", "individual_seller"),
    ("Yamaha", "YZF-R3", "Twin-Cylinder", 2023, "Petrol", "Manual", "321 cc Parallel-Twin · 6-Speed", "Icon Blue", 5100, "MH12-****-3210", "Pune", "Maharashtra", 392000, 0, "Rev-happy 321 cc parallel twin, stock exhaust, clean inspection checklist.", "bike-asset:yamaha.webp", "dealer"),
    ("Yamaha", "MT-03", "Hyper Naked", 2023, "Petrol", "Manual", "321 cc Parallel-Twin · 6-Speed", "Midnight Black", 4300, "MH01-****-3218", "Mumbai", "Maharashtra", 378000, 0, "KYB 37mm inverted fork, upright urban ergonomics, single-owner history.", "bike-asset:yamaha.webp", "dealer"),
    ("Yamaha", "FZ25", "MotoGP Edition", 2022, "Petrol", "Manual", "249 cc SOHC · 5-Speed", "Racing Blue", 13200, "GJ01-****-2503", "Ahmedabad", "Gujarat", 118000, 0, "Torque-rich 249 cc air-cooled commuter tourer, new rear tyre installed.", "bike-asset:yamaha.webp", "individual_seller"),

    # 5. Ducati (5 bikes)
    ("Ducati", "Panigale V4 S", "Desmosedici Stradale", 2023, "Petrol", "Manual", "1,103 cc V4 · 6-Speed DQS", "Ducati Red", 2400, "KA01-****-1103", "Bengaluru", "Karnataka", 2850000, 1, "Ohlins Smart EC 2.0 electronic suspension, forged Marchesini wheels, Ducati dealer logs.", "bike-asset:ducati.jpg", "dealer"),
    ("Ducati", "Monster SP", "Ohlins Edition", 2023, "Petrol", "Manual", "937 cc Testastretta 11° · 6-Speed DQS", "MotoGP Livery", 3200, "MH01-****-9371", "Mumbai", "Maharashtra", 1390000, 0, "Termignoni homologated silencer, Ohlins NIX30 forks, steering damper, lithium battery.", "bike-asset:ducati.jpg", "dealer"),
    ("Ducati", "Streetfighter V2", "Superquadro", 2022, "Petrol", "Manual", "955 cc V-Twin · 6-Speed DQS", "Storm Green", 4800, "DL08-****-9552", "New Delhi", "Delhi", 1585000, 0, "Single-sided swingarm, Brembo M4.32 monoblocs, Evotech frame sliders.", "bike-asset:ducati.jpg", "dealer"),
    ("Ducati", "Multistrada V4", "Pikes Peak", 2023, "Petrol", "Manual", "1,158 cc V4 Granturismo · 6-Speed", "Pikes Peak Race Livery", 5600, "MH12-****-1158", "Pune", "Maharashtra", 2640000, 0, "17-inch forged front wheel, Akrapovic titanium end-can, adaptive radar cruise.", "bike-asset:ducati.jpg", "dealer"),
    ("Ducati", "Scrambler Icon", "Next-Gen 800", 2024, "Petrol", "Manual", "803 cc L-Twin · 6-Speed", "62 Yellow", 1900, "TS09-****-8030", "Hyderabad", "Telangana", 985000, 0, "Ride-by-wire TFT dash, cornering ABS, lightweight trellis chassis.", "bike-asset:ducati.jpg", "dealer"),

    # 6. Kawasaki (5 bikes)
    ("Kawasaki", "Ninja ZX-10R", "KRT Edition", 2023, "Petrol", "Manual", "998 cc Inline-4 · 6-Speed KQS", "Lime Green / Ebony", 3900, "KA03-****-1001", "Bengaluru", "Karnataka", 1590000, 1, "Showa BFF forks, Brembo M50 calipers, cruise control, full Kawasaki dealer service records.", "bike-asset:kawasaki.jpg", "dealer"),
    ("Kawasaki", "Ninja ZX-6R", "636 Supersport", 2024, "Petrol", "Manual", "636 cc Inline-4 · 6-Speed KQS", "Metallic Flat Spark Black", 1600, "MH02-****-6364", "Mumbai", "Maharashtra", 1075000, 0, "4.3-inch TFT, KTRC 3-mode traction control, clean factory fairings.", "bike-asset:kawasaki.jpg", "dealer"),
    ("Kawasaki", "Z900", "Sugomi Inline-4", 2023, "Petrol", "Manual", "948 cc Inline-4 · 6-Speed", "Metallic Graphite Grey", 5700, "MH12-****-9480", "Pune", "Maharashtra", 865000, 0, "Michelin Road 6 tyres, radiator grille guard, R&G tail tidy and spool bobbins.", "bike-asset:kawasaki.jpg", "individual_seller"),
    ("Kawasaki", "Ninja 500", "Twin Sport", 2024, "Petrol", "Manual", "451 cc Parallel-Twin · 6-Speed", "Metallic Spark Black", 1400, "TN01-****-4510", "Chennai", "Tamil Nadu", 510000, 0, "Assist & slipper clutch, keyless KIPASS ignition, under manufacturer warranty.", "bike-asset:kawasaki.jpg", "dealer"),
    ("Kawasaki", "Versys 650", "Tourer", 2022, "Petrol", "Manual", "649 cc Parallel-Twin · 6-Speed", "Candy Lime Green", 11400, "CH01-****-6492", "Chandigarh", "Chandigarh", 695000, 0, "Shad side cases, fog lamps, adjustable windshield, highway-only mileage.", "bike-asset:kawasaki.jpg", "individual_seller"),

    # 7. BMW (5 bikes)
    ("BMW", "S 1000 RR", "Pro M Sport", 2023, "Petrol", "Manual", "999 cc ShiftCam Inline-4 · 6-Speed", "Light White / M Motorsport", 2850, "KA01-****-1000", "Bengaluru", "Karnataka", 2180000, 1, "M Carbon wheels, Dynamic Damping Control (DDC), laptrigger, clean BMW Motorrad log.", "bike-asset:bmw.jpg", "dealer"),
    ("BMW", "R 1300 GS", "Trophy", 2024, "Petrol", "Manual", "1,300 cc ShiftCam Boxer · 6-Speed", "Racing Blue Metallic", 3100, "MH01-****-1300", "Mumbai", "Maharashtra", 2090000, 0, "Adaptive vehicle height control, EVO Telelever, aluminum Vario pannier mounts.", "bike-asset:bmw.jpg", "dealer"),
    ("BMW", "F 900 XR", "Pro", 2023, "Petrol", "Manual", "895 cc Parallel-Twin · 6-Speed", "Triple Black", 6400, "MH12-****-8950", "Pune", "Maharashtra", 1165000, 0, "Gear Shift Assistant Pro, cornering Headlight Pro, center stand.", "bike-asset:bmw.jpg", "dealer"),
    ("BMW", "G 310 RR", "Style Sport", 2023, "Petrol", "Manual", "312 cc Single · 6-Speed", "Style Sport Polar White", 4700, "DL04-****-3120", "New Delhi", "Delhi", 268000, 0, "4 riding modes, gold USD forks, ceramic coated bodywork.", "bike-asset:bmw.jpg", "individual_seller"),
    ("BMW", "R nineT", "Scrambler Heritage", 2024, "Petrol", "Manual", "1,170 cc Boxer Twin · 6-Speed", "Kalamata Metallic", 2200, "KL01-****-1170", "Kochi", "Kerala", 1640000, 0, "Akrapovic twin high-mount exhaust, cross-spoke wheels, heated grips.", "bike-asset:bmw.jpg", "dealer"),

    # 8. Honda (5 bikes)
    ("Honda", "CBR1000RR-R", "Fireblade SP 30th", 2023, "Petrol", "Manual", "1,000 cc Inline-4 · 6-Speed QS", "Tricolour HRC", 1950, "KA03-****-1008", "Bengaluru", "Karnataka", 2240000, 1, "Ohlins Smart EC, Brembo Stylema brakes, titanium Akrapovic muffler, BigWing records.", "bike-asset:honda.jpg", "dealer"),
    ("Honda", "CBR650R", "E-Clutch Edition", 2024, "Petrol", "Manual", "649 cc Inline-4 · 6-Speed", "Grand Prix Red", 2300, "MH02-****-6490", "Mumbai", "Maharashtra", 895000, 0, "Honda E-Clutch automatic/manual actuation, Showa SFF-BP USD forks.", "bike-asset:honda.jpg", "dealer"),
    ("Honda", "CB350RS", "New Hue Edition", 2024, "Petrol", "Manual", "348 cc Single · 5-Speed", "Sports Red / Black", 3600, "MH12-****-3482", "Pune", "Maharashtra", 204000, 0, "Honda Selectable Torque Control, fork gaiters, immaculate BigWing Pune service log.", "bike-asset:honda.jpg", "individual_seller"),
    ("Honda", "NX500", "Adventure Crossover", 2024, "Petrol", "Manual", "471 cc Parallel-Twin · 6-Speed", "Pearl Horizon White", 2800, "TS09-****-4710", "Hyderabad", "Telangana", 565000, 0, "Dual front discs, 5-inch RoadSync TFT, crash bars fitted.", "bike-asset:honda.jpg", "dealer"),
    ("Honda", "Africa Twin", "CRF1100L DCT", 2023, "Petrol", "Automatic", "1,084 cc Parallel-Twin · 6-Speed DCT", "Pearl Glare White", 7900, "TN09-****-1084", "Chennai", "Tamil Nadu", 1490000, 0, "Showa EERA electronic suspension, Apple CarPlay TFT, OEM panniers.", "bike-asset:honda.jpg", "dealer"),

    # 9. Suzuki (5 bikes)
    ("Suzuki", "Hayabusa", "Gen-3 Metallic Silver", 2023, "Petrol", "Manual", "1,340 cc Inline-4 · 6-Speed QS", "Metallic Thunder Grey / Red", 3300, "MH01-****-1340", "Mumbai", "Maharashtra", 1565000, 1, "IMU 6-axis electronics, bidirectional quickshifter, Bridgestone S22 Battlax rubber.", "bike-asset:suzuki.jpg", "dealer"),
    ("Suzuki", "V-Strom 800DE", "Adventure", 2024, "Petrol", "Manual", "776 cc Parallel-Twin · 6-Speed QS", "Champion Yellow No.2", 2500, "KA04-****-7760", "Bengaluru", "Karnataka", 995000, 0, "21-inch front spoke wheel, Gravel traction mode, Suzuki crash guards.", "bike-asset:suzuki.jpg", "dealer"),
    ("Suzuki", "GSX-S1000GT", "Sport Tourer", 2023, "Petrol", "Manual", "999 cc Inline-4 · 6-Speed", "Triton Blue Metallic", 5400, "MH12-****-9991", "Pune", "Maharashtra", 1320000, 0, "Long-distance K5-derived inline-4 with cruise control and hard saddlebags.", "bike-asset:suzuki.jpg", "dealer"),
    ("Suzuki", "Gixxer SF 250", "MotoGP Edition", 2024, "Petrol", "Manual", "249 cc SOCS · 6-Speed", "Triton Blue / Silver", 4100, "TN01-****-2495", "Chennai", "Tamil Nadu", 178000, 0, "Suzuki Oil Cooling System engine, dual-channel ABS, factory windscreen.", "bike-asset:suzuki.jpg", "individual_seller"),
    ("Suzuki", "V-Strom SX 250", "Sport Adventure", 2023, "Petrol", "Manual", "249 cc SOCS · 6-Speed", "Pearl Blaze Orange", 6700, "RJ14-****-2498", "Jaipur", "Rajasthan", 196000, 0, "19-inch front alloy, knuckle guards, luggage rack and USB charger installed.", "bike-asset:suzuki.jpg", "individual_seller"),

    # 10. Aprilia (5 bikes)
    ("Aprilia", "RSV4 Factory", "1100 Ultra Dark", 2023, "Petrol", "Manual", "1,099 cc 65° V4 · 6-Speed AQS", "Ultra Dark", 2100, "KA01-****-1099", "Bengaluru", "Karnataka", 2790000, 1, "Ohlins Smart EC 2.0, forged aluminum wheels, winglets integrated in double fairing.", "bike-asset:aprilia.jpg", "dealer"),
    ("Aprilia", "RS 457", "Racing Stripes", 2024, "Petrol", "Manual", "457 cc Parallel-Twin · 6-Speed", "Racing Stripes", 1500, "MH12-****-4570", "Pune", "Maharashtra", 405000, 0, "Twin-spar aluminum chassis, 47 bhp parallel twin, bidirectional quickshifter fitted.", "bike-asset:aprilia.jpg", "dealer"),
    ("Aprilia", "Tuono 660", "Factory", 2023, "Petrol", "Manual", "659 cc Parallel-Twin · 6-Speed AQS", "Factory Dark", 3800, "MH01-****-6591", "Mumbai", "Maharashtra", 1260000, 0, "6-axis IMU APRC suite, lightweight 181 kg wet curb weight, full Motoplex service.", "bike-asset:aprilia.jpg", "dealer"),
    ("Aprilia", "RS 660", "Apex Black", 2023, "Petrol", "Manual", "659 cc Parallel-Twin · 6-Speed AQS", "Apex Black", 4400, "DL02-****-6599", "New Delhi", "Delhi", 1295000, 0, "Brembo radial calipers, cornering lights, double-fairing aero.", "bike-asset:aprilia.jpg", "dealer"),
    ("Aprilia", "Tuareg 660", "Evocative Rally", 2022, "Petrol", "Manual", "659 cc Parallel-Twin · 6-Speed AQS", "Indaco Tagelmust", 7200, "CH01-****-6606", "Chandigarh", "Chandigarh", 1690000, 0, "240 mm Kayaba suspension travel, tubular engine crash bars, tubeless spoked rims.", "bike-asset:aprilia.jpg", "dealer"),
]

CAR_CATALOG = [
    ("BMW", "330i", "M Sport", 2022, "Petrol", "Automatic", "1,998 cc TwinPower Turbo", "Mineral White", 21500, "KA03-****-8841", "Bengaluru", "Karnataka", 4450000, 1, "Showroom-maintained M Sport sedan with full authorized service history and clean panels.", "demo-asset:bmw-330i.webp", "dealer"),
    ("Porsche", "718 Cayman", "T Coupe", 2021, "Petrol", "Automatic", "1,988 cc Flat-4 Turbo PDK", "Racing Yellow", 9800, "KA01-****-7180", "Bengaluru", "Karnataka", 9250000, 1, "Sports Chrono package, PASM sports suspension, ceramic paint protection.", "demo-asset:porsche-718.webp", "dealer"),
    ("Honda", "City", "ZX i-VTEC", 2022, "Petrol", "CVT", "1,498 cc i-VTEC", "Platinum White Pearl", 24200, "MH12-****-5122", "Pune", "Maharashtra", 1185000, 0, "Single-owner ZX CVT with Honda Sensing ADAS and full service history.", "demo-asset:city.webp", "individual_seller"),
    ("Mahindra", "XUV700", "AX7 L Diesel AWD", 2023, "Diesel", "Automatic", "2,198 cc mHawk CRDe", "Midnight Black", 18400, "KA05-****-7007", "Bengaluru", "Karnataka", 2320000, 0, "Sony 3D audio, 360 camera, adaptive cruise, factory extended warranty.", "demo-asset:xuv700.webp", "dealer"),
]


def main() -> None:
    parser = argparse.ArgumentParser(description="Seed real-time AutoSphere Moto data & admin/admin test user.")
    parser.add_argument("--reset-demo", action="store_true", default=True, help="Remove all is_demo=1 records before seeding.")
    args = parser.parse_args()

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

        # 1. Core real-time accounts + testing admin/admin user
        accounts = [
            ("admin", "Platform Administrator", "***-***-0001", "Pune", "Maharashtra", "admin", ["admin", "customer"]),
            ("aarav.mehta@autosphere.in", "Aarav Mehta", "***-***-2101", "Pune", "Maharashtra", "AutoSphere@2026", ["customer"]),
            ("rohan.deshmukh@autosphere.in", "Rohan Deshmukh", "***-***-2102", "Pune", "Maharashtra", "AutoSphere@2026", ["customer", "individual_seller"]),
            ("apex.moto@autosphere.in", "Apex Moto Gallery", "***-***-2103", "Bengaluru", "Karnataka", "AutoSphere@2026", ["customer", "dealer"]),
            ("kaveri.spares@autosphere.in", "Kaveri Performance Spares", "***-***-2104", "Pune", "Maharashtra", "AutoSphere@2026", ["customer", "parts_seller"]),
            ("metro.oem@autosphere.in", "Metro OEM Hub", "***-***-2105", "Mumbai", "Maharashtra", "AutoSphere@2026", ["customer", "parts_seller"]),
            ("vikram.joshi@autosphere.in", "Vikram Joshi", "***-***-2106", "Pune", "Maharashtra", "AutoSphere@2026", ["inspector"]),
            ("precision.pitstop@autosphere.in", "Precision Pitstop Superbike Care", "***-***-2107", "Pune", "Maharashtra", "AutoSphere@2026", ["garage_partner"]),
        ]

        uid: dict[str, int] = {}
        for email, name, phone_m, city, state, raw_pw, roles in accounts:
            existing = conn.execute("SELECT id FROM users WHERE LOWER(email) = LOWER(?)", (email,)).fetchone()
            pw_hash = hash_password(raw_pw)
            if existing:
                user_id = existing["id"]
                conn.execute(
                    "UPDATE users SET password_hash = ?, full_name = ?, is_active = 1, is_demo = 0, updated_at = ? WHERE id = ?",
                    (pw_hash, name, now, user_id),
                )
            else:
                cur = conn.execute(
                    """
                    INSERT INTO users(email, full_name, phone_masked, city, state, password_hash, is_active, is_demo, created_at, updated_at)
                    VALUES (?, ?, ?, ?, ?, ?, 1, 0, ?, ?)
                    """,
                    (email, name, phone_m, city, state, pw_hash, now, now),
                )
                user_id = cur.lastrowid
            uid[email] = user_id
            for role in roles:
                conn.execute(
                    "INSERT OR IGNORE INTO user_roles(user_id, role, created_at) VALUES (?, ?, ?)",
                    (user_id, role, now),
                )

        admin_id = uid["admin"]
        cust_id = uid["aarav.mehta@autosphere.in"]
        seller_id = uid["rohan.deshmukh@autosphere.in"]
        dealer_id = uid["apex.moto@autosphere.in"]
        parts1_id = uid["kaveri.spares@autosphere.in"]
        parts2_id = uid["metro.oem@autosphere.in"]
        inspector_id = uid["vikram.joshi@autosphere.in"]
        garage_id = uid["precision.pitstop@autosphere.in"]

        # Role profiles (idempotent upserts)
        conn.execute(
            """
            INSERT OR REPLACE INTO seller_profiles(user_id, seller_type, bio, city, state, completed_sales, rating_avg, rating_count, updated_at)
            VALUES (?, 'individual_seller', 'Verified private motorcycle enthusiast & collector.', 'Pune', 'Maharashtra', 4, 4.8, 5, ?)
            """,
            (seller_id, now),
        )
        conn.execute(
            """
            INSERT OR REPLACE INTO seller_profiles(user_id, seller_type, bio, city, state, completed_sales, rating_avg, rating_count, updated_at)
            VALUES (?, 'dealer', 'Multi-brand superbike & premium motorcycle showroom with PPI-ready stock.', 'Bengaluru', 'Karnataka', 34, 4.9, 28, ?)
            """,
            (dealer_id, now),
        )
        conn.execute(
            """
            INSERT OR REPLACE INTO dealer_profiles(user_id, business_name, gstin_ref, address, authorized_rep, city, state, updated_at)
            VALUES (?, 'Apex Moto Gallery', '29AABCA4812M1Z8', '42 Lavelle Road, Bengaluru', 'Suresh Rao', 'Bengaluru', 'Karnataka', ?)
            """,
            (dealer_id, now),
        )
        conn.execute(
            """
            INSERT OR REPLACE INTO inspector_profiles(user_id, employee_code, specializations_json, service_areas_json, availability_status, city, updated_at)
            VALUES (?, 'INSP-IND-01', '["car_ppi","bike_ppi","obd_diagnostics"]', '["Pune","Mumbai","Bengaluru"]', 'available', 'Pune', ?)
            """,
            (inspector_id, now),
        )
        conn.execute(
            """
            INSERT OR REPLACE INTO garage_partner_profiles(user_id, workshop_name, capabilities_json, service_areas_json, availability_status, city, state, rating_avg, updated_at)
            VALUES (?, 'Precision Pitstop Superbike Care', '["car_ppi","bike_ppi","brakes","engine_diagnostics"]', '["Pune","Mumbai"]', 'available', 'Pune', 'Maharashtra', 4.9, ?)
            """,
            (garage_id, now),
        )

        # Trust verifications
        existing_ver = conn.execute("SELECT COUNT(*) AS c FROM verification_records").fetchone()["c"]
        if existing_ver == 0:
            for target_uid, badge, note in [
                (seller_id, "identity_verified", "Government photo ID verified"),
                (seller_id, "vehicle_documents_reviewed", "RC and insurance records reviewed"),
                (seller_id, "ownership_evidence_reviewed", "Ownership transfer history checked"),
                (dealer_id, "business_verified", "GSTIN and trade registration verified"),
                (dealer_id, "address_reviewed", "Showroom address inspected"),
                (dealer_id, "authorized_dealer", "Dealer documentation approved"),
            ]:
                conn.execute(
                    """
                    INSERT INTO verification_records(user_id, badge_type, status, evidence_note, reviewed_by, review_notes, reviewed_at, created_at)
                    VALUES (?, ?, 'approved', ?, ?, 'Verified during onboarding', ?, ?)
                    """,
                    (target_uid, badge, note, admin_id, now, now),
                )

        # 2. Wipe old non-demo duplicate bike/car seed listings cleanly before inserting exact 50 bikes + 4 cars if already partially seeded
        # Check if we already have exactly 50 real bikes (5 per brand across 10 brands)
        bike_count = conn.execute("SELECT COUNT(*) AS c FROM vehicles WHERE category='bike' AND is_demo=0").fetchone()["c"]
        if bike_count != 50:
            conn.execute("DELETE FROM vehicle_listings")
            conn.execute("DELETE FROM vehicles")
            conn.execute("DELETE FROM uploaded_files WHERE visibility = 'public_listing'")

            all_specs = [("bike", *row) for row in BIKE_CATALOG] + [("car", *row) for row in CAR_CATALOG]
            vehicle_ids: list[int] = []
            listing_ids: list[int] = []

            for idx, (cat, make, model, variant, yr, fuel, trans, eng, color, odo, reg, city, st_name, price, feat, desc, img_ref, s_type) in enumerate(all_specs):
                owner_id = dealer_id if s_type == "dealer" else seller_id
                v_id = conn.execute(
                    """
                    INSERT INTO vehicles(category, make, model, variant, year, fuel_type, transmission, engine_spec, color, odometer_km, reg_prefix_masked, city, state, is_demo, created_by, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
                    """,
                    (cat, make, model, variant, yr, fuel, trans, eng, color, odo, reg, city, st_name, owner_id, now),
                ).lastrowid
                vehicle_ids.append(v_id)

                l_id = conn.execute(
                    """
                    INSERT INTO vehicle_listings(vehicle_id, seller_id, seller_type, asking_price, negotiable, description, document_review_state, listing_state, featured, is_demo, reviewed_by, review_notes, created_at, updated_at)
                    VALUES (?, ?, ?, ?, 1, ?, 'reviewed', 'approved', ?, 0, ?, 'Approved live inventory', ?, ?)
                    """,
                    (v_id, owner_id, s_type, price, desc, feat, admin_id, now, now),
                ).lastrowid
                listing_ids.append(l_id)

                ext = "jpg" if img_ref.endswith(".jpg") else "webp"
                mime = "image/jpeg" if ext == "jpg" else "image/webp"
                storage_key = f"{img_ref}#v{idx}"
                # uploaded_files.storage_name is UNIQUE; resolve_stored_path ignores anything after basename unless matched before '#', so let's handle clean unique key or reuse!
                # Wait: reuse one uploaded_files row per unique image asset! That's super clean!
                uf_row = conn.execute("SELECT id FROM uploaded_files WHERE storage_name = ?", (img_ref,)).fetchone()
                if uf_row:
                    file_id = uf_row["id"]
                else:
                    file_id = conn.execute(
                        """
                        INSERT INTO uploaded_files(owner_id, storage_name, original_name, mime_type, size_bytes, visibility, access_scope_type, access_scope_id, created_at)
                        VALUES (?, ?, ?, ?, 128000, 'public_listing', 'listing', ?, ?)
                        """,
                        (owner_id, img_ref, Path(img_ref.split(":", 1)[1]).name, mime, l_id, now),
                    ).lastrowid

                conn.execute(
                    """
                    INSERT INTO listing_media(listing_id, file_id, media_role, is_primary, is_private_doc, sort_order, created_at)
                    VALUES (?, ?, 'gallery', 1, 0, 0, ?)
                    """,
                    (l_id, file_id, now),
                )

            # Sample Garage + Service History + PPI Reports on key listings
            gv_id = conn.execute(
                """
                INSERT INTO user_garage_vehicles(owner_id, vehicle_id, nickname, acquired_source, purchase_date, purchase_price, current_odometer, notes, share_token, share_enabled, created_at, updated_at)
                VALUES (?, ?, 'Sunday Signals 350', 'platform', ?, 196000, 3100, 'Primary Pune highway tourer.', 'signals-350-resale-card', 1, ?, ?)
                """,
                (cust_id, vehicle_ids[10], (today - timedelta(days=120)).isoformat(), now, now),
            ).lastrowid
            for r in generate_smart_reminders("bike", 3100):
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
                VALUES (?, ?, 2800, 'Precision Pitstop Superbike Care', 'Motul 7100 synthetic oil change, chain clean & lube, brake caliper service', 3250, 'provider_verified', ?, 'Verified workshop log', ?)
                """,
                (gv_id, (today - timedelta(days=25)).isoformat(), garage_id, now),
            )

            # Seed Approved PPI reports on flagship bikes (KTM 390 Duke, Street Triple 765 RS, Ducati Panigale V4 S)
            for idx_p, rec, reason, rep_l, rep_h, val_l, val_h in [
                (0, "BUY", "Clean WP Apex fork seals, smooth LC4c cold start, verified quickshifter telemetry. OBD check pending at buyer request.", 0, 0, 275000, 302000),
                (5, "BUY", "Ohlins rear shock dry, Stylema pads 85% remaining, clean Street Triple frame geometry.", 0, 0, 1050000, 1140000),
                (20, "NEGOTIATE", "Strong Desmosedici compression and dry clutch housing. Front tyre wear ~65% remaining.", 14000, 19000, 2780000, 2940000),
            ]:
                ib_id = conn.execute(
                    """
                    INSERT INTO inspection_bookings(customer_id, vehicle_id, listing_id, package_type, preferred_date, location, fee_amount, payment_status, status, notes, created_at, updated_at)
                    VALUES (?, ?, ?, 'ppi_comprehensive', ?, 'Bengaluru, Karnataka', 2099, 'simulated_paid', 'approved', 'Completed showroom pre-purchase inspection.', ?, ?)
                    """,
                    (cust_id, vehicle_ids[idx_p], listing_ids[idx_p], (today - timedelta(days=3)).isoformat(), now, now),
                ).lastrowid
                conn.execute(
                    """
                    INSERT INTO inspection_assignments(booking_id, assignee_user_id, assignee_type, assigned_by, acceptance_state, scheduled_at, created_at, updated_at)
                    VALUES (?, ?, 'inspector', ?, 'accepted', ?, ?, ?)
                    """,
                    (ib_id, inspector_id, admin_id, now, now, now),
                )
                for sec, key, lbl in CHECKLIST_TEMPLATE:
                    conn.execute(
                        """
                        INSERT INTO checklist_items(booking_id, section, item_key, item_label, state, condition_rating, severity, updated_by, updated_at)
                        VALUES (?, ?, ?, ?, 'checked', 'good', 'none', ?, ?)
                        """,
                        (ib_id, sec, key, lbl, inspector_id, now),
                    )
                conn.execute(
                    """
                    INSERT INTO inspection_reports(
                        booking_id, version, recommendation, recommendation_reasons, summary_notes,
                        repair_total_low, repair_total_high, repair_assumptions,
                        market_val_low, market_val_high, negotiation_low, negotiation_high, valuation_basis,
                        limitations, report_date, submitted_by, reviewed_by, review_status, review_notes, created_at, updated_at
                    )
                    VALUES (?, 1, ?, ?, 'Verified pre-purchase inspection report.', ?, ?, 'Authorized workshop estimate.', ?, ?, ?, ?, 'Live platform motorcycle comparables', 'Non-invasive visual inspection as of report date.', ?, ?, ?, 'approved', 'Approved live PPI report', ?, ?)
                    """,
                    (ib_id, rec, reason, rep_l, rep_h, val_l, val_h, val_l - rep_h, val_h - rep_l, today.isoformat(), inspector_id, admin_id, now, now),
                )

        # 3. Real-time Spare Parts + Brand Fitments
        part_count = conn.execute("SELECT COUNT(*) AS c FROM parts WHERE is_demo=0").fetchone()["c"]
        if part_count == 0:
            parts_seed = [
                ("Brembo Sintered Front Brake Pad Set", "Braking", "brakes", "BRM-07BB37SA", "Brembo", 1, "High-friction sintered road/track brake pads.", 4250, parts1_id, "Pune", [("KTM", "390 Duke", 2017, 2025), ("Ducati", "Panigale V4 S", 2018, 2025), ("BMW", "S 1000 RR", 2019, 2025)]),
                ("DID 520 VX3 Gold X-Ring Chain & Sprocket Kit", "Drive & Chain", "transmission", "DID-520VX3-118", "DID Racing", 1, "Sealed X-ring 520 drive kit for middleweight & performance motorcycles.", 6850, parts1_id, "Pune", [("Triumph", "Street Triple 765", 2020, 2025), ("Kawasaki", "Ninja ZX-6R", 2019, 2025), ("Aprilia", "RS 660", 2021, 2025)]),
                ("Motul 7100 4T 10W-50 Ester Synthetic (4L)", "Fluids & Lubricants", "filters_fluids", "MTL-7100-10W50", "Motul", 0, "100% synthetic ester motorcycle engine oil.", 3650, parts2_id, "Mumbai", [("Royal Enfield", "Himalayan 450", 2023, 2025), ("KTM", "390 Adventure", 2020, 2025)]),
                ("K&N High-Flow Replacement Air Filter", "Intake & Filters", "filters_fluids", "KN-YA-1515", "K&N", 0, "Washable high-flow cotton gauze intake filter.", 5400, parts2_id, "Mumbai", [("Yamaha", "YZF-R15M", 2021, 2025), ("Honda", "CBR650R", 2019, 2025), ("Suzuki", "Hayabusa", 2021, 2025)]),
            ]
            for name, cat, zone, oem, brand, crit, desc, price, seller_u, loc, fitments in parts_seed:
                p_id = conn.execute(
                    """
                    INSERT INTO parts(name, category, system_zone, oem_number, brand, is_safety_critical, description, is_demo, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?)
                    """,
                    (name, cat, zone, oem, brand, crit, desc, now),
                ).lastrowid
                conn.execute(
                    """
                    INSERT INTO part_listings(part_id, seller_id, condition, price, stock_qty, warranty_terms, return_terms, location, is_demo, status, created_at, updated_at)
                    VALUES (?, ?, 'new_oem', ?, 14, '12-month manufacturer warranty', '7-day unused sealed return', ?, 0, 'active', ?, ?)
                    """,
                    (p_id, seller_u, price, loc, now, now),
                )
                for f_make, f_model, y1, y2 in fitments:
                    conn.execute(
                        """
                        INSERT INTO part_fitments(part_id, vehicle_category, make, model, year_from, year_to, fitment_confidence, fitment_notes)
                        VALUES (?, 'bike', ?, ?, ?, ?, 'confirmed_fit', 'OEM direct fitment verified')
                        """,
                        (p_id, f_make, f_model, y1, y2),
                    )

        # Verify exact 5 bikes per brand
        counts = conn.execute(
            "SELECT make, COUNT(*) AS cnt FROM vehicles WHERE category='bike' AND is_demo=0 GROUP BY make ORDER BY make"
        ).fetchall()
        print("Seeded real-time motorcycle counts by brand:")
        for row in counts:
            print(f"  - {row['make']}: {row['cnt']} bikes")
        print(f"Admin user ready: email='admin', password='admin' (id={admin_id})")


if __name__ == "__main__":
    main()
