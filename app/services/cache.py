"""Lightweight thread-safe in-memory TTL cache for read-heavy public endpoints."""

from __future__ import annotations

import threading
import time
from typing import Any, Optional

_LOCK = threading.Lock()
_STORE: dict[str, tuple[float, Any]] = {}


def cache_get(key: str) -> Optional[Any]:
    now = time.monotonic()
    with _LOCK:
        entry = _STORE.get(key)
        if entry is None:
            return None
        expires_at, value = entry
        if expires_at <= now:
            _STORE.pop(key, None)
            return None
        return value


def cache_set(key: str, value: Any, ttl_seconds: float) -> Any:
    expires_at = time.monotonic() + max(0.1, ttl_seconds)
    with _LOCK:
        if len(_STORE) > 512:
            # Evict expired entries first, then oldest if still large
            now = time.monotonic()
            expired = [k for k, (exp, _) in _STORE.items() if exp <= now]
            for k in expired:
                _STORE.pop(k, None)
            if len(_STORE) > 512:
                _STORE.clear()
        _STORE[key] = (expires_at, value)
    return value


def cache_invalidate_prefix(prefix: str) -> None:
    with _LOCK:
        keys = [k for k in _STORE if k.startswith(prefix)]
        for k in keys:
            _STORE.pop(k, None)


def db_cache_scope(target: Any) -> str:
    """Stable namespace key per database target so isolated test DBs never share cache entries."""
    return str(target)
