"""FastAPI application entry point, migrations lifecycle, security headers, and SPA shell serving."""

from __future__ import annotations

import os
from contextlib import asynccontextmanager
from typing import Optional
from fastapi import FastAPI, HTTPException, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

from app.adapters import supabase_rest
from app.config import Settings, load_settings
from app.db import check_database_health, register_database_target, run_migrations
from app.routers import (
    admin,
    auth,
    catalog,
    chat,
    communication,
    files,
    garage,
    inspections,
    marketplace,
    orders,
    parts,
    reverse_auction,
    vehicle_want,
)


def create_app(settings_override: Optional[Settings] = None) -> FastAPI:
    settings = settings_override or load_settings()
    register_database_target(settings)

    @asynccontextmanager
    async def lifespan(app: FastAPI):
        if os.environ.get("SKIP_MIGRATIONS_ON_STARTUP", "").lower() not in ("1", "true", "yes"):
            run_migrations(settings)
        yield

    app = FastAPI(
        title=settings.app_name,
        description="Unified automotive marketplace & lifecycle platform (Discover -> Inspect -> Buy -> Own -> Maintain -> Repair -> Resell).",
        version="1.0.0",
        lifespan=lifespan,
    )
    app.state.settings = settings

    app.add_middleware(GZipMiddleware, minimum_size=1024)
    if settings.cors_origins:
        app.add_middleware(
            CORSMiddleware,
            allow_origins=list(settings.cors_origins),
            allow_credentials=True,
            allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
            allow_headers=["*"],
        )

    @app.middleware("http")
    async def add_security_headers(request: Request, call_next):
        response = await call_next(request)
        response.headers.setdefault("X-Content-Type-Options", "nosniff")
        response.headers.setdefault("X-Frame-Options", "SAMEORIGIN")
        response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
        if request.url.path.startswith("/static/build/") or response.headers.get("content-type", "").startswith("text/html"):
            response.headers.setdefault("Cache-Control", "no-cache, must-revalidate")
        elif (
            request.method == "GET"
            and response.status_code == 200
            and not request.cookies.get("autosphere_session")
            and (
                request.url.path.startswith("/api/catalog/")
                or request.url.path.startswith("/api/bikes/")
                or (request.url.path == "/api/listings" or (request.url.path.startswith("/api/listings/") and request.url.path[14:].isdigit()))
            )
        ):
            response.headers.setdefault("Cache-Control", "public, max-age=120, stale-while-revalidate=300")
        if settings.app_env == "production":
            response.headers.setdefault("Strict-Transport-Security", "max-age=31536000; includeSubDomains")
        return response

    @app.exception_handler(Exception)
    async def unhandled_exception_handler(request: Request, exc: Exception):
        # Never leak stack traces to end users
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={"detail": "An unexpected internal error occurred. Please try again."},
        )

    @app.get("/api/health")
    def health_check():
        if supabase_rest.is_rest_fallback_enabled(settings):
            return {
                "status": "ok",
                "app_name": settings.app_name,
                "environment": settings.app_env,
                "database": {"connected": True, "backend": "supabase_rest"},
                "supabase_configured": True,
            }
        try:
            db_status = check_database_health(settings)
        except Exception:
            return JSONResponse(
                status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                content={"status": "degraded", "database": {"connected": False}},
            )
        return {
            "status": "ok",
            "app_name": settings.app_name,
            "environment": settings.app_env,
            "database": db_status,
            "supabase_configured": bool(settings.supabase_url),
        }

    app.include_router(auth.router)
    app.include_router(chat.router)
    app.include_router(files.router)
    app.include_router(marketplace.router)
    app.include_router(marketplace.bikes_router)
    app.include_router(catalog.router)
    app.include_router(vehicle_want.router)
    app.include_router(inspections.router)
    app.include_router(garage.router)
    app.include_router(parts.router)
    app.include_router(reverse_auction.router)
    app.include_router(communication.router)
    app.include_router(orders.router)
    app.include_router(admin.router)

    if settings.static_dir.is_dir():
        app.mount("/static", StaticFiles(directory=str(settings.static_dir)), name="static")

    @app.get("/{full_path:path}", include_in_schema=False)
    def serve_spa(full_path: str):
        if full_path.startswith("api/") or full_path == "api":
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="API endpoint not found.")
        index_file = settings.static_dir / "index.html"
        if not index_file.is_file():
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Frontend index not found.")
        return FileResponse(str(index_file))

    return app


app = create_app()
