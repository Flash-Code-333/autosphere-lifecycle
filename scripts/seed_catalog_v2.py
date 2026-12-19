#!/usr/bin/env python3
"""Idempotent v2 catalog seeder:
- Exactly 15 real bike brands x 5 real models = 75 bike models, each with a unique transparent RGBA WebP image.
- Exactly 5 distinct parts companies x 8 products = 40 parts products, each with a unique transparent RGBA WebP logo/image.
- Preserves existing users, orders, inspections, garage records, messages, and unrelated data.
"""

from __future__ import annotations

import re
import sqlite3
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from app.config import load_settings
from app.db import run_migrations

UPLOADS = ROOT / "data" / "uploads"
BIKES_DIR = UPLOADS / "bikes"
COMP_DIR = UPLOADS / "parts_companies"
PARTS_DIR = UPLOADS / "parts"

# 15 brands x EXACTLY 5 real models = 75 bike models
BIKE_BRANDS_DATA: list[tuple[str, str, list[tuple[str, str, str, str, str, str]]]] = [
    ("Royal Enfield", "Iconic Indian cruiser and adventure motorcycle manufacturer.", [
        ("Hunter 350", "Metro Dapper", "349 cc", "roadster", "Single-cylinder J-series · 5-speed", "active"),
        ("Classic 350", "Signals Marsh Grey", "349 cc", "cruiser", "Single-cylinder J-series · 5-speed", "active"),
        ("Bullet 350", "Military Black", "349 cc", "cruiser", "Single-cylinder J-series · 5-speed", "active"),
        ("Meteor 350", "Supernova Blue", "349 cc", "cruiser", "Single-cylinder J-series · 5-speed", "active"),
        ("Himalayan 450", "Hanle Black", "452 cc", "adventure", "Liquid-cooled Sherpa · 6-speed", "active"),
    ]),
    ("KTM", "Austrian performance streetfighter, supersport, and adventure marque.", [
        ("Duke 200", "ABS", "199.5 cc", "naked", "Liquid-cooled DOHC · 6-speed", "active"),
        ("Duke 250", "Gen-3", "249 cc", "naked", "Liquid-cooled SOHC · 6-speed QS+", "active"),
        ("Duke 390", "Gen-3 LC4c", "399 cc", "naked", "Liquid-cooled LC4c · 6-speed QS", "active"),
        ("RC 200", "GP Edition", "199.5 cc", "sportbike", "Liquid-cooled DOHC · 6-speed", "active"),
        ("RC 390", "GP Edition", "373 cc", "sportbike", "Liquid-cooled Single · 6-speed", "active"),
    ]),
    ("Yamaha", "Japanese sportbike, naked streetfighter, and maxi-scooter maker.", [
        ("R15 V4", "Racing Blue", "155 cc", "sportbike", "Liquid-cooled VVA · 6-speed", "active"),
        ("MT-15", "V2 Deluxe", "155 cc", "naked", "Liquid-cooled VVA · 6-speed", "active"),
        ("FZ-S FI", "V4 DLX", "149 cc", "commuter", "Air-cooled FI · 5-speed", "active"),
        ("Aerox 155", "MotoGP Edition", "155 cc", "scooter", "Liquid-cooled VVA · CVT", "active"),
        ("R3", "Icon Blue", "321 cc", "sportbike", "Parallel-twin DOHC · 6-speed", "active"),
    ]),
    ("TVS", "Indian performance commuter, sport, and cruiser manufacturer.", [
        ("Apache RTR 160 4V", "Dual Channel ABS", "159.7 cc", "naked", "Oil-cooled 4V · 5-speed", "active"),
        ("Apache RTR 200 4V", "Dual Channel ABS", "197.7 cc", "naked", "Oil-cooled 4V · 5-speed", "active"),
        ("Apache RR 310", "Racing Red", "312.2 cc", "sportbike", "Reverse-inclined DOHC · 6-speed", "active"),
        ("Ronin", "TD Dual Tone", "225.9 cc", "scrambler", "Oil-cooled Single · 5-speed", "active"),
        ("Raider 125", "Split Seat", "124.8 cc", "commuter", "Air/oil-cooled 3V · 5-speed", "active"),
    ]),
    ("Bajaj", "Indian performance naked, sport-touring, and commuter pioneer.", [
        ("Pulsar NS200", "Dual Channel ABS", "199.5 cc", "naked", "Liquid-cooled Triple Spark · 6-speed", "active"),
        ("Pulsar N160", "USD Dual ABS", "164.8 cc", "naked", "Oil-cooled DTS-i · 5-speed", "active"),
        ("Pulsar RS200", "Dual Channel ABS", "199.5 cc", "sportbike", "Liquid-cooled 4V · 6-speed", "active"),
        ("Dominar 400", "Touring", "373.3 cc", "sport_tourer", "Liquid-cooled DOHC · 6-speed", "active"),
        ("Pulsar 125", "Carbon Fibre Split", "124.4 cc", "commuter", "Air-cooled DTS-i · 5-speed", "active"),
    ]),
    ("Honda", "Global motorcycle manufacturer known for refinement and reliability.", [
        ("CB350RS", "New Hue", "348.4 cc", "roadster", "Air-cooled Single · 5-speed", "active"),
        ("H'ness CB350", "DLX Pro", "348.4 cc", "cruiser", "Air-cooled Single · 5-speed", "active"),
        ("CBR650R", "E-Clutch", "649 cc", "sportbike", "Inline-4 DOHC · 6-speed", "active"),
        ("NX500", "Pearl White", "471 cc", "adventure", "Parallel-twin · 6-speed", "active"),
        ("Africa Twin", "CRF1100L DCT", "1084 cc", "adventure", "Parallel-twin · 6-speed DCT", "active"),
    ]),
    ("Hero MotoCorp", "World's largest two-wheeler manufacturer based in India.", [
        ("Xpulse 200 4V", "Pro Rally", "199.6 cc", "dual_sport", "Oil-cooled 4V · 5-speed", "active"),
        ("Xtreme 160R 4V", "Connected", "163.2 cc", "naked", "Oil-cooled 4V · 5-speed", "active"),
        ("Karizma XMR", "Iconic Yellow", "210 cc", "sportbike", "Liquid-cooled DOHC · 6-speed", "active"),
        ("Mavrick 440", "Top Alloy", "440 cc", "roadster", "Air/oil-cooled · 6-speed", "active"),
        ("Splendor Plus", "XTEC", "97.2 cc", "commuter", "Air-cooled OHC · 4-speed", "active"),
    ]),
    ("Suzuki", "Japanese superbike, sport-touring, and adventure brand.", [
        ("Hayabusa", "Gen-3", "1340 cc", "hypersport", "Inline-4 DOHC · 6-speed QS", "active"),
        ("V-Strom 800DE", "Champion Yellow", "776 cc", "adventure", "Parallel-twin · 6-speed QS", "active"),
        ("V-Strom SX 250", "Pearl Blaze Orange", "249 cc", "adventure", "Oil-cooled SOCS · 6-speed", "active"),
        ("Gixxer SF 250", "MotoGP Edition", "249 cc", "sportbike", "Oil-cooled SOCS · 6-speed", "active"),
        ("GSX-S1000GT", "Triton Blue", "999 cc", "sport_tourer", "Inline-4 K5-derived · 6-speed", "active"),
    ]),
    ("Kawasaki", "Japanese high-performance Ninja and Z-series motorcycle maker.", [
        ("Ninja ZX-10R", "KRT Edition", "998 cc", "superbike", "Inline-4 DOHC · 6-speed KQS", "active"),
        ("Ninja ZX-6R", "636 Supersport", "636 cc", "sportbike", "Inline-4 DOHC · 6-speed KQS", "active"),
        ("Z900", "Sugomi", "948 cc", "naked", "Inline-4 DOHC · 6-speed", "active"),
        ("Ninja 500", "Standard", "451 cc", "sportbike", "Parallel-twin · 6-speed", "active"),
        ("Versys 650", "Tourer", "649 cc", "adventure", "Parallel-twin · 6-speed", "active"),
    ]),
    ("BMW Motorrad", "German premium superbike, GS adventure, and heritage brand.", [
        ("S 1000 RR", "Pro M Sport", "999 cc", "superbike", "ShiftCam Inline-4 · 6-speed", "active"),
        ("R 1300 GS", "Trophy", "1300 cc", "adventure", "ShiftCam Boxer · 6-speed", "active"),
        ("F 900 XR", "Pro", "895 cc", "sport_tourer", "Parallel-twin · 6-speed", "active"),
        ("G 310 RR", "Style Sport", "312 cc", "sportbike", "Liquid-cooled Single · 6-speed", "active"),
        ("R nineT", "Scrambler", "1170 cc", "heritage", "Air/oil Boxer Twin · 6-speed", "active"),
    ]),
    ("Triumph", "British heritage roadster, triple, and Tiger adventure brand.", [
        ("Street Triple 765", "RS", "765 cc", "naked", "Inline-3 DOHC · 6-speed QS", "active"),
        ("Speed 400", "TR-Series", "398 cc", "roadster", "Liquid-cooled Single · 6-speed", "active"),
        ("Scrambler 400 X", "Dual-Sport", "398 cc", "scrambler", "Liquid-cooled Single · 6-speed", "active"),
        ("Trident 660", "Roadster", "660 cc", "naked", "Inline-3 DOHC · 6-speed", "active"),
        ("Tiger 900", "Rally Pro", "888 cc", "adventure", "T-Plane Triple · 6-speed", "active"),
    ]),
    ("Aprilia", "Italian racing heritage V4 superbike and twin-sport manufacturer.", [
        ("RSV4 Factory", "1100 Ultra Dark", "1099 cc", "superbike", "65-deg V4 · 6-speed AQS", "active"),
        ("RS 457", "Racing Stripes", "457 cc", "sportbike", "Parallel-twin DOHC · 6-speed", "active"),
        ("Tuono 660", "Factory", "659 cc", "naked", "Parallel-twin · 6-speed AQS", "active"),
        ("RS 660", "Apex Black", "659 cc", "sportbike", "Parallel-twin · 6-speed AQS", "active"),
        ("Tuareg 660", "Evocative Rally", "659 cc", "adventure", "Parallel-twin · 6-speed AQS", "active"),
    ]),
    ("Jawa", "Classic Czech-origin retro motorcycle brand revived in India.", [
        ("Jawa 42", "Dual Channel", "294.7 cc", "roadster", "Liquid-cooled Single · 6-speed", "active"),
        ("Jawa 42 Bobber", "Moonstone White", "334 cc", "bobber", "Liquid-cooled Single · 6-speed", "active"),
        ("Jawa 350", "Mystique Orange", "334 cc", "cruiser", "Liquid-cooled Single · 6-speed", "active"),
        ("Perak", "Matte Black", "334 cc", "bobber", "Liquid-cooled Single · 6-speed", "active"),
        ("Jawa 42 FJ", "Deep Black Matte", "334 cc", "roadster", "Alpha2 Single · 6-speed", "active"),
    ]),
    ("Yezdi", "Classic Indian adventure, scrambler, and roadster marquee.", [
        ("Roadster", "Smoke Grey", "334 cc", "cruiser", "Liquid-cooled Single · 6-speed", "active"),
        ("Scrambler", "Mean Green", "334 cc", "scrambler", "Liquid-cooled Single · 6-speed", "active"),
        ("Adventure", "Tornado Black", "334 cc", "adventure", "Alpha2 Liquid-cooled · 6-speed", "active"),
        ("Roadking", "Classic Reference", "248.5 cc", "classic", "Twin-exhaust heritage model", "discontinued_reference"),
        ("CL-II", "Classic Reference", "248.5 cc", "classic", "Air-cooled heritage 2-stroke", "discontinued_reference"),
    ]),
    ("Harley-Davidson", "Iconic American cruiser, roadster, and touring manufacturer.", [
        ("X440", "S Denim", "440 cc", "roadster", "Air/oil-cooled Single · 6-speed", "active"),
        ("Nightster", "Special", "975 cc", "cruiser", "Revolution Max 975T · 6-speed", "active"),
        ("Sportster S", "Vivid Black", "1252 cc", "cruiser", "Revolution Max 1250T · 6-speed", "active"),
        ("Fat Boy 114", "Chrome", "1868 cc", "cruiser", "Milwaukee-Eight 114 · 6-speed", "active"),
        ("Street Glide", "Touring", "1923 cc", "touring", "Milwaukee-Eight 117 · 6-speed", "active"),
    ]),
]

