"""Acceptance Journey B: My Garage ownership, provider-verified vs user-entered services, cost report, private docs & resale share."""

from __future__ import annotations

import unittest

from tests.asgi_client import ASGITestClient, make_test_env, tiny_png_bytes


class GarageTests(unittest.TestCase):
    def setUp(self) -> None:
        self.td, self.settings, self.app = make_test_env()

    def tearDown(self) -> None:
        self.td.cleanup()

    def test_journey_b_garage_lifecycle_and_share_privacy(self) -> None:
        owner = ASGITestClient(self.app)
        owner.post("/api/auth/register", json_body={"email": "owner@t.local", "full_name": "Owner", "password": "Password!123", "role": "customer"})
        partner = ASGITestClient(self.app)
        partner.post("/api/auth/register", json_body={"email": "gp2@t.local", "full_name": "Trusted Garage", "password": "Password!123", "role": "garage_partner"})

        gv = owner.post(
            "/api/garage/vehicles",
            json_body={
                "category": "bike", "make": "Royal Enfield", "model": "Classic 350",
                "year": 2021, "fuel_type": "Petrol", "transmission": "Manual",
                "current_odometer": 12000, "purchase_price": 170000,
            },
        )
        self.assertEqual(gv.status_code, 201)
        gv_id = gv.json()["garage_vehicle"]["id"]
        self.assertGreaterEqual(len(gv.json()["reminders"]), 4)

        # User-entered service + expense + private insurance doc
        owner.post(
            f"/api/garage/vehicles/{gv_id}/services",
            json_body={
                "service_date": "2026-10-01", "odometer_km": 12500, "workshop_name": "Corner Mechanic",
                "work_performed": "Chain lubrication", "total_cost": 450,
            },
        )
        owner.post(
            f"/api/garage/vehicles/{gv_id}/expenses",
            json_body={"expense_date": "2026-10-05", "category": "fuel", "amount": 1200, "description": "Tank full"},
        )
        doc_up = owner.post("/api/files/upload", files={"file": ("rc.png", tiny_png_bytes(), "image/png")}, form_data={"visibility": "garage_doc"})
        doc_fid = doc_up.json()["file"]["id"]
        owner.post(
            f"/api/garage/vehicles/{gv_id}/documents",
            json_body={"doc_type": "rc", "title": "Private RC Card", "doc_number_masked": "MH12****99", "expiry_date": "2036-01-01", "file_id": doc_fid},
        )

        # Provider-verified service by garage partner
        provider_attachment = partner.post(
            "/api/files/upload",
            files={"file": ("service.png", tiny_png_bytes(), "image/png")},
            form_data={"visibility": "garage_doc"},
        ).json()["file"]["id"]
        pv = partner.post(
            f"/api/garage/vehicles/{gv_id}/services/provider-verified",
            json_body={
                "service_date": "2026-11-10", "odometer_km": 13500, "workshop_name": "Trusted Garage",
                "work_performed": "Periodic oil change & brake check", "total_cost": 2550,
                "attachment_file_id": provider_attachment,
            },
        )
        self.assertEqual(pv.status_code, 201)
        self.assertEqual(owner.get(f"/api/files/{provider_attachment}").status_code, 200)
        self.assertEqual(ASGITestClient(self.app).get(f"/api/files/{provider_attachment}").status_code, 403)

        detail = owner.get(f"/api/garage/vehicles/{gv_id}").json()
        self.assertEqual(detail["health_summary"]["verified_service_count"], 1)
        self.assertEqual(detail["health_summary"]["user_service_count"], 1)
        self.assertEqual(detail["ownership_cost"]["service_total"], 3000.0)
        self.assertEqual(detail["ownership_cost"]["expense_total"], 1200.0)
        self.assertEqual(detail["ownership_cost"]["total_cost_of_ownership"], 174200.0)

        # Enable resale share link -> public gets service history WITHOUT private RC file or owner email
        share = owner.post(f"/api/garage/vehicles/{gv_id}/share?enabled=true").json()
        anon = ASGITestClient(self.app)
        shared = anon.get(f"/api/garage/shared/{share['share_token']}").json()
        self.assertEqual(len(shared["services"]), 2)
        self.assertNotIn("documents", shared)
        self.assertEqual(anon.get(f"/api/files/{doc_fid}").status_code, 403)

        # Owner can update vehicle odometer/nickname, and non-owner is blocked
        self.assertEqual(
            partner.patch(f"/api/garage/vehicles/{gv_id}", json_body={"current_odometer": 15000}).status_code,
            403,
        )
        upd = owner.patch(
            f"/api/garage/vehicles/{gv_id}",
            json_body={"nickname": "Highway Bullet", "current_odometer": 14200},
        )
        self.assertEqual(upd.status_code, 200)
        self.assertEqual(upd.json()["garage_vehicle"]["nickname"], "Highway Bullet")
        self.assertEqual(upd.json()["garage_vehicle"]["current_odometer"], 14200)

        # Owner can delete a child service record and finally delete the garage vehicle
        svc_id = detail["services"][0]["id"]
        del_svc = owner.request("DELETE", f"/api/garage/services/{svc_id}")
        self.assertEqual(del_svc.status_code, 200)
        self.assertEqual(len(del_svc.json()["services"]), 1)

        del_gv = owner.request("DELETE", f"/api/garage/vehicles/{gv_id}")
        self.assertEqual(del_gv.status_code, 200)
        self.assertEqual(owner.get("/api/garage/vehicles").json()["vehicles"], [])


if __name__ == "__main__":
    unittest.main()
