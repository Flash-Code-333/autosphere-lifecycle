"""Security, file validation, messaging privacy, simulated masked calling, and moderation tests."""

from __future__ import annotations

import unittest

from tests.asgi_client import ASGITestClient, make_test_env


class SecurityAndCommsTests(unittest.TestCase):
    def setUp(self) -> None:
        self.td, self.settings, self.app = make_test_env()

    def tearDown(self) -> None:
        self.td.cleanup()

    def test_rejects_spoofed_magic_bytes_upload(self) -> None:
        user = ASGITestClient(self.app)
        user.post("/api/auth/register", json_body={"email": "u1@t.local", "full_name": "U1", "password": "Password!123", "role": "customer"})
        bad = user.post(
            "/api/files/upload",
            files={"file": ("evil.png", b"#!/bin/sh\nrm -rf /\n", "image/png")},
            form_data={"visibility": "public_listing"},
        )
        self.assertEqual(bad.status_code, 400)

    def test_messaging_privacy_simulated_call_and_block(self) -> None:
        a = ASGITestClient(self.app)
        a.post("/api/auth/register", json_body={"email": "a@t.local", "full_name": "User A", "password": "Password!123", "role": "customer", "phone": "9876543210"})
        b = ASGITestClient(self.app)
        b_id = b.post("/api/auth/register", json_body={"email": "b@t.local", "full_name": "User B", "password": "Password!123", "role": "individual_seller", "phone": "9123456789"}).json()["user"]["id"]
        c = ASGITestClient(self.app)
        c.post("/api/auth/register", json_body={"email": "c@t.local", "full_name": "Eavesdropper", "password": "Password!123", "role": "customer"})

        conv = a.post("/api/conversations", json_body={"context_type": "general", "recipient_user_id": b_id, "initial_message": "Hello seller!"})
        self.assertEqual(conv.status_code, 201)
        conv_id = conv.json()["conversation"]["id"]

        # Third party cannot read conversation
        self.assertEqual(c.get(f"/api/conversations/{conv_id}").status_code, 403)

        # Simulated masked call logs clearly labelled event without exposing real phone numbers
        sim = a.post(f"/api/conversations/{conv_id}/simulate-call")
        self.assertEqual(sim.status_code, 200)
        sc = sim.json()["simulated_call"]
        self.assertTrue(sc["is_simulated"])
        self.assertIn("SIM", sc["masked_bridge_number"])
        self.assertNotIn("9123456789", sim.text)
        self.assertNotIn("9876543210", sim.text)

        # Whitespace-only messages are rejected
        self.assertEqual(a.post(f"/api/conversations/{conv_id}/messages", json_body={"body": "   "}).status_code, 422)

        # Block prevents further messages
        self.assertEqual(b.post(f"/api/conversations/{conv_id}/block?block=true").status_code, 200)
        self.assertEqual(a.post(f"/api/conversations/{conv_id}/messages", json_body={"body": "After block"}).status_code, 403)
        self.assertEqual(a.post(f"/api/conversations/{conv_id}/block?block=true").status_code, 403)
        self.assertEqual(b.post(f"/api/conversations/{conv_id}/block?block=false").status_code, 200)


if __name__ == "__main__":
    unittest.main()
