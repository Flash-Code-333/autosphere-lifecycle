#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export APP_HOST="${APP_HOST:-127.0.0.1}"
export APP_PORT="${APP_PORT:-8000}"
exec python3 -m uvicorn app.main:app --host "$APP_HOST" --port "$APP_PORT" --reload
