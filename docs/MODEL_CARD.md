# Hybrid Intelligence & Model Card (`app/services/intelligence.py`)

## 1. Indicative Used-Vehicle Valuation Estimator
- **Approach**: Hybrid transparent comparable matching + deterministic depreciation adjustments for model year (8%/yr cars, 9%/yr bikes) and odometer delta (2.5% per 10k km cars, 3.5% per 10k km bikes), clamped to `[0.65, 1.25]` with an uncertainty band (`±10%` when exact-model comparables >= 2, `±18%` on fallback).
- **Dataset Source & Licence**: Approved local platform listings plus `SYNTHETIC_REFERENCE_POINTS` (`n=15` synthetic academic reference samples constructed for prototype demonstration; zero external copyrighted scraping).
- **Evaluation**: Run `python3 scripts/evaluate_valuation_model.py` (70/30 deterministic split, `random_state=42`, leakage-free lookup inside train split only).
- **Limitations & Fallbacks**: Small synthetic dataset; does not account for regional RTO taxes, insurance claim history, flood/accident damage, or variant trim differentials unless manually inspected. Never presented as a certified valuation.

## 2. Smart Maintenance Predictor (`generate_smart_reminders`)
- **Approach**: Rule-based intervals stratified by category (`car`: 10k km / 365d oil, 15k km brakes, 10k km / 180d tyres; `bike`: 3.5k km / 120d oil/chain, 6k km brakes, 8k km filter/plug).
- **Limitations**: Manufacturer intervals vary by model and riding conditions; intended as reminder baselines only.

## 3. Listing Completeness Score (`compute_listing_completeness`)
- **Approach**: Additive 0–100 transparency rubric over filled specs, photos, admin document review state, and seller verification badges.
- **Limitations**: Explicitly measures listing documentation completeness, NEVER vehicle mechanical condition.

## 4. Assistive Part-Image Helper (`classify_part_image_assistive`)
- **Approach**: Pillow image dimensions/luminance inspection paired with optional text/filename keyword rules.
- **Limitations**: Strictly an assistive browsing cue. An image alone cannot verify OEM part number or safety-critical compatibility.
