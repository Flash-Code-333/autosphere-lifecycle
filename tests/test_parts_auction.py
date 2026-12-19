"""Acceptance Journey C: Smart Parts Finder fitment confidence, Reverse Auction quotes, counteroffers, and simulated order."""

from __future__ import annotations

import unittest
from concurrent.futures import ThreadPoolExecutor
from threading import Barrier

from tests.asgi_client import ASGITestClient, make_test_env


class PartsAndAuctionTests(unittest.TestCase):
    def setUp(self) -> None:
        self.td, self.settings, self.app = make_test_env()

    def tearDown(self) -> None:
        self.td.cleanup()

    def test_accepting_linked_auction_listing_consumes_stock(self) -> None:
        buyer = ASGITestClient(self.app)
        buyer.post("/api/auth/register", json_body={"email": "stockbuyer@t.local", "full_name": "Stock Buyer", "password": "Password!123", "role": "customer"})
        seller = ASGITestClient(self.app)
        seller.post("/api/auth/register", json_body={"email": "stockseller@t.local", "full_name": "Stock Seller", "password": "Password!123", "role": "parts_seller"})

        listing = seller.post(
            "/api/parts/listings",
            json_body={
                "name": "Single Brake Lever", "category": "Controls", "brand": "OEM",
                "vehicle_category": "bike", "fitment_make": "Yamaha", "fitment_model": "R15",
                "year_from": 2020, "year_to": 2025, "condition": "new_oem", "price": 1200,
                "stock_qty": 1, "warranty_terms": "6 months", "return_terms": "7 days",
                "location": "Pune",
            },
        ).json()["part_listing"]
        request = buyer.post(
            "/api/reverse-auction/requests",
            json_body={
                "vehicle_category": "bike", "make": "Yamaha", "model": "R15", "year": 2022,
                "part_name": "Brake Lever", "part_category": "Controls", "quantity": 1, "location": "Pune",
            },
        ).json()["request"]
        quote = seller.post(
            f"/api/reverse-auction/requests/{request['id']}/quotations",
            json_body={
                "part_listing_id": listing["id"], "unit_price": 1200, "condition": "new_oem",
                "warranty_terms": "6 months",
            },
        ).json()["request"]["quotations"][0]

        accepted = buyer.post(
            f"/api/reverse-auction/quotations/{quote['id']}/accept",
            json_body={"confirm_simulated_order": True},
        )
        self.assertEqual(accepted.status_code, 200)
        out_of_stock = buyer.post(
            "/api/parts/orders",
            json_body={"part_listing_id": listing["id"], "quantity": 1, "confirm_simulated_order": True},
        )
        self.assertEqual(out_of_stock.status_code, 400)

    def test_simultaneous_part_orders_do_not_overdraw_stock(self) -> None:
        seller = ASGITestClient(self.app)
        seller.post("/api/auth/register", json_body={"email": "raceseller@t.local", "full_name": "Race Seller", "password": "Password!123", "role": "parts_seller"})
        buyers = [ASGITestClient(self.app), ASGITestClient(self.app)]
        for i, buyer in enumerate(buyers):
            buyer.post(
                "/api/auth/register",
                json_body={"email": f"racebuyer{i}@t.local", "full_name": f"Race Buyer {i}", "password": "Password!123", "role": "customer"},
            )
        listing = seller.post(
            "/api/parts/listings",
            json_body={
                "name": "One Unit Part", "category": "Engine", "brand": "OEM",
                "price": 800, "stock_qty": 1, "warranty_terms": "6 months",
                "return_terms": "7 days", "location": "Pune",
            },
        ).json()["part_listing"]
        start = Barrier(2)

        def place_order(buyer: ASGITestClient):
            start.wait()
            return buyer.post(
                "/api/parts/orders",
                json_body={"part_listing_id": listing["id"], "quantity": 1, "confirm_simulated_order": True},
            )

        with ThreadPoolExecutor(max_workers=2) as pool:
            responses = list(pool.map(place_order, buyers))

        self.assertEqual(sorted(response.status_code for response in responses), [201, 400])

    def test_journey_c_parts_compatibility_and_reverse_auction(self) -> None:
        buyer = ASGITestClient(self.app)
        buyer.post("/api/auth/register", json_body={"email": "b_part@t.local", "full_name": "Buyer P", "password": "Password!123", "role": "customer"})
        ps1 = ASGITestClient(self.app)
        ps1.post("/api/auth/register", json_body={"email": "ps1@t.local", "full_name": "Parts Hub 1", "password": "Password!123", "role": "parts_seller", "city": "Pune"})
        ps2 = ASGITestClient(self.app)
        ps2.post("/api/auth/register", json_body={"email": "ps2@t.local", "full_name": "Parts Hub 2", "password": "Password!123", "role": "parts_seller", "city": "Mumbai"})

        # Buyer adds Classic 350 to My Garage
        gv = buyer.post(
            "/api/garage/vehicles",
            json_body={"category": "bike", "make": "Royal Enfield", "model": "Classic 350", "year": 2021, "current_odometer": 14000},
        ).json()
        gv_id = gv["garage_vehicle"]["id"]

        # Invalid fitment year range must be rejected
        bad_part = ps1.post(
            "/api/parts/listings",
            json_body={
                "name": "Invalid Year Pad", "category": "Brakes", "system_zone": "brakes",
                "brand": "Brembo", "vehicle_category": "bike", "fitment_make": "Royal Enfield",
                "fitment_model": "Classic 350", "year_from": 2024, "year_to": 2020,
                "price": 1200, "warranty_terms": "6m", "return_terms": "7d", "location": "Pune",
            },
        )
        self.assertEqual(bad_part.status_code, 422)

        # Parts seller adds confirmed_fit OEM brake pad + possible_match generic filter
        r1 = ps1.post(
            "/api/parts/listings",
            json_body={
                "name": "Classic 350 OEM Brake Pads", "category": "Brakes", "system_zone": "brakes",
                "oem_number": "EBC-FA630HH", "brand": "RE Genuine", "is_safety_critical": True,
                "vehicle_category": "bike", "fitment_make": "Royal Enfield", "fitment_model": "Classic 350",
                "year_from": 2018, "year_to": 2025, "fitment_confidence": "confirmed_fit",
                "condition": "new_oem", "price": 2100, "stock_qty": 5,
                "warranty_terms": "6m OEM", "return_terms": "7d return", "location": "Pune",
            },
        )
        self.assertEqual(r1.status_code, 201)
        r2 = ps2.post(
            "/api/parts/listings",
            json_body={
                "name": "Universal Air Filter Element", "category": "Filters", "system_zone": "filters_fluids",
                "brand": "Generic", "vehicle_category": "bike", "fitment_make": "Royal Enfield",
                "fitment_model": "Classic 350", "year_from": 2018, "year_to": 2025, "fitment_confidence": "possible_match",
                "condition": "new_aftermarket", "price": 450, "stock_qty": 10,
                "warranty_terms": "3 months", "return_terms": "7 days return", "location": "Mumbai",
            },
        )
        self.assertEqual(r2.status_code, 201)

        search = buyer.get("/api/parts", params={"garage_vehicle_id": gv_id}).json()
        by_name = {p["name"]: p for p in search["parts"]}
        self.assertEqual(by_name["Classic 350 OEM Brake Pads"]["fitment_label"], "Confirmed fit")
        self.assertTrue(by_name["Classic 350 OEM Brake Pads"]["is_safety_critical"])
        self.assertEqual(by_name["Universal Air Filter Element"]["fitment_label"], "Possible match — verify before purchase")

        # Reverse Auction workflow
        req = buyer.post(
            "/api/reverse-auction/requests",
            json_body={
                "garage_vehicle_id": gv_id, "vehicle_category": "bike", "make": "Royal Enfield",
                "model": "Classic 350", "year": 2021, "part_name": "Clutch Plate Kit", "part_category": "Transmission",
                "condition_pref": "new_oem", "quantity": 1, "budget_max": 6000, "location": "Pune",
            },
        ).json()["request"]
        req_id = req["id"]

        q1 = ps1.post(
            f"/api/reverse-auction/requests/{req_id}/quotations",
            json_body={"unit_price": 5600, "delivery_fee": 100, "condition": "new_oem", "fitment_confidence": "confirmed_fit", "warranty_terms": "6 months", "delivery_days": 2},
        )
        self.assertEqual(q1.status_code, 201)
        quote_id = q1.json()["request"]["quotations"][0]["id"]

        # Buyer counteroffers 5200
        co = buyer.post(f"/api/reverse-auction/quotations/{quote_id}/counter", json_body={"proposed_price": 5200, "message": "Can you do 5200?"})
        self.assertEqual(co.status_code, 201)
        self.assertEqual(co.json()["request"]["quotations"][0]["effective_total"], 5300.0)

        # Accepting without explicit confirmation must fail
        no_conf = buyer.post(
            f"/api/reverse-auction/quotations/{quote_id}/accept",
            json_body={"confirm_simulated_order": False, "payment_method": "simulated_upi"},
        )
        self.assertEqual(no_conf.status_code, 400)

        # Accepting with confirmation creates clearly labelled simulated order
        acc = buyer.post(
            f"/api/reverse-auction/quotations/{quote_id}/accept",
            json_body={"confirm_simulated_order": True, "payment_method": "simulated_upi"},
        )
        self.assertEqual(acc.status_code, 200)
        order = acc.json()["order"]
        self.assertTrue(order["is_simulated"])
        self.assertEqual(order["total_amount"], 5300.0)
        self.assertEqual(order["commission_amount"], round(5300.0 * 0.05, 2))

        # Partial make search & availability alert toggle
        by_make = buyer.get("/api/parts", params={"make": "Royal Enfield"}).json()
        self.assertEqual(len(by_make["parts"]), 2)
        pad_id = by_name["Classic 350 OEM Brake Pads"]["id"]
        self.assertEqual(buyer.post(f"/api/parts/{pad_id}/alerts").status_code, 201)
        self.assertEqual(len(buyer.get("/api/parts/alerts").json()["alerts"]), 1)
        self.assertEqual(buyer.request("DELETE", f"/api/parts/{pad_id}/alerts").status_code, 200)
        self.assertEqual(len(buyer.get("/api/parts/alerts").json()["alerts"]), 0)

        # Test reopen, counteroffer response, withdraw quote, and cancel on a separate request
        req2 = buyer.post(
            "/api/reverse-auction/requests",
            json_body={
                "vehicle_category": "bike", "make": "Yamaha", "model": "R15", "year": 2022,
                "part_name": "Side Mirror", "part_category": "Body", "location": "Pune",
            },
        ).json()["request"]
        reopened = buyer.post(f"/api/reverse-auction/requests/{req2['id']}/reopen").json()["request"]
        self.assertEqual(reopened["status"], "reopened")
        self.assertEqual(reopened["reopen_count"], 1)

        q2 = ps2.post(
            f"/api/reverse-auction/requests/{req2['id']}/quotations",
            json_body={"unit_price": 1800, "delivery_fee": 100, "condition": "new_oem", "fitment_confidence": "confirmed_fit", "warranty_terms": "6 months", "delivery_days": 2},
        ).json()["request"]["quotations"][0]
        self.assertEqual(buyer.post(f"/api/reverse-auction/quotations/{q2['id']}/counter", json_body={"proposed_price": 1500}).status_code, 201)
        resp_co = ps2.post(f"/api/reverse-auction/quotations/{q2['id']}/counter/respond", json_body={"action": "accepted"})
        self.assertEqual(resp_co.status_code, 200)
        self.assertEqual(resp_co.json()["request"]["quotations"][0]["unit_price"], 1500.0)
        self.assertGreaterEqual(len(ps2.get("/api/reverse-auction/requests", params={"scope": "my_quotes"}).json()["requests"]), 1)

        wd = ps2.post(f"/api/reverse-auction/quotations/{q2['id']}/withdraw")
        self.assertEqual(wd.status_code, 200)
        self.assertEqual(wd.json()["request"]["status"], "open")

        canc = buyer.post(f"/api/reverse-auction/requests/{req2['id']}/cancel")
        self.assertEqual(canc.status_code, 200)
        self.assertEqual(canc.json()["request"]["status"], "cancelled")


if __name__ == "__main__":
    unittest.main()
