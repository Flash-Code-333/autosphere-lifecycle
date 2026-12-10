"""Hybrid intelligence services: indicative valuation, listing transparency cues, smart maintenance, and assistive part cues."""

from __future__ import annotations

import io
import sqlite3
from datetime import date, timedelta
from typing import Any, Optional

from PIL import Image

# Synthetic academic reference dataset (INR) for fallback when local platform comparables are sparse.
# Clearly disclosed in docs/MODEL_CARD.md and API responses as synthetic prototype reference data.
SYNTHETIC_REFERENCE_POINTS: list[dict[str, Any]] = [
    {"category": "car", "make": "Maruti Suzuki", "model": "Swift", "year": 2021, "odometer_km": 32000, "price": 620000},
    {"category": "car", "make": "Maruti Suzuki", "model": "Swift", "year": 2019, "odometer_km": 48000, "price": 510000},
    {"category": "car", "make": "Hyundai", "model": "i20", "year": 2020, "odometer_km": 38000, "price": 685000},
    {"category": "car", "make": "Hyundai", "model": "Creta", "year": 2021, "odometer_km": 42000, "price": 1180000},
    {"category": "car", "make": "Tata", "model": "Nexon", "year": 2022, "odometer_km": 24000, "price": 940000},
    {"category": "car", "make": "Honda", "model": "City", "year": 2019, "odometer_km": 52000, "price": 780000},
    {"category": "car", "make": "Mahindra", "model": "XUV300", "year": 2021, "odometer_km": 35000, "price": 860000},
    {"category": "car", "make": "Toyota", "model": "Innova Crysta", "year": 2018, "odometer_km": 78000, "price": 1420000},
    {"category": "bike", "make": "Royal Enfield", "model": "Classic 350", "year": 2021, "odometer_km": 14000, "price": 168000},
    {"category": "bike", "make": "Royal Enfield", "model": "Meteor 350", "year": 2022, "odometer_km": 9500, "price": 182000},
    {"category": "bike", "make": "Yamaha", "model": "R15 V4", "year": 2022, "odometer_km": 11000, "price": 156000},
    {"category": "bike", "make": "Bajaj", "model": "Pulsar NS200", "year": 2020, "odometer_km": 22000, "price": 102000},
    {"category": "bike", "make": "KTM", "model": "Duke 250", "year": 2021, "odometer_km": 16500, "price": 185000},
    {"category": "bike", "make": "Honda", "model": "CB350", "year": 2022, "odometer_km": 10500, "price": 179000},
    {"category": "bike", "make": "TVS", "model": "Apache RTR 160", "year": 2021, "odometer_km": 18000, "price": 94000},
]


def _adjust_comparable_price(
    comp_price: float,
    comp_year: int,
    comp_km: int,
    target_year: int,
    target_km: int,
    category: str,
) -> float:
    year_diff = target_year - comp_year
    annual_rate = 0.08 if category == "car" else 0.09
    adjusted = comp_price * ((1.0 + annual_rate) ** year_diff)
    km_diff = target_km - comp_km
    km_penalty_per_10k = 0.025 if category == "car" else 0.035
    km_factor = max(0.65, min(1.25, 1.0 - (km_diff / 10000.0) * km_penalty_per_10k))
    return max(15000.0, adjusted * km_factor)


