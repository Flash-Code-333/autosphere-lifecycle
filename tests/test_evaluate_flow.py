"""Tests for Evaluate (Vehicle I Want) public preview, token matching, detail retrieval, and deletion."""

from __future__ import annotations

import unittest

from app.db import db_transaction, utc_now_iso
from app.security import hash_password
from tests.asgi_client import ASGITestClient, make_test_env


class EvaluateFlowTests(unittest.TestCase):
    def setUp(self) -> None:
        self.td, self.settings, self.app = make_test_env()

    def tearDown(self) -> None:
        self.td.cleanup()

    def test_preview_token_matching_detail_and_delete(self) -> None:
        now = utc_now_iso()
        with db_transaction(self.settings.database_path) as conn:
            adm_id = conn.execute(
                "INSERT INTO users(email, full_name, password_hash, is_active, created_at, updated_at) VALUES ('adm@t.local', 'Admin', ?, 1, ?, ?)",
                (hash_password("AdminPass!123"), now, now),
            ).lastrowid
            conn.execute("INSERT INTO user_roles(user_id, role, created_at) VALUES (?, 'admin', ?)", (adm_id, now))
            v_id = conn.execute(
                "INSERT INTO vehicles(category, make, model, variant, year, fuel_type, transmission, odometer_km, city, state, is_demo, created_by, created_at) VALUES ('bike', 'KTM', '390 Duke', 'Gen-3', 2024, 'Petrol', 'Manual', 1500, 'Bengaluru', 'Karnataka', 0, ?, ?)",
                (adm_id, now),
            ).lastrowid
            conn.execute(
                "INSERT INTO vehicle_listings(vehicle_id, seller_id, seller_type, asking_price, negotiable, description, document_review_state, listing_state, featured, is_demo, created_at, updated_at) VALUES (?, ?, 'dealer', 288000, 1, 'Clean Gen-3 390 Duke listing.', 'reviewed', 'approved', 1, 0, ?, ?)",
                (v_id, adm_id, now, now),
            )

        # Guest preview works without authentication and matches "Duke 390" against "390 Duke"
        guest = ASGITestClient(self.app)
        prev = guest.post(
            "/api/vehicle-want/preview",
            json_body={
                "category": "bike",
                "make": "KTM",
                "model": "Duke 390",
                "year": 2024,
                "odometer_km": 2000,
                "asking_price": 280000,
                "location": "Pune",
            },
        )
        self.assertEqual(prev.status_code, 200)
        self.assertFalse(prev.json()["saved"])
        self.assertEqual(prev.json()["valuation"]["confidence"], "medium")
        self.assertGreaterEqual(prev.json()["valuation"]["comparables_count"], 1)

        # Authenticated save, detail, ownership protection, and delete
        buyer = ASGITestClient(self.app)
        buyer.post("/api/auth/register", json_body={"email": "evb@t.local", "full_name": "Eval Buyer", "password": "Password!123", "role": "customer"})
        other = ASGITestClient(self.app)
        other.post("/api/auth/register", json_body={"email": "evo@t.local", "full_name": "Other User", "password": "Password!123", "role": "customer"})

        saved = buyer.post(
            "/api/vehicle-want",
            json_body={
                "category": "bike",
                "make": "KTM",
                "model": "390 Duke",
                "year": 2023,
                "odometer_km": 6000,
                "asking_price": 265000,
                "location": "Pune",
            },
        )
        self.assertEqual(saved.status_code, 201)
        req_id = saved.json()["request"]["id"]

        self.assertEqual(other.get(f"/api/vehicle-want/{req_id}").status_code, 403)
        self.assertEqual(other.request("DELETE", f"/api/vehicle-want/{req_id}").status_code, 403)

        detail = buyer.get(f"/api/vehicle-want/{req_id}")
        self.assertEqual(detail.status_code, 200)
        self.assertEqual(detail.json()["request"]["id"], req_id)

        deleted = buyer.request("DELETE", f"/api/vehicle-want/{req_id}")
        self.assertEqual(deleted.status_code, 200)
        self.assertEqual(buyer.get("/api/vehicle-want").json()["requests"], [])


if __name__ == "__main__":
    unittest.main()
