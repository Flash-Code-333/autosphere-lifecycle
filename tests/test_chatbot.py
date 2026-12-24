"""Tests for the Groq-backed motorcycle support chat endpoint."""

from __future__ import annotations

import unittest
from dataclasses import replace
from unittest.mock import patch

from app.db import db_transaction
from tests.asgi_client import ASGITestClient, make_test_env
from app.main import create_app


class ChatbotTests(unittest.TestCase):
    def setUp(self) -> None:
        self.td, settings, _ = make_test_env()
        self.settings = replace(settings, groq_api_key="test-groq-key")
        self.client = ASGITestClient(create_app(self.settings))

    def tearDown(self) -> None:
        self.td.cleanup()

    def test_chat_uses_database_catalog_context(self) -> None:
        with db_transaction(self.settings.database_path) as conn:
            part_cursor = conn.execute(
                """
                INSERT INTO parts(name, category, system_zone, oem_number, brand, is_safety_critical, description, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                ("Front Brake Pads", "brake pads", "brakes", "BP-TEST-1", "DemoBrand", 1, "Brake pad", "2026-01-01"),
            )
            conn.execute(
                """
                INSERT INTO part_fitments(
                    part_id, vehicle_category, make, model, variant, year_from, year_to, engine_spec, fitment_confidence
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (part_cursor.lastrowid, "bike", "Honda", "CB350", None, 2021, 2024, None, "possible_match"),
            )

        provider_response = type(
            "ProviderResponse",
            (),
            {
                "status_code": 200,
                "ok": True,
                "json": lambda self: {
                    "choices": [{"message": {"content": "I found a brake pad catalog entry."}}]
                },
            },
        )()
        with patch("app.services.chatbot.requests.post", return_value=provider_response) as post:
            response = self.client.post(
                "/api/chat/completions",
                json_body={"messages": [{"role": "user", "content": "Do you have brake pad parts?"}]},
            )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"reply": "I found a brake pad catalog entry."})
        self.assertEqual(post.call_args.kwargs["headers"]["Authorization"], "Bearer test-groq-key")
        system_content = post.call_args.kwargs["json"]["messages"][0]["content"]
        self.assertIn("If there are no matching records, say so", system_content)
        self.assertIn("Front Brake Pads", system_content)
        self.assertIn("Honda", system_content)

    def test_chat_requires_server_key(self) -> None:
        client = ASGITestClient(create_app(replace(self.settings, groq_api_key=None)))
        response = client.post(
            "/api/chat/completions",
            json_body={"messages": [{"role": "user", "content": "What is an OEM part?"}]},
        )
        self.assertEqual(response.status_code, 503)
        self.assertIn("GROQ_API_KEY", response.json()["detail"])

    def test_chat_rejects_assistant_as_latest_message(self) -> None:
        response = self.client.post(
            "/api/chat/completions",
            json_body={"messages": [{"role": "assistant", "content": "Anything else?"}]},
        )
        self.assertEqual(response.status_code, 422)

    def test_chat_reports_provider_unavailability(self) -> None:
        provider_response = type("ProviderResponse", (), {"status_code": 503, "ok": False})()
        with patch("app.services.chatbot.requests.post", return_value=provider_response):
            response = self.client.post(
                "/api/chat/completions",
                json_body={"messages": [{"role": "user", "content": "How can I check a chain?"}]},
            )
        self.assertEqual(response.status_code, 502)
        self.assertIn("could not complete", response.json()["detail"])


if __name__ == "__main__":
    unittest.main()
