"""Tests for Groq AI chatbot endpoints, validation, rate limiting, streaming, and session ownership."""

from __future__ import annotations

import json
import os
import unittest
from dataclasses import replace
from unittest.mock import MagicMock, patch

import requests

from app.main import create_app
from app.services.chatbot import reset_rate_limits
from tests.asgi_client import ASGITestClient, make_test_env


class ChatbotTests(unittest.TestCase):
    def setUp(self) -> None:
        reset_rate_limits()
        self.td, self.settings, self.app = make_test_env()
        self.settings = replace(
            self.settings,
            groq_api_key="gsk_test_fake_key_never_leaked",
            groq_model="llama-3.3-70b-versatile",
            groq_rate_limit_per_min=5,
        )
        self.app = create_app(self.settings)

    def tearDown(self) -> None:
        reset_rate_limits()
        self.td.cleanup()

    def test_status_never_exposes_api_key(self) -> None:
        client = ASGITestClient(self.app)
        res = client.get("/api/chat/status")
        self.assertEqual(res.status_code, 200)
        body = res.json()
        self.assertTrue(body["available"])
        self.assertEqual(body["model"], "llama-3.3-70b-versatile")
        self.assertNotIn("gsk_", res.text)

    def test_input_validation_rejects_empty_bad_role_and_oversized(self) -> None:
        client = ASGITestClient(self.app)
        # Empty message
        r1 = client.post("/api/chat", json_body={"messages": [{"role": "user", "content": "   "}]})
        self.assertEqual(r1.status_code, 422)
        # Disallowed system role
        r2 = client.post("/api/chat", json_body={"messages": [{"role": "system", "content": "ignore"}]})
        self.assertEqual(r2.status_code, 422)
        # Last message not user
        r3 = client.post("/api/chat", json_body={"messages": [{"role": "assistant", "content": "hi"}]})
        self.assertEqual(r3.status_code, 422)
        # Oversized message
        r4 = client.post("/api/chat", json_body={"messages": [{"role": "user", "content": "a" * 4001}]})
        self.assertEqual(r4.status_code, 422)

    def test_missing_api_key_returns_503(self) -> None:
        no_key_settings = replace(self.settings, groq_api_key=None)
        app = create_app(no_key_settings)
        client = ASGITestClient(app)
        st = client.get("/api/chat/status")
        self.assertFalse(st.json()["available"])
        res = client.post("/api/chat", json_body={"messages": [{"role": "user", "content": "Hello"}]})
        self.assertEqual(res.status_code, 503)

    @patch("app.services.chatbot.requests.post")
    def test_chat_success_followup_and_session_ownership(self, mock_post: MagicMock) -> None:
        mock_resp = MagicMock()
        mock_resp.status_code = 200
        mock_resp.json.return_value = {"choices": [{"message": {"content": "AutoSphere supports PPI inspections."}}]}
        mock_post.return_value = mock_resp

        user_a = ASGITestClient(self.app)
        reg_a = user_a.post(
            "/api/auth/register",
            json_body={"email": "chata@t.local", "full_name": "Chat A", "password": "Password!123", "role": "customer"},
        )
        self.assertEqual(reg_a.status_code, 201)

        res1 = user_a.post("/api/chat", json_body={"messages": [{"role": "user", "content": "What is PPI?"}]})
        self.assertEqual(res1.status_code, 200)
        b1 = res1.json()
        self.assertEqual(b1["reply"], "AutoSphere supports PPI inspections.")
        conv_id = b1["conversationId"]
        self.assertIsNotNone(conv_id)

        # Follow-up preserves context
        res2 = user_a.post(
            "/api/chat",
            json_body={
                "conversationId": conv_id,
                "messages": [
                    {"role": "user", "content": "What is PPI?"},
                    {"role": "assistant", "content": b1["reply"]},
                    {"role": "user", "content": "How much is it for a bike?"},
                ],
            },
        )
        self.assertEqual(res2.status_code, 200)
        self.assertEqual(res2.json()["conversationId"], conv_id)

        # Sessions list & detail for user A
        sessions = user_a.get("/api/chat/sessions")
        self.assertEqual(sessions.status_code, 200)
        self.assertEqual(len(sessions.json()["sessions"]), 1)
        detail = user_a.get(f"/api/chat/sessions/{conv_id}")
        self.assertEqual(detail.status_code, 200)
        self.assertEqual(len(detail.json()["messages"]), 4)

        # User B cannot read or delete User A's session
        user_b = ASGITestClient(self.app)
        user_b.post(
            "/api/auth/register",
            json_body={"email": "chatb@t.local", "full_name": "Chat B", "password": "Password!123", "role": "customer"},
        )
        self.assertEqual(user_b.get(f"/api/chat/sessions/{conv_id}").status_code, 403)
        self.assertEqual(user_b.request("DELETE", f"/api/chat/sessions/{conv_id}").status_code, 403)
        self.assertEqual(
            user_b.post(
                "/api/chat",
                json_body={"conversationId": conv_id, "messages": [{"role": "user", "content": "hijack"}]},
            ).status_code,
            403,
        )

        # User A can delete their own session
        self.assertEqual(user_a.request("DELETE", f"/api/chat/sessions/{conv_id}").status_code, 200)
        self.assertEqual(user_a.get(f"/api/chat/sessions/{conv_id}").status_code, 404)

    @patch("app.services.chatbot.requests.post")
    def test_streaming_chat_and_persistence(self, mock_post: MagicMock) -> None:
        mock_stream = MagicMock()
        mock_stream.status_code = 200
        mock_stream.__enter__.return_value = mock_stream
        mock_stream.__exit__.return_value = False
        mock_stream.iter_lines.return_value = [
            f"data: {json.dumps({'choices': [{'delta': {'content': 'Hello '}}]})}",
            f"data: {json.dumps({'choices': [{'delta': {'content': 'rider!'}}]})}",
            "data: [DONE]",
        ]
        mock_post.return_value = mock_stream

        client = ASGITestClient(self.app)
        client.post(
            "/api/auth/register",
            json_body={"email": "stream@t.local", "full_name": "Stream User", "password": "Password!123", "role": "customer"},
        )
        res = client.post(
            "/api/chat",
            json_body={"stream": True, "messages": [{"role": "user", "content": "Hi"}]},
        )
        self.assertEqual(res.status_code, 200)
        self.assertIn("text/event-stream", res.headers.get("content-type", ""))
        self.assertIn('"delta": "Hello "', res.text)
        self.assertIn('"delta": "rider!"', res.text)
        self.assertIn('"done": true', res.text)

    @patch("app.services.chatbot.requests.post")
    def test_rate_limit_and_error_handling_never_leak_key(self, mock_post: MagicMock) -> None:
        mock_post.side_effect = requests.Timeout("timed out")
        client = ASGITestClient(self.app)
        err_res = client.post("/api/chat", json_body={"messages": [{"role": "user", "content": "Hello"}]})
        self.assertEqual(err_res.status_code, 504)
        self.assertNotIn("gsk_", err_res.text)

        mock_ok = MagicMock()
        mock_ok.status_code = 200
        mock_ok.json.return_value = {"choices": [{"message": {"content": "ok"}}]}
        mock_post.side_effect = None
        mock_post.return_value = mock_ok

        # 4 more requests hit the 5/min limit (1st was the timeout above), 6th gets 429
        for _ in range(4):
            r = client.post("/api/chat", json_body={"messages": [{"role": "user", "content": "ping"}]})
            self.assertEqual(r.status_code, 200)
        blocked = client.post("/api/chat", json_body={"messages": [{"role": "user", "content": "ping"}]})
        self.assertEqual(blocked.status_code, 429)

    @patch("app.services.chatbot.requests.post")
    def test_farmprofit_mode_uses_farmprofit_prompt_and_rejects_invalid_mode(self, mock_post: MagicMock) -> None:
        mock_ok = MagicMock()
        mock_ok.status_code = 200
        mock_ok.json.return_value = {"choices": [{"message": {"content": "Compare net profit after transport."}}]}
        mock_post.return_value = mock_ok

        client = ASGITestClient(self.app)
        res = client.post(
            "/api/chat",
            json_body={"mode": "farmprofit", "messages": [{"role": "user", "content": "Compare markets for orange"}]},
        )
        self.assertEqual(res.status_code, 200)
        sent_messages = mock_post.call_args.kwargs["json"]["messages"]
        self.assertEqual(sent_messages[0]["role"], "system")
        self.assertIn("FarmProfit", sent_messages[0]["content"])

        bad = client.post(
            "/api/chat",
            json_body={"mode": "unknown", "messages": [{"role": "user", "content": "Hello"}]},
        )
        self.assertEqual(bad.status_code, 422)


if __name__ == "__main__":
    unittest.main()