def estimate_vehicle_value(
    conn: Optional[sqlite3.Connection],
    category: str,
    make: str,
    model: str,
    year: int,
    odometer_km: int,
    variant: Optional[str] = None,
    asking_price: Optional[float] = None,
) -> dict[str, Any]:
    """Produce a transparent indicative valuation range with comparable basis, missing info, and limitations."""
    today_str = date.today().isoformat()
    make_norm = make.strip().lower()
    model_norm = model.strip().lower()

    platform_rows: list[dict[str, Any]] = []
    if conn is not None:
        rows = conn.execute(
            """
            SELECT v.category, v.make, v.model, v.variant, v.year, v.odometer_km, vl.asking_price AS price,
                   vl.id AS listing_id, vl.is_demo
            FROM vehicle_listings vl
            JOIN vehicles v ON v.id = vl.vehicle_id
            WHERE vl.listing_state = 'approved' AND v.category = ?
            """,
            (category,),
        ).fetchall()
        platform_rows = [dict(r) for r in rows]

    exact_comps = [
        {**r, "source": "platform_demo" if r.get("is_demo") else "platform_listing"}
        for r in platform_rows
        if r["make"].strip().lower() == make_norm and model_norm in r["model"].strip().lower()
    ]
    synth_exact = [
        {**r, "source": "synthetic_academic_reference"}
        for r in SYNTHETIC_REFERENCE_POINTS
        if r["category"] == category and r["make"].lower() == make_norm and model_norm in r["model"].lower()
    ]

    pool = exact_comps + synth_exact
    basis_parts: list[str] = []
    confidence = "medium"

    if exact_comps:
        basis_parts.append(f"{len(exact_comps)} approved platform listing(s) for {make} {model}")
    if synth_exact:
        basis_parts.append(f"{len(synth_exact)} synthetic academic reference point(s) for {make} {model}")

    if not pool:
        # Fallback to same category & nearby year band
        confidence = "low"
        fallback_platform = [
            {**r, "source": "platform_category_fallback"}
            for r in platform_rows
            if abs(r["year"] - year) <= 4
        ]
        fallback_synth = [
            {**r, "source": "synthetic_category_fallback"}
            for r in SYNTHETIC_REFERENCE_POINTS
            if r["category"] == category and abs(r["year"] - year) <= 4
        ]
        pool = fallback_platform + fallback_synth
        if not pool:
            pool = [{**r, "source": "synthetic_category_fallback"} for r in SYNTHETIC_REFERENCE_POINTS if r["category"] == category]
        basis_parts.append(
            f"No exact {make} {model} comparables available; using {len(pool)} {category}-segment comparables (wider uncertainty)."
        )

    adjusted_prices = [
        _adjust_comparable_price(float(c["price"]), int(c["year"]), int(c["odometer_km"]), year, odometer_km, category)
        for c in pool
    ]
    sorted_adj = sorted(adjusted_prices)
    median_est = sorted_adj[len(sorted_adj) // 2]
    spread = 0.10 if confidence == "medium" and len(pool) >= 2 else 0.18
    est_low = round((median_est * (1.0 - spread)) / 1000.0) * 1000.0
    est_high = round((median_est * (1.0 + spread)) / 1000.0) * 1000.0

    missing_info: list[str] = []
    if not variant or not variant.strip():
        missing_info.append("Exact variant/trim level not specified (affects equipment and resale band).")
    missing_info.append("Physical mechanical condition, service record verification, and accident history not yet inspected.")
    missing_info.append("RC / insurance validity and local regional demand adjustments are unverified.")

    asking_assessment = None
    if asking_price is not None and asking_price > 0:
        if asking_price < est_low:
            asking_assessment = "Below indicative range — verify documents and arrange a PPI before committing."
        elif asking_price <= est_high:
            asking_assessment = "Within indicative comparable range — inspection findings should guide final negotiation."
        else:
            asking_assessment = "Above indicative comparable range — negotiate based on condition and verified service history."

    return {
        "estimate_low": est_low,
        "estimate_high": est_high,
        "estimate_date": today_str,
        "confidence": confidence,
        "data_basis": "; ".join(basis_parts),
        "comparables_count": len(pool),
        "comparables": [
            {
                "make": c["make"],
                "model": c["model"],
                "year": c["year"],
                "odometer_km": c["odometer_km"],
                "price": c["price"],
                "source": c["source"],
                "listing_id": c.get("listing_id"),
            }
            for c in pool[:5]
        ],
        "missing_info": missing_info,
        "asking_assessment": asking_assessment,
        "limitations": (
            "INDICATIVE ESTIMATE ONLY (Academic Prototype): Derived from rule-adjusted prototype comparables "
            "and synthetic reference points. This is NOT a certified appraisal, does NOT guarantee mechanical condition, "
            "and excludes hidden defects, regional taxes, or ownership disputes."
        ),
    }


def compute_listing_completeness(
    vehicle: dict[str, Any],
    listing: dict[str, Any],
    photo_count: int,
    verified_badges: list[str],
) -> dict[str, Any]:
    """Explainable listing transparency score (explicitly NOT a vehicle condition score)."""
    score = 0
    factors: list[str] = []
    if vehicle.get("variant"):
        score += 15
        factors.append("Variant specified (+15)")
    if vehicle.get("engine_spec"):
        score += 10
        factors.append("Engine specification provided (+10)")
    if vehicle.get("reg_prefix_masked"):
        score += 10
        factors.append("Masked registration state prefix provided (+10)")
    if len(listing.get("description", "")) >= 40:
        score += 15
        factors.append("Detailed seller description (+15)")
    if photo_count >= 1:
        pts = min(25, photo_count * 10)
        score += pts
        factors.append(f"{photo_count} listing photo(s) (+{pts})")
    if listing.get("document_review_state") == "reviewed":
        score += 15
        factors.append("Vehicle documents reviewed by admin (+15)")
    if verified_badges:
        score += 10
        factors.append(f"Seller verification badge(s): {', '.join(verified_badges)} (+10)")

    return {
        "completeness_score": min(100, score),
        "factors": factors,
        "disclaimer": "Transparency indicator reflecting listing detail completeness only — not mechanical condition.",
    }


def generate_smart_reminders(category: str, current_odometer: int, today: Optional[date] = None) -> list[dict[str, Any]]:
    """Rule-based predictive maintenance baseline by vehicle category and odometer."""
    ref_day = today or date.today()
    rules = (
        [
            {"title": "Engine Oil & Oil Filter Service", "category": "engine", "interval_km": 10000, "interval_days": 365},
            {"title": "Brake Pad & Fluid Inspection", "category": "brakes", "interval_km": 15000, "interval_days": 365},
            {"title": "Wheel Alignment & Tyre Rotation", "category": "tyres", "interval_km": 10000, "interval_days": 180},
            {"title": "Annual Insurance & PUC Check", "category": "documents", "interval_km": None, "interval_days": 365},
        ]
        if category == "car"
        else [
            {"title": "Engine Oil & Chain Lubrication Service", "category": "engine", "interval_km": 3500, "interval_days": 120},
            {"title": "Brake Shoe / Pad & Cable Inspection", "category": "brakes", "interval_km": 6000, "interval_days": 180},
            {"title": "Air Filter & Spark Plug Check", "category": "filters", "interval_km": 8000, "interval_days": 240},
            {"title": "Annual Insurance & PUC Check", "category": "documents", "interval_km": None, "interval_days": 365},
        ]
    )
    out: list[dict[str, Any]] = []
    for r in rules:
        due_odo = None
        status = "upcoming"
        if r["interval_km"]:
            step = r["interval_km"]
            due_odo = ((current_odometer // step) + 1) * step
            remaining = due_odo - current_odometer
            if remaining <= int(step * 0.15):
                status = "due_soon"
        due_dt = (ref_day + timedelta(days=r["interval_days"])).isoformat()
        out.append(
            {
                "title": r["title"],
                "category": r["category"],
                "due_date": due_dt,
                "due_odometer": due_odo,
                "interval_km": r["interval_km"],
                "interval_days": r["interval_days"],
                "status": status,
                "source": "smart_rule",
            }
        )
    return out


def classify_part_image_assistive(image_bytes: bytes, filename: str, hint_text: str = "") -> dict[str, Any]:
    """
    Lightweight assistive part-category suggestion from uploaded image cues and filename/notes.
    Explicitly NOT an authoritative compatibility classifier.
    """
    with Image.open(io.BytesIO(image_bytes)) as img:
        rgb = img.convert("RGB")
        width, height = rgb.size
        small = rgb.resize((32, 32))
        pixels = list(small.get_flattened_data() if hasattr(small, "get_flattened_data") else small.getdata())

    avg_r = sum(p[0] for p in pixels) / len(pixels)
    avg_g = sum(p[1] for p in pixels) / len(pixels)
    avg_b = sum(p[2] for p in pixels) / len(pixels)
    brightness = (avg_r + avg_g + avg_b) / 3.0
    aspect = round(width / max(1, height), 2)

    combined = f"{filename} {hint_text}".lower()
    candidates: list[dict[str, Any]] = []

    keyword_map = [
        (("brake", "pad", "disc", "rotor", "caliper"), "Brakes", "brakes", "Brake Pads / Rotor Assembly"),
        (("filter", "oil", "air", "cabin"), "Filters & Fluids", "filters_fluids", "Air / Oil / Cabin Filter"),
        (("plug", "battery", "bulb", "headlight", "sensor", "relay"), "Electrical", "electrical", "Battery / Lighting / Sensor"),
        (("clutch", "chain", "sprocket", "gear"), "Transmission", "transmission", "Clutch / Drive Chain Kit"),
        (("shock", "strut", "fork", "arm", "tie"), "Suspension", "suspension", "Shock Absorber / Strut"),
        (("bumper", "mirror", "fender", "panel"), "Body & Exterior", "body", "Mirror / Body Panel"),
    ]
    for kws, cat, zone, label in keyword_map:
        if any(k in combined for k in kws):
            candidates.append({"suggested_category": cat, "system_zone": zone, "label": label, "confidence_note": "Keyword + visual cue match (unverified)"})

    if not candidates:
        if brightness < 85:
            candidates.append({"suggested_category": "Brakes", "system_zone": "brakes", "label": "Dark metallic / friction component (e.g., brake pad or mount)", "confidence_note": "Low-luminance visual heuristic"})
            candidates.append({"suggested_category": "Transmission", "system_zone": "transmission", "label": "Drive / clutch hardware", "confidence_note": "Secondary visual heuristic"})
        elif aspect > 1.4 or aspect < 0.7:
            candidates.append({"suggested_category": "Suspension", "system_zone": "suspension", "label": "Elongated strut, blade, or linkage component", "confidence_note": "Aspect-ratio heuristic"})
            candidates.append({"suggested_category": "Filters & Fluids", "system_zone": "filters_fluids", "label": "Filter cartridge or fluid bottle", "confidence_note": "Secondary heuristic"})
        else:
            candidates.append({"suggested_category": "Filters & Fluids", "system_zone": "filters_fluids", "label": "Service filter or housing component", "confidence_note": "General visual heuristic"})
            candidates.append({"suggested_category": "Electrical", "system_zone": "electrical", "label": "Electrical module, lamp, or battery unit", "confidence_note": "Secondary heuristic"})

    return {
        "image_summary": {"width": width, "height": height, "aspect_ratio": aspect, "mean_brightness": round(brightness, 1)},
        "suggestions": candidates,
        "fitment_label": "Possible match — verify before purchase",
        "disclaimer": (
            "ASSISTIVE SUGGESTION ONLY: An image-based cue cannot confirm vehicle fitment, OEM part number, "
            "or safety-critical compatibility. Always verify OEM code and vehicle specs before ordering."
        ),
    }
