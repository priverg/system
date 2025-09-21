#!/usr/bin/env bash
set -euo pipefail

# Basic health check script
# Checks: backend HTTP health, Postgres readiness, Redis availability

ROOT_DIR=$(cd "$(dirname "$0")/.." && pwd)
cd "$ROOT_DIR/.."

# Load env if exists
if [ -f .env ]; then
  set -a
  source .env
  set +a
fi

OK=true

# Backend check
BACKEND_URL=${BACKEND_URL:-http://localhost:8080}
echo "Checking backend: $BACKEND_URL"
if curl -fsS "$BACKEND_URL/actuator/health" >/dev/null 2>&1; then
  echo "BACKEND: OK"
else
  if curl -fsS "$BACKEND_URL/api/" >/dev/null 2>&1; then
    echo "BACKEND: API reachable (no actuator)"
  else
    echo "BACKEND: UNREACHABLE"
    OK=false
  fi
fi

# Postgres (docker)
DB_CONTAINER=$(docker-compose ps -q db 2>/dev/null || true)
if [ -n "$DB_CONTAINER" ]; then
  echo "Checking Postgres container ($DB_CONTAINER)"
  if docker exec "$DB_CONTAINER" pg_isready -U ${DB_USER:-postgres} >/dev/null 2>&1; then
    echo "POSTGRES: OK"
  else
    echo "POSTGRES: UNHEALTHY"
    OK=false
  fi
else
  echo "POSTGRES container not running"
  OK=false
fi

# Redis check
REDIS_CONTAINER=$(docker-compose ps -q redis 2>/dev/null || true)
if [ -n "$REDIS_CONTAINER" ]; then
  if docker exec "$REDIS_CONTAINER" redis-cli ping >/dev/null 2>&1; then
    echo "REDIS: OK"
  else
    echo "REDIS: UNHEALTHY"
    OK=false
  fi
else
  echo "REDIS container not running"
  OK=false
fi

if [ "$OK" = true ]; then
  echo "HEALTH CHECK: ALL OK"
  exit 0
else
  echo "HEALTH CHECK: ISSUES DETECTED"
  exit 2
fi