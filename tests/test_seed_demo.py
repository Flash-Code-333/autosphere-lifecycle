"""Tests for safe demo administrator password provisioning."""

from __future__ import annotations

import unittest
from unittest.mock import patch

from scripts.seed_demo import resolve_admin_password


class DemoAdminPasswordTests(unittest.TestCase):
    def test_requires_a_configured_password(self) -> None:
        with patch.dict("os.environ", {}, clear=True):
            with self.assertRaisesRegex(RuntimeError, "at least 12 characters"):
                resolve_admin_password("a-different-demo-password")

    def test_rejects_placeholder_and_shared_password(self) -> None:
        with patch.dict("os.environ", {"DEMO_ADMIN_PASSWORD": "replace-with-a-unique-12-character-password"}):
            with self.assertRaisesRegex(RuntimeError, "at least 12 characters"):
                resolve_admin_password("another-demo-password")

        with patch.dict("os.environ", {"DEMO_ADMIN_PASSWORD": "SharedDemoPassword123"}):
            with self.assertRaisesRegex(RuntimeError, "must differ"):
                resolve_admin_password("SharedDemoPassword123")

    def test_accepts_a_separate_admin_password(self) -> None:
        with patch.dict("os.environ", {"DEMO_ADMIN_PASSWORD": "UniqueAdminTestPassword123"}):
            self.assertEqual(
                resolve_admin_password("DifferentDemoAccountPassword123"),
                "UniqueAdminTestPassword123",
            )


if __name__ == "__main__":
    unittest.main()
