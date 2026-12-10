"""Zero-dependency in-process ASGI HTTP test client & shared test fixture helpers."""

from __future__ import annotations

import asyncio
import json
import tempfile
import uuid
from dataclasses import dataclass
from http.cookies import SimpleCookie
from pathlib import Path
from typing import Any, Optional
from urllib.parse import urlencode

from app.config import load_settings
from app.db import run_migrations
from app.main import create_app


@dataclass
class TestResponse:
    status_code: int
    headers: dict[str, str]
    body: bytes

    @property
    def text(self) -> str:
        return self.body.decode("utf-8", errors="replace")

    def json(self) -> Any:
        return json.loads(self.body.decode("utf-8"))


class ASGITestClient:
    def __init__(self, app) -> None:
        self.app = app
        self.cookies: dict[str, str] = {}

    def _encode_multipart(self, files: dict[str, tuple[str, bytes, str]], data: Optional[dict[str, str]] = None) -> tuple[bytes, str]:
        boundary = f"----AutoSphereBoundary{uuid.uuid4().hex}"
        chunks: list[bytes] = []
        if data:
            for k, v in data.items():
                chunks.append(
                    f"--{boundary}\r\nContent-Disposition: form-data; name=\"{k}\"\r\n\r\n{v}\r\n".encode("utf-8")
                )
        for field, (filename, content, mime) in files.items():
            chunks.append(
                (
                    f"--{boundary}\r\n"
                    f"Content-Disposition: form-data; name=\"{field}\"; filename=\"{filename}\"\r\n"
                    f"Content-Type: {mime}\r\n\r\n"
                ).encode("utf-8")
                + content
                + b"\r\n"
            )
        chunks.append(f"--{boundary}--\r\n".encode("utf-8"))
        return b"".join(chunks), f"multipart/form-data; boundary={boundary}"

    def request(
        self,
        method: str,
        path: str,
        json_body: Any = None,
        params: Optional[dict[str, Any]] = None,
        files: Optional[dict[str, tuple[str, bytes, str]]] = None,
        form_data: Optional[dict[str, str]] = None,
        headers: Optional[dict[str, str]] = None,
    ) -> TestResponse:
        raw_path, _, raw_qs = path.partition("?")
        if params:
            clean = {k: v for k, v in params.items() if v is not None}
            qs = urlencode(clean)
            raw_qs = f"{raw_qs}&{qs}" if raw_qs else qs

        req_headers: list[tuple[bytes, bytes]] = [(b"host", b"testserver")]
        if self.cookies:
            cookie_str = "; ".join(f"{k}={v}" for k, v in self.cookies.items())
            req_headers.append((b"cookie", cookie_str.encode("latin-1")))
        if headers:
            for k, v in headers.items():
                req_headers.append((k.lower().encode("latin-1"), v.encode("latin-1")))

        body = b""
        if files is not None:
            body, ctype = self._encode_multipart(files, form_data)
            req_headers.append((b"content-type", ctype.encode("latin-1")))
        elif json_body is not None:
            body = json.dumps(json_body).encode("utf-8")
            req_headers.append((b"content-type", b"application/json"))
        req_headers.append((b"content-length", str(len(body)).encode("latin-1")))

        scope = {
            "type": "http",
            "asgi": {"version": "3.0", "spec_version": "2.4"},
            "http_version": "1.1",
            "method": method.upper(),
            "scheme": "http",
            "path": raw_path,
            "raw_path": raw_path.encode("utf-8"),
            "query_string": raw_qs.encode("utf-8"),
            "headers": req_headers,
            "client": ("127.0.0.1", 50000),
            "server": ("testserver", 80),
        }

        async def _run() -> TestResponse:
            sent_body = False
            response_done = asyncio.Event()
            status_code = 500
            resp_headers: dict[str, str] = {}
            resp_chunks: list[bytes] = []

            async def receive() -> dict[str, Any]:
                nonlocal sent_body
                if not sent_body:
                    sent_body = True
                    return {"type": "http.request", "body": body, "more_body": False}
                await response_done.wait()
                return {"type": "http.disconnect"}

            async def send(message: dict[str, Any]) -> None:
                nonlocal status_code
                if message["type"] == "http.response.start":
                    status_code = message["status"]
                    for k_b, v_b in message.get("headers", []):
                        k = k_b.decode("latin-1").lower()
                        v = v_b.decode("latin-1")
                        if k == "set-cookie":
                            c = SimpleCookie()
                            c.load(v)
                            for ck, morsel in c.items():
                                if morsel["max-age"] == "0" or morsel.value == "":
                                    self.cookies.pop(ck, None)
                                else:
                                    self.cookies[ck] = morsel.value
                        resp_headers[k] = v
                elif message["type"] == "http.response.body":
                    resp_chunks.append(message.get("body", b""))
                    if not message.get("more_body", False):
                        response_done.set()

            await self.app(scope, receive, send)
            return TestResponse(status_code=status_code, headers=resp_headers, body=b"".join(resp_chunks))

        return asyncio.run(_run())

    def get(self, path: str, **kw: Any) -> TestResponse:
        return self.request("GET", path, **kw)

    def post(self, path: str, **kw: Any) -> TestResponse:
        return self.request("POST", path, **kw)

    def put(self, path: str, **kw: Any) -> TestResponse:
        return self.request("PUT", path, **kw)

    def patch(self, path: str, **kw: Any) -> TestResponse:
        return self.request("PATCH", path, **kw)


def make_test_env():
    td = tempfile.TemporaryDirectory()
    root = Path(td.name)
    settings = load_settings(root / "test.db", root / "uploads")
    run_migrations(settings)
    app = create_app(settings)
    return td, settings, app


def tiny_png_bytes() -> bytes:
    import io
    from PIL import Image

    buf = io.BytesIO()
    Image.new("RGB", (24, 24), color=(30, 90, 190)).save(buf, format="PNG")
    return buf.getvalue()
