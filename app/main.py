"""FastAPI application entry point, migrations lifecycle, security headers, and SPA shell serving."""

from __future__ import annotations

from contextlib import asynccontextmanager
from typing import Optional
from fastapi import FastAPI, HTTPException, Request, status
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

from app.config import Settings, load_settings
from app.db import run_migrations
from app.routers import (
    admin,
    auth,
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

    @asynccontextmanager
    async def lifespan(app: FastAPI):
        run_migrations(settings)
        yield

    app = FastAPI(
        title=settings.app_name,
        description="Zero-cost academic prototype for the complete automotive lifecycle (Discover -> Inspect -> Buy -> Own -> Maintain -> Repair -> Resell).",
        version="0.1.0",
        lifespan=lifespan,
    )
    app.state.settings = settings

    @app.middleware("http")
    async def add_security_headers(request: Request, call_next):
        response = await call_next(request)
        response.headers.setdefault("X-Content-Type-Options", "nosniff")
        response.headers.setdefault("X-Frame-Options", "SAMEORIGIN")
        response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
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
        return {"status": "ok", "prototype": True, "app_name": settings.app_name}

    app.include_router(auth.router)
    app.include_router(files.router)
    app.include_router(marketplace.router)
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
