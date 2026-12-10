#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export APP_HOST="${APP_HOST:-0.0.0.0}"
export APP_PORT="${APP_PORT:-8000}"
if [ -x ".venv/bin/python" ]; then
  PY_BIN=".venv/bin/python"
else
  PY_BIN="python3"
fi
exec "$PY_BIN" -m uvicorn app.main:app --host "$APP_HOST" --port "$APP_PORT" --reload