# Reuse our 10 genuine photorealistic transparent cutouts where the model matches accurately!
EXISTING_REAL_CUTOUTS = {
    ("Royal Enfield", "Classic 350"): ROOT / "data/uploads/processed/bikes/royal-enfield-classic-350.webp",
    ("Royal Enfield", "Himalayan 450"): ROOT / "data/uploads/processed/bikes/royal-enfield-himalayan-450.webp",
    ("KTM", "Duke 200"): ROOT / "data/uploads/processed/bikes/ktm-200-duke.webp",
    ("KTM", "Duke 250"): ROOT / "data/uploads/processed/bikes/ktm-250-duke.webp",
    ("KTM", "Duke 390"): ROOT / "data/uploads/processed/bikes/ktm-390-duke.webp",
    ("KTM", "RC 390"): ROOT / "data/uploads/processed/bikes/ktm-rc-390.webp",
    ("Triumph", "Street Triple 765"): ROOT / "data/uploads/processed/bikes/triumph-street-triple-765.webp",
    ("Yamaha", "R15 V4"): ROOT / "data/uploads/processed/bikes/yamaha-yzf-r15m.webp",
}

COMPANIES_DATA = [
    ("motospare-india", "MotoSpare India", "Motorcycle spare parts and accessories",
     "Dedicated two-wheeler spare parts supplier (demo academic identity).",
     "Unit 14, Bhosari MIDC Industrial Estate, Pune 411026, Maharashtra",
     "motospare.demo@autosphere.local | ***-***-3101",
     "data/uploads/parts_companies/motospare_india/motospare-india.webp", [
         ("Sintered Front Brake Pads", "brakes", "Bike", "KTM", "Duke 390", "OEM", 1850, 26),
         ("O-Ring Chain & Sprocket Kit", "transmission", "Bike", "Royal Enfield", "Classic 350", "OEM", 3450, 18),
         ("Friction Clutch Plate Set (6-Pc)", "engine", "Bike", "KTM", "Duke 200", "OEM", 2150, 22),
         ("High-Flow Cotton Air Filter", "engine", "Bike", "Yamaha", "R15 V4", "Aftermarket", 2950, 14),
         ("Cartridge Oil Filter (2-Pack)", "engine", "Bike", "Royal Enfield", "Himalayan 450", "OEM", 680, 42),
         ("Iridium Spark Plug CR9EIA-9", "electrical", "Bike", "TVS", "Apache RR 310", "OEM", 820, 50),
         ("CNC Adjustable Brake Lever", "brakes", "Bike", "Bajaj", "Dominar 400", "Aftermarket", 1490, 19),
         ("Wide-View Motorcycle Mirror Pair", "accessories", "Bike", "Honda", "CB350RS", "Aftermarket", 1180, 31),
     ]),
    ("autotech-components", "AutoTech Components", "Electrical and electronic automotive components",
     "Specialist in batteries, lighting, sensors, harnesses, and ignition (demo academic identity).",
     "No. 88, Peenya 2nd Stage Electronics Park, Bengaluru 560058, Karnataka",
     "autotech.demo@autosphere.local | ***-***-3102",
     "data/uploads/parts_companies/autotech_components/autotech-components.webp", [
         ("AGM Sealed Battery (12V 9Ah)", "electrical", "Bike", "KTM", "Duke 390", "OEM", 2350, 20),
         ("LED Projector Headlight Assembly", "electrical", "Bike", "Royal Enfield", "Hunter 350", "Aftermarket", 4250, 12),
         ("Sequential LED Turn Indicators (4-Pc)", "electrical", "Bike", "Yamaha", "MT-15", "Aftermarket", 1290, 38),
         ("OEM Main Wiring Harness Kit", "electrical", "Bike", "Yamaha", "R15 V4", "OEM", 2890, 9),
         ("High-Output Ignition Coil Unit", "electrical", "Bike", "Bajaj", "Pulsar NS200", "Used", 950, 7),
         ("Heated O2 Lambda Exhaust Sensor", "electrical", "Bike", "BMW Motorrad", "G 310 RR", "Aftermarket", 3180, 14),
         ("Starter & Headlight Relay Pack", "electrical", "Bike", "TVS", "Apache RTR 200 4V", "OEM", 540, 60),
         ("Electric Starter Motor Assembly", "electrical", "Bike", "Hero MotoCorp", "Xpulse 200 4V", "OEM", 3400, 11),
     ]),
    ("gearworks-automotive", "GearWorks Automotive", "Transmission and drivetrain components",
     "Precision clutch, gearbox, bearing, and drivetrain supplier (demo academic identity).",
     "Plot 22, Ambattur Industrial Estate, Chennai 600058, Tamil Nadu",
     "gearworks.demo@autosphere.local | ***-***-3103",
     "data/uploads/parts_companies/gearworks_automotive/gearworks-automotive.webp", [
         ("Assist & Slipper Clutch Assembly", "transmission", "Bike", "KTM", "Duke 390", "OEM", 6950, 8),
         ("6-Speed Input/Output Gear Set", "transmission", "Bike", "Kawasaki", "Ninja 500", "Used", 9800, 4),
         ("Sealed Deep-Groove Wheel Bearings", "transmission", "Bike", "Royal Enfield", "Meteor 350", "OEM", 980, 35),
         ("520 Gold X-Ring Drive Chain", "transmission", "Bike", "Triumph", "Speed 400", "Aftermarket", 4150, 16),
         ("Hardened Steel Sprocket Pair (14T/45T)", "transmission", "Bike", "Suzuki", "Gixxer SF 250", "Aftermarket", 2190, 24),
         ("CNC Gear Shift Lever Linkage", "transmission", "Bike", "Aprilia", "RS 457", "Aftermarket", 1680, 21),
         ("Complete Transmission Overhaul Kit", "transmission", "Bike", "Bajaj", "Pulsar RS200", "OEM", 5400, 6),
         ("Rear Hub Cush Drive & Damper Kit", "transmission", "Bike", "Honda", "CBR650R", "OEM", 2450, 13),
     ]),
    ("primeauto-spares", "PrimeAuto Spares", "General automotive replacement parts",
     "Multi-brand filters, brakes, suspension, and cooling parts (demo academic identity).",
     "B-107, Opera House Auto Market, Mumbai 400004, Maharashtra",
     "primeauto.demo@autosphere.local | ***-***-3104",
     "data/uploads/parts_companies/primeauto_spares/primeauto-spares.webp", [
         ("Engine Intake Air Filter Element", "engine", "Car", "Honda", "City", "OEM", 1150, 30),
         ("Spin-On Synthetic Oil Filter", "engine", "Car", "Mahindra", "XUV700", "Aftermarket", 490, 58),
         ("Ventilated Front Brake Disc Rotor", "brakes", "Car", "BMW", "330i", "OEM", 9400, 10),
         ("USD Fork Oil Seal & Dust Wiper Kit", "suspension", "Bike", "KTM", "Duke 250", "OEM", 1320, 27),
         ("Gas-Charged Rear Shock Absorber Pair", "suspension", "Bike", "Royal Enfield", "Bullet 350", "Aftermarket", 4650, 15),
         ("Aluminum Engine Coolant Radiator", "engine", "Bike", "KTM", "RC 390", "OEM", 6200, 7),
         ("Thermostat & Cooling Fan Switch", "engine", "Bike", "Kawasaki", "Z900", "Aftermarket", 1590, 18),
         ("Inline High-Pressure Fuel Filter", "engine", "Bike", "Triumph", "Scrambler 400 X", "OEM", 790, 34),
     ]),
    ("ridex-parts-accessories", "RideX Parts & Accessories", "Motorcycle accessories and performance components",
     "Touring ergonomics, protection, exhaust, and styling parts (demo academic identity).",
     "4-2-91, Ramkote Auto Hub, Koti, Hyderabad 500001, Telangana",
     "ridex.demo@autosphere.local | ***-***-3105",
     "data/uploads/parts_companies/ridex_parts_accessories/ridex-parts-accessories.webp", [
         ("28mm Tapered Touring Fat-Bar Handlebar", "accessories", "Bike", "Royal Enfield", "Himalayan 450", "Aftermarket", 2790, 19),
         ("CNC Billet Bar-End Side Mirrors", "accessories", "Bike", "Triumph", "Speed 400", "Aftermarket", 2150, 26),
         ("Carbon Exhaust Heat Shield & DB Killer", "accessories", "Bike", "Kawasaki", "Z900", "Aftermarket", 3400, 14),
         ("Tubular Engine Crash Guard Kit", "accessories", "Bike", "Jawa", "42 Bobber", "Aftermarket", 3850, 17),
         ("Quilted Waterproof Touring Seat Cover", "accessories", "Bike", "Yezdi", "Adventure", "Aftermarket", 1450, 29),
         ("Rearset CNC Aluminum Foot Pegs", "accessories", "Bike", "Yamaha", "R3", "Aftermarket", 2890, 12),
         ("Smoked Double-Bubble Aero Visor", "accessories", "Bike", "TVS", "Apache RR 310", "Aftermarket", 1980, 23),
         ("Delrin Frame Slider & Radiator Guard", "accessories", "Bike", "Aprilia", "RS 457", "Aftermarket", 3950, 20),
     ]),
]


