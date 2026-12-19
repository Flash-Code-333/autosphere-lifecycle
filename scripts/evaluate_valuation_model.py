#!/usr/bin/env python3
"""
Offline evaluation script for the indicative used-vehicle valuation estimator.
Documents dataset source/limitations, performs an explicit train/test split (no leakage),
and reports MAE/MAPE on the synthetic academic prototype dataset.
"""

from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from app.services.intelligence import SYNTHETIC_REFERENCE_POINTS, _adjust_comparable_price


def evaluate() -> None:
    df = pd.DataFrame(SYNTHETIC_REFERENCE_POINTS)
    # Deterministic 70/30 split with fixed seed
    rng = np.random.default_rng(42)
    indices = np.arange(len(df))
    rng.shuffle(indices)
    split_idx = int(len(df) * 0.7)
    train_df = df.iloc[indices[:split_idx]].reset_index(drop=True)
    test_df = df.iloc[indices[split_idx:]].reset_index(drop=True)

    abs_errors: list[float] = []
    pct_errors: list[float] = []

    print("Dataset Source: SYNTHETIC_REFERENCE_POINTS (100% synthetic academic reference data)")
    print(f"Train size: {len(train_df)} | Test size: {len(test_df)}\n")

    for _, row in test_df.iterrows():
        # Strictly look up comparables ONLY inside train_df to prevent leakage
        exact = train_df[
            (train_df["category"] == row["category"])
            & (train_df["make"].str.lower() == row["make"].lower())
        ]
        pool = exact if len(exact) > 0 else train_df[train_df["category"] == row["category"]]
        preds = [
            _adjust_comparable_price(
                float(c["price"]),
                int(c["year"]),
                int(c["odometer_km"]),
                int(row["year"]),
                int(row["odometer_km"]),
                str(row["category"]),
            )
            for _, c in pool.iterrows()
        ]
        pred_median = float(np.median(preds))
        actual = float(row["price"])
        err = abs(pred_median - actual)
        ape = (err / actual) * 100.0
        abs_errors.append(err)
        pct_errors.append(ape)
        print(
            f"Test sample: {row['year']} {row['make']} {row['model']} ({row['category']}) | "
            f"Actual: INR {actual:,.0f} | Predicted Median: INR {pred_median:,.0f} | Error: {ape:.1f}%"
        )

    print(f"\nMAE (INR): {np.mean(abs_errors):,.0f}")
    print(f"MAPE (%):  {np.mean(pct_errors):.2f}%")
    print(
        "\nDisclosure: Synthetic dataset has small sample size (n=15); metric is strictly for "
        "academic algorithm verification and NOT a real-world market accuracy claim."
    )


if __name__ == "__main__":
    evaluate()
