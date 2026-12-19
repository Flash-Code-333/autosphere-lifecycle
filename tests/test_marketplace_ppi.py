"""Acceptance Journeys A & D: Marketplace approval, Vehicle I Want, PPI assignment, checklist integrity, report PDF, audit logs."""

from __future__ import annotations

import unittest

from app.db import db_transaction, utc_now_iso
from app.security import hash_password
from tests.asgi_client import ASGITestClient, make_test_env, tiny_png_bytes


class MarketplaceAndPPITests(unittest.TestCase):
    def setUp(self) -> None:
        self.td, self.settings, self.app = make_test_env()

    def tearDown(self) -> None:
        self.td.cleanup()

    def test_listing_pagination_supports_compare_page_size(self) -> None:
        response = ASGITestClient(self.app).get("/api/listings?category=bike&page_size=60")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["page_size"], 60)

    def _seed_admin(self) -> ASGITestClient:
        now = utc_now_iso()
        with db_transaction(self.settings.database_path) as conn:
            c = conn.execute(
                "INSERT INTO users(email, full_name, password_hash, is_active, created_at, updated_at) VALUES ('adm@t.local', 'Admin', ?, 1, ?, ?)",
                (hash_password("AdminPass!123"), now, now),
            )
            conn.execute("INSERT INTO user_roles(user_id, role, created_at) VALUES (?, 'admin', ?)", (c.lastrowid, now))
        cl = ASGITestClient(self.app)
        cl.post("/api/auth/login", json_body={"email": "adm@t.local", "password": "AdminPass!123"})
        return cl

    def test_journey_a_and_d_buy_with_inspection_and_admin_ops(self) -> None:
        seller = ASGITestClient(self.app)
        seller.post("/api/auth/register", json_body={"email": "s1@t.local", "full_name": "Seller One", "password": "Password!123", "role": "dealer"})
        buyer = ASGITestClient(self.app)
        buyer.post("/api/auth/register", json_body={"email": "b1@t.local", "full_name": "Buyer One", "password": "Password!123", "role": "customer"})
        partner = ASGITestClient(self.app)
        reg_p = partner.post("/api/auth/register", json_body={"email": "gp@t.local", "full_name": "Garage Partner", "password": "Password!123", "role": "garage_partner", "city": "Pune"})
        partner_id = reg_p.json()["user"]["id"]
        admin = self._seed_admin()

        # Seller submits verification + listing
        ver_res = seller.post("/api/auth/verifications", json_body={"badge_type": "business_verified", "evidence_note": "GST certificate ref"})
        self.assertEqual(ver_res.status_code, 201)
        ver_id = ver_res.json()["verification"]["id"]

        lst_res = seller.post(
            "/api/listings",
            json_body={
                "category": "bike", "make": "Royal Enfield", "model": "Classic 350", "variant": "Signals",
                "year": 2021, "fuel_type": "Petrol", "transmission": "Manual", "odometer_km": 14000,
                "city": "Pune", "state": "Maharashtra", "asking_price": 172000,
                "description": "Well-maintained Classic 350 with full service log.",
            },
        )
        self.assertEqual(lst_res.status_code, 201)
        self.assertEqual(lst_res.json()["listing"]["listing_state"], "pending_review")
        listing_id = lst_res.json()["listing"]["id"]

        # Public cannot see pending listing yet
        self.assertEqual(len(buyer.get("/api/listings").json()["items"]), 0)

        # Admin approves verification & listing
        self.assertEqual(admin.patch(f"/api/admin/verifications/{ver_id}", json_body={"status": "approved", "review_notes": "Checked GST"}).status_code, 200)
        self.assertEqual(admin.patch(f"/api/listings/{listing_id}/moderate", json_body={"listing_state": "approved", "document_review_state": "reviewed"}).status_code, 200)

        browse = buyer.get("/api/listings").json()
        self.assertEqual(len(browse["items"]), 1)
        self.assertIn("business_verified", browse["items"][0]["seller"]["verified_badges"])

        # Customer checks Vehicle I Want
        vw = buyer.post(
            "/api/vehicle-want",
            json_body={
                "category": "bike", "make": "Royal Enfield", "model": "Classic 350", "year": 2021,
                "odometer_km": 15000, "asking_price": 175000, "location": "Pune",
                "seller_contact_consent": False, "seller_contact_note": "Should be ignored without consent",
            },
        )
        self.assertEqual(vw.status_code, 201)
        self.assertIsNone(vw.json()["request"]["seller_contact_note"])
        self.assertGreater(vw.json()["valuation"]["estimate_high"], vw.json()["valuation"]["estimate_low"])

        # Customer books PPI on listing
        bk = buyer.post(
            "/api/inspections/bookings",
            json_body={"listing_id": listing_id, "package_type": "ppi_standard", "preferred_date": "2026-12-20", "location": "Pune"},
        )
        self.assertEqual(bk.status_code, 201)
        booking_id = bk.json()["booking"]["id"]
        self.assertEqual(bk.json()["checklist_summary"]["not_tested_or_unchecked"], 12)

        # Admin assigns to garage partner; partner cannot edit checklist before accepting
        self.assertEqual(
            admin.post(f"/api/inspections/bookings/{booking_id}/assign", json_body={"assignee_user_id": partner_id, "assignee_type": "garage_partner"}).status_code,
            200,
        )
        self.assertEqual(
            partner.put(
                f"/api/inspections/bookings/{booking_id}/checklist",
                json_body={"items": [{"item_key": "engine_main", "state": "checked", "condition_rating": "good"}]},
            ).status_code,
            403,
        )

        # Partner accepts, updates checklist (and verify not_tested can NEVER become good!)
        self.assertEqual(partner.post(f"/api/inspections/bookings/{booking_id}/respond", json_body={"acceptance_state": "accepted"}).status_code, 200)
        ck_upd = partner.put(
            f"/api/inspections/bookings/{booking_id}/checklist",
            json_body={
                "items": [
                    {"item_key": "engine_main", "state": "checked", "condition_rating": "good", "severity": "none"},
                    {"item_key": "brakes_main", "state": "checked", "condition_rating": "attention", "severity": "minor", "repair_est_low": 2000, "repair_est_high": 3000, "defect_description": "Pads & rotors < 3mm"},
                    {"item_key": "obd_main", "state": "not_tested", "condition_rating": "good", "severity": "none"},
                ]
            },
        )
        self.assertEqual(ck_upd.status_code, 200)
        obd_item = next(x for x in ck_upd.json()["checklist"] if x["item_key"] == "obd_main")
        self.assertEqual(obd_item["state"], "not_tested")
        self.assertEqual(obd_item["condition_rating"], "na")

        # Partner uploads photo evidence and submits report
        ev_up = partner.post("/api/files/upload", files={"file": ("pads.png", tiny_png_bytes(), "image/png")}, form_data={"visibility": "inspection_evidence"})
        self.assertEqual(ev_up.status_code, 201)
        self.assertEqual(
            partner.post(f"/api/inspections/bookings/{booking_id}/evidence", json_body={"file_id": ev_up.json()["file"]["id"], "caption": "Front brake pad wear"}).status_code,
            201,
        )
        rep = partner.post(
            f"/api/inspections/bookings/{booking_id}/report",
            json_body={"recommendation": "NEGOTIATE", "recommendation_reasons": "Brake pads need replacement soon.", "repair_assumptions": "Local workshop parts"},
        )
        self.assertEqual(rep.status_code, 200)
        self.assertEqual(rep.json()["report"]["repair_total_low"], 2000.0)

        # Buyer cannot see unapproved report yet
        self.assertIsNone(buyer.get(f"/api/inspections/bookings/{booking_id}").json()["report"])

        # Admin approves report -> Buyer sees report & downloads valid PDF
        self.assertEqual(
            admin.post(f"/api/inspections/bookings/{booking_id}/review", json_body={"review_status": "approved", "review_notes": "Approved for customer"}).status_code,
            200,
        )
        buyer_view = buyer.get(f"/api/inspections/bookings/{booking_id}").json()
        self.assertIsNotNone(buyer_view["report"])
        self.assertEqual(buyer_view["report"]["recommendation"], "NEGOTIATE")

        pdf_resp = buyer.get(f"/api/inspections/bookings/{booking_id}/report.pdf")
        self.assertEqual(pdf_resp.status_code, 200)
        self.assertTrue(pdf_resp.body.startswith(b"%PDF-"))

        # Approved inspection checklist cannot be modified retroactively
        self.assertEqual(
            partner.put(
                f"/api/inspections/bookings/{booking_id}/checklist",
                json_body={"items": [{"item_key": "engine_main", "state": "checked", "condition_rating": "good"}]},
            ).status_code,
            400,
        )

        # Audit logs recorded
        logs = admin.get("/api/admin/audit-logs").json()["audit_logs"]
        actions = {l["action"] for l in logs}
        self.assertTrue({"listing_moderated", "inspection_assigned", "inspection_report_reviewed"}.issubset(actions))

    def test_reassignment_revokes_previous_assignee_access(self) -> None:
        seller = ASGITestClient(self.app)
        seller.post("/api/auth/register", json_body={"email": "s2@t.local", "full_name": "Seller Two", "password": "Password!123", "role": "individual_seller"})
        buyer = ASGITestClient(self.app)
        buyer.post("/api/auth/register", json_body={"email": "b2@t.local", "full_name": "Buyer Two", "password": "Password!123", "role": "customer"})
        gp1 = ASGITestClient(self.app)
        gp1_id = gp1.post("/api/auth/register", json_body={"email": "gp1@t.local", "full_name": "Partner 1", "password": "Password!123", "role": "garage_partner"}).json()["user"]["id"]
        gp2 = ASGITestClient(self.app)
        gp2_id = gp2.post("/api/auth/register", json_body={"email": "gp2@t.local", "full_name": "Partner 2", "password": "Password!123", "role": "garage_partner"}).json()["user"]["id"]
        admin = self._seed_admin()

        lid = seller.post(
            "/api/listings",
            json_body={
                "category": "bike", "make": "Honda", "model": "CB350", "year": 2022,
                "fuel_type": "Petrol", "transmission": "Manual", "odometer_km": 9000,
                "city": "Pune", "state": "MH", "asking_price": 175000,
                "description": "Well kept CB350 with full service history.",
            },
        ).json()["listing"]["id"]
        admin.patch(f"/api/listings/{lid}/moderate", json_body={"listing_state": "approved"})
        bid = buyer.post(
            "/api/inspections/bookings",
            json_body={"listing_id": lid, "package_type": "ppi_standard", "preferred_date": "2026-12-21", "location": "Pune"},
        ).json()["booking"]["id"]

        admin.post(f"/api/inspections/bookings/{bid}/assign", json_body={"assignee_user_id": gp1_id, "assignee_type": "garage_partner"})
        gp1.post(f"/api/inspections/bookings/{bid}/respond", json_body={"acceptance_state": "accepted"})
        # Reassign to gp2 -> gp1 must lose checklist edit and view permissions
        admin.post(f"/api/inspections/bookings/{bid}/assign", json_body={"assignee_user_id": gp2_id, "assignee_type": "garage_partner"})
        self.assertEqual(
            gp1.put(f"/api/inspections/bookings/{bid}/checklist", json_body={"items": [{"item_key": "engine_main", "state": "checked", "condition_rating": "good"}]}).status_code,
            403,
        )
        self.assertEqual(gp1.get(f"/api/inspections/bookings/{bid}").status_code, 403)


if __name__ == "__main__":
    unittest.main()
