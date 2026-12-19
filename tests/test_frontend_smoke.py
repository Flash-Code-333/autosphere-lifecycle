"""Smoke tests for React frontend assets, SPA history fallback, API 404 separation, and part image API."""

from __future__ import annotations

import unittest

from tests.asgi_client import ASGITestClient, make_test_env, tiny_png_bytes


class FrontendAndSmokeTests(unittest.TestCase):
    def setUp(self) -> None:
        self.td, self.settings, self.app = make_test_env()

    def tearDown(self) -> None:
        self.td.cleanup()

    def test_spa_routes_and_static_assets_served(self) -> None:
        client = ASGITestClient(self.app)
        for route in ["/", "/bikes", "/compare", "/vehicle-want", "/inspections", "/garage", "/parts", "/reverse-auction", "/messages", "/account", "/dashboard/admin"]:
            res = client.get(route)
            self.assertEqual(res.status_code, 200, f"Route {route} failed")
            self.assertIn('/static/build/app.js', res.text)
            self.assertEqual(res.headers.get("x-content-type-options"), "nosniff")

        for asset in [
            "/static/build/app.js",
            "/static/build/app.css",
            "/static/js/api.js",
            "/static/js/components.js",
            "/static/js/pages/home.js",
            "/static/assets/studio-hero-bg.webp",
            "/static/assets/about-road-bg.webp",
            "/static/brand-logos/ktm.svg",
            "/static/brand-logos/triumph.svg",
            "/static/brand-logos/royal-enfield.svg",
            "/static/brand-logos/yamaha.svg",
            "/static/brand-logos/ducati.svg",
            "/static/brand-logos/kawasaki.svg",
            "/static/brand-logos/bmw.svg",
            "/static/brand-logos/honda.svg",
            "/static/brand-logos/suzuki.svg",
            "/static/brand-logos/aprilia.svg",
        ]:
            res = client.get(asset)
            self.assertEqual(res.status_code, 200, f"Asset {asset} failed")
            if asset == "/static/build/app.js":
                self.assertIn("hexagon-pattern", res.text)
            if asset == "/static/build/app.css":
                self.assertIn("site-hexagon-bg", res.text)
            if asset == "/static/js/pages/home.js":
                self.assertIn("LINEUP_LIMIT = 5", res.text)

        health = client.get("/api/health")
        self.assertEqual(health.status_code, 200)
        self.assertEqual(health.json()["status"], "ok")
        self.assertTrue(health.json()["database"]["connected"])

        api_missing = client.get("/api/does-not-exist")
        self.assertEqual(api_missing.status_code, 404)
        self.assertIn("detail", api_missing.json())

        pub_settings = client.get("/api/orders/settings/public")
        self.assertEqual(pub_settings.status_code, 200)
        self.assertIn("inspection_fee_bike", pub_settings.json())
        self.assertNotIn("inspection_fee_car", pub_settings.json())

    def test_assistive_part_image_helper_includes_disclaimer(self) -> None:
        user = ASGITestClient(self.app)
        user.post("/api/auth/register", json_body={"email": "img@t.local", "full_name": "Img Tester", "password": "Password!123", "role": "customer"})
        res = user.post(
            "/api/parts/identify-image",
            files={"file": ("front_brake_pad.png", tiny_png_bytes(), "image/png")},
            form_data={"hint_text": "brake pad"},
        )
        self.assertEqual(res.status_code, 200)
        body = res.json()
        self.assertEqual(body["fitment_label"], "Possible match — verify before purchase")
        self.assertIn("cannot confirm", body["disclaimer"].lower())
        self.assertTrue(any(s["system_zone"] == "brakes" for s in body["suggestions"]))


if __name__ == "__main__":
    unittest.main()
