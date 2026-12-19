"""Tests for authentication, password hashing, RBAC boundaries, and private document access control."""

from __future__ import annotations

import unittest

from app.db import db_transaction, get_connection, utc_now_iso
from app.security import hash_password
from tests.asgi_client import ASGITestClient, make_test_env, tiny_png_bytes


class AuthRbacTests(unittest.TestCase):
    def setUp(self) -> None:
        self.td, self.settings, self.app = make_test_env()

    def tearDown(self) -> None:
        self.td.cleanup()

    def _create_admin(self, email: str = "admin@test.local", pw: str = "AdminPass!123") -> ASGITestClient:
        now = utc_now_iso()
        with db_transaction(self.settings.database_path) as conn:
            cur = conn.execute(
                "INSERT INTO users(email, full_name, password_hash, is_active, created_at, updated_at) VALUES (?, 'Admin Test', ?, 1, ?, ?)",
                (email, hash_password(pw), now, now),
            )
            conn.execute("INSERT INTO user_roles(user_id, role, created_at) VALUES (?, 'admin', ?)", (cur.lastrowid, now))
        c = ASGITestClient(self.app)
        res = c.post("/api/auth/login", json_body={"email": email, "password": pw})
        self.assertEqual(res.status_code, 200)
        return c

    def test_register_hashes_password_and_blocks_self_admin(self) -> None:
        client = ASGITestClient(self.app)
        bad = client.post(
            "/api/auth/register",
            json_body={"email": "x@test.local", "full_name": "Evil", "password": "Password!123", "role": "admin"},
        )
        self.assertEqual(bad.status_code, 422)

        ok = client.post(
            "/api/auth/register",
            json_body={"email": "buyer@test.local", "full_name": "Buyer One", "password": "Password!123", "role": "customer"},
        )
        self.assertEqual(ok.status_code, 201)

        conn = get_connection(self.settings.database_path)
        row = conn.execute("SELECT password_hash FROM users WHERE email = 'buyer@test.local'").fetchone()
        conn.close()
        self.assertNotEqual(row["password_hash"], "Password!123")
        self.assertTrue(row["password_hash"].startswith("$2"))

    def test_rbac_blocks_unauthorized_endpoints(self) -> None:
        cust = ASGITestClient(self.app)
        cust.post("/api/auth/register", json_body={"email": "cust@test.local", "full_name": "Cust", "password": "Password!123", "role": "customer"})

        self.assertEqual(cust.get("/api/admin/overview").status_code, 403)
        self.assertEqual(
            cust.post(
                "/api/listings",
                json_body={
                    "category": "bike", "make": "TVS", "model": "Apache RTR 200", "year": 2021,
                    "fuel_type": "Petrol", "transmission": "Manual", "odometer_km": 10000,
                    "city": "Pune", "state": "MH", "asking_price": 115000,
                    "description": "Unauthorized customer listing attempt",
                },
            ).status_code,
            403,
        )
        # Non-bike category ('car') must be rejected cleanly
        self.assertEqual(
            cust.post(
                "/api/vehicle-want/preview",
                json_body={
                    "category": "car", "make": "Maruti Suzuki", "model": "Swift", "year": 2021,
                    "odometer_km": 20000, "asking_price": 500000, "location": "Pune",
                },
            ).status_code,
            422,
        )
        self.assertEqual(
            cust.post(
                "/api/parts/listings",
                json_body={
                    "name": "Brake Pad", "category": "Brakes", "brand": "Bosch", "price": 1000,
                    "warranty_terms": "6m", "return_terms": "7d", "location": "Pune",
                },
            ).status_code,
            403,
        )

    def test_private_documents_never_exposed_publicly(self) -> None:
        seller = ASGITestClient(self.app)
        seller.post("/api/auth/register", json_body={"email": "sel@test.local", "full_name": "Seller", "password": "Password!123", "role": "individual_seller"})

        png = tiny_png_bytes()
        pub_up = seller.post("/api/files/upload", files={"file": ("bike.png", png, "image/png")}, form_data={"visibility": "public_listing"})
        priv_up = seller.post("/api/files/upload", files={"file": ("rc.png", png, "image/png")}, form_data={"visibility": "private_doc"})
        self.assertEqual(pub_up.status_code, 201)
        self.assertEqual(priv_up.status_code, 201)
        pub_id = pub_up.json()["file"]["id"]
        priv_id = priv_up.json()["file"]["id"]

        lst = seller.post(
            "/api/listings",
            json_body={
                "category": "bike", "make": "Honda", "model": "CB350", "year": 2022,
                "fuel_type": "Petrol", "transmission": "Manual", "odometer_km": 11000,
                "city": "Pune", "state": "Maharashtra", "asking_price": 175000,
                "description": "Clean Honda CB350 with private RC attached.",
                "gallery_file_ids": [pub_id],
                "private_doc_file_ids": [priv_id],
            },
        )
        self.assertEqual(lst.status_code, 201)
        listing_id = lst.json()["listing"]["id"]

        # Unauthenticated cannot access either before approval, and NEVER private_doc
        anon = ASGITestClient(self.app)
        self.assertEqual(anon.get(f"/api/files/{priv_id}").status_code, 403)
        self.assertEqual(anon.get(f"/api/files/{pub_id}").status_code, 403)

        # Admin approves listing
        admin = self._create_admin()
        self.assertEqual(admin.patch(f"/api/listings/{listing_id}/moderate", json_body={"listing_state": "approved"}).status_code, 200)

        # Now public photo works anonymously, private_doc STILL blocked for anonymous & other customers, allowed for seller & admin
        self.assertEqual(anon.get(f"/api/files/{pub_id}").status_code, 200)
        self.assertEqual(anon.get(f"/api/files/{priv_id}").status_code, 403)
        self.assertEqual(seller.get(f"/api/files/{priv_id}").status_code, 200)
        self.assertEqual(admin.get(f"/api/files/{priv_id}").status_code, 200)

        # Listing detail public response must not contain private_docs
        pub_detail = anon.get(f"/api/listings/{listing_id}").json()["listing"]
        self.assertNotIn("private_docs", pub_detail)


if __name__ == "__main__":
    unittest.main()
