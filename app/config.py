"""Application configuration loaded from environment variables with safe dev defaults."""

from __future__ import annotations

import os
import secrets
from dataclasses import dataclass, field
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


def _normalize_database_url(raw: str) -> Optional[str]:
    val = (raw or "").strip()
    if not val or "[YOUR-DB-PASSWORD]" in val or "replace-with-" in val:
        return None
    if val.startswith("postgres://"):
        return "postgresql://" + val[len("postgres://") :]
    return val


def _is_vercel() -> bool:
    return bool(os.environ.get("VERCEL") or os.environ.get("VERCEL_ENV"))


def _resolve_secret_key(app_env: str, db_path: Path) -> str:
    env_secret = os.environ.get("APP_SECRET_KEY", "").strip()
    if env_secret and env_secret != PLACEHOLDER_SECRET and len(env_secret) >= 24:
        return env_secret
    if app_env != "development":
        raise RuntimeError("APP_SECRET_KEY must be set to a strong secret when APP_ENV != development.")
    secret_dir = Path("/tmp/autosphere") if _is_vercel() else db_path.parent
    secret_file = secret_dir / ".dev_secret"
    try:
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
    except OSError:
        return secrets.token_urlsafe(48)


def _parse_csv(raw: str) -> tuple[str, ...]:
    return tuple(part.strip() for part in (raw or "").split(",") if part.strip())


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
    pg_migrations_dir: Path
    static_dir: Path
    max_upload_bytes: int
    session_ttl_hours: int
    cookie_secure: bool
    default_inspection_fee_bike: float
    default_parts_commission_rate: float
    default_inspection_commission_rate: float
    enable_demo_role_hint: bool
    database_url: Optional[str] = None
    supabase_url: Optional[str] = None
    supabase_project_ref: Optional[str] = None
    supabase_publishable_key: Optional[str] = None
    supabase_anon_key: Optional[str] = None
    groq_api_key: Optional[str] = None
    groq_model: str = "llama-3.3-70b-versatile"
    cors_origins: tuple[str, ...] = field(default_factory=tuple)

    @property
    def is_postgres(self) -> bool:
        return bool(self.database_url)


def load_settings(database_path_override: Optional[Path] = None, upload_dir_override: Optional[Path] = None) -> Settings:
    app_env = os.environ.get("APP_ENV", "development").strip().lower() or "development"
    default_db = "/tmp/autosphere.db" if _is_vercel() else "data/autosphere.db"
    default_uploads = "/tmp/uploads" if _is_vercel() else "data/uploads"
    db_path = database_path_override or _resolve_path(os.environ.get("DATABASE_PATH", ""), default_db)
    upload_dir = upload_dir_override or _resolve_path(os.environ.get("UPLOAD_DIR", ""), default_uploads)
    try:
        db_path.parent.mkdir(parents=True, exist_ok=True)
        upload_dir.mkdir(parents=True, exist_ok=True)
    except OSError:
        pass

    # Keep isolated test environments strictly on their temp SQLite database unless explicitly overridden.
    database_url = None if database_path_override is not None else _normalize_database_url(os.environ.get("DATABASE_URL", ""))
    max_mb = int(os.environ.get("MAX_UPLOAD_SIZE_MB", "5"))
    cookie_secure_env = os.environ.get("COOKIE_SECURE", "").strip().lower()
    cookie_secure = (cookie_secure_env == "true") if cookie_secure_env else (app_env == "production")

    return Settings(
        app_name=os.environ.get("APP_NAME", "AutoSphere Moto"),
        app_env=app_env,
        app_host=os.environ.get("APP_HOST", "127.0.0.1"),
        app_port=int(os.environ.get("APP_PORT", "8000")),
        secret_key=_resolve_secret_key(app_env, db_path),
        database_path=db_path,
        upload_dir=upload_dir,
        migrations_dir=BASE_DIR / "migrations",
        pg_migrations_dir=BASE_DIR / "migrations_pg",
        static_dir=BASE_DIR / "static",
        max_upload_bytes=max_mb * 1024 * 1024,
        session_ttl_hours=int(os.environ.get("SESSION_TTL_HOURS", "24")),
        cookie_secure=cookie_secure,
        default_inspection_fee_bike=float(os.environ.get("DEFAULT_INSPECTION_FEE_BIKE", "699")),
        default_parts_commission_rate=float(os.environ.get("DEFAULT_PARTS_COMMISSION_RATE", "0.05")),
        default_inspection_commission_rate=float(os.environ.get("DEFAULT_INSPECTION_COMMISSION_RATE", "0.15")),
        enable_demo_role_hint=os.environ.get("ENABLE_DEMO_ROLE_HINT", "true").lower() == "true",
        database_url=database_url,
        supabase_url=os.environ.get("SUPABASE_URL", "").strip() or None,
        supabase_project_ref=os.environ.get("SUPABASE_PROJECT_REF", "").strip() or None,
        supabase_publishable_key=os.environ.get("SUPABASE_PUBLISHABLE_KEY", "").strip() or None,
        supabase_anon_key=os.environ.get("SUPABASE_ANON_KEY", "").strip() or None,
        groq_api_key=os.environ.get("GROQ_API_KEY", "").strip() or None,
        groq_model=os.environ.get("GROQ_MODEL", "llama-3.3-70b-versatile").strip() or "llama-3.3-70b-versatile",
        cors_origins=_parse_csv(os.environ.get("CORS_ORIGINS", "")),
    )