def slug_under(text: str) -> str:
    return re.sub(r"[^a-zA-Z0-9]+", "_", text.strip()).strip("_").lower()


def slug_dash(text: str) -> str:
    return re.sub(r"[^a-zA-Z0-9]+", "-", text.strip()).strip("-").lower()


def get_font(size: int, bold: bool = False):
    for p in [
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
    ]:
        if Path(p).is_file():
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                continue
    return ImageFont.load_default()


def make_transparent_card(title: str, subtitle: str, badge: str, footer: str, accent: tuple[int, int, int], size=(1200, 900)) -> Image.Image:
    w, h = size
    # Genuine transparent RGBA canvas with floating frosted dark-friendly card frame (zero black/white background box!)
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([60, 110, w - 60, h - 110], radius=36, fill=(24, 31, 44, 215), outline=accent + (240,), width=5)
    d.rounded_rectangle([108, 168, 520, 224], radius=24, fill=accent + (255,))
    d.text((136, 181), badge.upper(), font=get_font(24, True), fill=(255, 255, 255, 255))
    d.text((108, 290), title, font=get_font(62, True), fill=(255, 255, 255, 255))
    d.text((108, 385), subtitle, font=get_font(34, False), fill=(208, 218, 236, 255))
    d.line([(108, h - 255), (w - 108, h - 255)], fill=(255, 255, 255, 45), width=2)
    d.text((108, h - 220), footer, font=get_font(26, False), fill=accent + (255,))
    return img


