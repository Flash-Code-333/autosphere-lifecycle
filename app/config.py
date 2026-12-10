"""Application configuration loaded from environment variables with safe dev defaults."""

from __future__ import annotations

import os
import secrets
from dataclasses import dataclass
from pathlib import Path
from typing import Optional

BASE_DIR = Path(__file__).resolve().parent.parent
PLACEHOLDER_SECRET = "replace-with-secure-random-secret-at-least-32-chars"


def _load_dotenv_if_present() -> None:
    env_path = BASE_DIR / ".env"
    if not env_path.is_file():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        os.environ.setdefault(key, value)


_load_dotenv_if_present()


def _resolve_path(env_val: str, default_rel: str) -> Path:
    raw = env_val.strip() if env_val else default_rel
    p = Path(raw)
    return p if p.is_absolute() else (BASE_DIR / p)


def _resolve_secret_key(app_env: str, db_path: Path) -> str:
    env_secret = os.environ.get("APP_SECRET_KEY", "").strip()
    if env_secret and env_secret != PLACEHOLDER_SECRET and len(env_secret) >= 24:
        return env_secret
    if app_env != "development":
        raise RuntimeError("APP_SECRET_KEY must be set to a strong secret when APP_ENV != development.")
    secret_file = db_path.parent / ".dev_secret"
    secret_file.parent.mkdir(parents=True, exist_ok=True)
    if secret_file.is_file():
        saved = secret_file.read_text(encoding="utf-8").strip()
        if len(saved) >= 24:
            return saved
    generated = secrets.token_urlsafe(48)
    secret_file.write_text(generated, encoding="utf-8")
    try:
        os.chmod(secret_file, 0o600)
    except OSError:
        pass
    return generated


@dataclass(frozen=True)
class Settings:
    app_name: str
    app_env: str
    app_host: str
    app_port: int
    secret_key: str
    database_path: Path
    upload_dir: Path
    migrations_dir: Path
    static_dir: Path
    max_upload_bytes: int
    session_ttl_hours: int
    cookie_secure: bool
    default_inspection_fee_car: float
    default_inspection_fee_bike: float
    default_parts_commission_rate: float
    default_inspection_commission_rate: float
    enable_demo_role_hint: bool


def load_settings(database_path_override: Optional[Path] = None, upload_dir_override: Optional[Path] = None) -> Settings:
    app_env = os.environ.get("APP_ENV", "development").strip().lower() or "development"
    db_path = database_path_override or _resolve_path(os.environ.get("DATABASE_PATH", ""), "data/autosphere.db")
    upload_dir = upload_dir_override or _resolve_path(os.environ.get("UPLOAD_DIR", ""), "data/uploads")
    db_path.parent.mkdir(parents=True, exist_ok=True)
    upload_dir.mkdir(parents=True, exist_ok=True)

    max_mb = int(os.environ.get("MAX_UPLOAD_SIZE_MB", "5"))
    return Settings(
        app_name=os.environ.get("APP_NAME", "AutoSphere Lifecycle Prototype"),
        app_env=app_env,
        app_host=os.environ.get("APP_HOST", "127.0.0.1"),
        app_port=int(os.environ.get("APP_PORT", "8000")),
        secret_key=_resolve_secret_key(app_env, db_path),
        database_path=db_path,
        upload_dir=upload_dir,
        migrations_dir=BASE_DIR / "migrations",
        static_dir=BASE_DIR / "static",
        max_upload_bytes=max_mb * 1024 * 1024,
        session_ttl_hours=int(os.environ.get("SESSION_TTL_HOURS", "24")),
        cookie_secure=os.environ.get("COOKIE_SECURE", "false").lower() == "true",
        default_inspection_fee_car=float(os.environ.get("DEFAULT_INSPECTION_FEE_CAR", "1499")),
        default_inspection_fee_bike=float(os.environ.get("DEFAULT_INSPECTION_FEE_BIKE", "699")),
        default_parts_commission_rate=float(os.environ.get("DEFAULT_PARTS_COMMISSION_RATE", "0.05")),
        default_inspection_commission_rate=float(os.environ.get("DEFAULT_INSPECTION_COMMISSION_RATE", "0.15")),
        enable_demo_role_hint=os.environ.get("ENABLE_DEMO_ROLE_HINT", "true").lower() == "true",
    )