def has_alpha_transparency(img_path: Path) -> tuple[int, int, int]:
    im = Image.open(img_path)
    w, h = im.size
    arr = np.array(im.convert("RGBA"))
    has_t = 1 if (im.mode == "RGBA" and bool((arr[:, :, 3] < 10).any())) else 0
    return w, h, has_t


def main() -> None:
    settings = load_settings()
    run_migrations(settings)
    conn = sqlite3.connect(str(settings.database_path))
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")

    # 1. Seed 15 bike brands x 5 models = 75 bike models
    total_models = 0
    real_cutouts = 0
    for b_idx, (b_name, b_desc, models) in enumerate(BIKE_BRANDS_DATA):
        b_slug = slug_under(b_name)
        conn.execute(
            """INSERT INTO bike_brands(name, slug, description, is_active)
               VALUES (?, ?, ?, 1)
               ON CONFLICT(name) DO UPDATE SET description = excluded.description""",
            (b_name, b_slug, b_desc),
        )
        brand_id = conn.execute("SELECT id FROM bike_brands WHERE name = ?", (b_name,)).fetchone()["id"]
        b_folder = BIKES_DIR / (b_slug if b_slug in {"royal_enfield", "ktm", "yamaha", "tvs"} else f"other_brands/{b_slug}")
        b_folder.mkdir(parents=True, exist_ok=True)

        palette = [(238, 102, 34), (36, 152, 232), (160, 110, 232), (42, 178, 118), (224, 68, 86)]
        accent = palette[b_idx % len(palette)]

        for m_name, variant, cc, cat, specs, status in models:
            fname = f"{slug_dash(b_name)}-{slug_dash(m_name)}.webp"
            out_path = b_folder / fname
            rel_path = str(out_path.relative_to(ROOT)).replace("\\", "/")

            real_src = EXISTING_REAL_CUTOUTS.get((b_name, m_name))
            if real_src and real_src.is_file():
                im = Image.open(real_src).convert("RGBA")
                im.save(out_path, "WEBP", quality=92, method=4)
                real_cutouts += 1
            elif not out_path.is_file():
                card = make_transparent_card(
                    m_name,
                    f"{b_name}  •  {variant}",
                    f"{cc}  •  {cat.replace('_', ' ')}",
                    f"{specs}  •  Status: {status}",
                    accent,
                    (1200, 900),
                )
                card.save(out_path, "WEBP", quality=90, method=4)

            w, h, has_t = has_alpha_transparency(out_path)
            conn.execute(
                """INSERT INTO bike_models(
                       brand_id, model_name, variant, engine_capacity, category, specifications,
                       status, image_path, image_width, image_height, has_transparency, is_active
                   ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
                   ON CONFLICT(brand_id, model_name) DO UPDATE SET
                       image_path = excluded.image_path,
                       image_width = excluded.image_width,
                       image_height = excluded.image_height,
                       has_transparency = excluded.has_transparency,
                       specifications = excluded.specifications,
                       status = excluded.status""",
                (brand_id, m_name, variant, cc, cat, specs, status, rel_path, w, h, has_t),
            )
            total_models += 1

    # 2. Seed 5 parts companies x 8 products = 40 parts products
    total_products = 0
    for c_slug, c_name, spec, desc, addr, contact, logo_rel, products in COMPANIES_DATA:
        user_row = conn.execute("SELECT id FROM users WHERE full_name = ? LIMIT 1", (c_name,)).fetchone()
        uid = user_row["id"] if user_row else None
        conn.execute(
            """INSERT INTO parts_companies(
                   user_id, company_name, slug, description, specialization, address, contact, logo_path, is_active
               ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
               ON CONFLICT(company_name) DO UPDATE SET
                   user_id = excluded.user_id,
                   description = excluded.description,
                   specialization = excluded.specialization,
                   logo_path = excluded.logo_path""",
            (uid, c_name, c_slug, desc, spec, addr, contact, logo_rel),
        )
        comp_id = conn.execute("SELECT id FROM parts_companies WHERE company_name = ?", (c_name,)).fetchone()["id"]
        zone_colors = {
            "brakes": (224, 68, 56),
            "engine": (196, 72, 82),
            "electrical": (36, 152, 232),
            "transmission": (152, 108, 228),
            "suspension": (232, 162, 32),
            "accessories": (42, 178, 118),
        }
        for p_name, cat, vtype, cbrand, cmodel, ptype, price, qty in products:
            p_dir = PARTS_DIR / cat
            p_dir.mkdir(parents=True, exist_ok=True)
            fname = f"{slug_dash(c_slug)}-{slug_dash(p_name)}.webp"
            out_path = p_dir / fname
            rel_path = str(out_path.relative_to(ROOT)).replace("\\", "/")
            if not out_path.is_file():
                card = make_transparent_card(
                    p_name,
                    f"{c_name}  •  {ptype}",
                    f"{cat}  •  {vtype}",
                    f"Fits: {cbrand} {cmodel}  •  ₹{price:,}  •  Stock: {qty}",
                    zone_colors.get(cat, (64, 128, 220)),
                    (1200, 900),
                )
                card.save(out_path, "WEBP", quality=90, method=4)

            conn.execute(
                """INSERT INTO parts_products(
                       company_id, product_name, category, description, vehicle_type,
                       compatible_brand, compatible_model, product_type, price, stock_quantity, image_path, is_active
                   ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
                   ON CONFLICT(company_id, product_name) DO UPDATE SET
                       image_path = excluded.image_path,
                       price = excluded.price,
                       stock_quantity = excluded.stock_quantity""",
                (comp_id, p_name, cat, f"{p_name} supplied by {c_name} ({ptype}).", vtype, cbrand, cmodel, ptype, float(price), qty, rel_path),
            )
            total_products += 1

    conn.commit()
    print(f"SEED COMPLETE: {len(BIKE_BRANDS_DATA)} brands, {total_models} bike models ({real_cutouts} real transparent cutouts), {len(COMPANIES_DATA)} companies, {total_products} parts products.")
    conn.close()


if __name__ == "__main__":
    main()
