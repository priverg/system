#!/usr/bin/env bash
set -euo pipefail

# One-click start script for 좌석-예매-시스템-4f755b87
# Usage: ./deployment/scripts/start.sh

ROOT_DIR=$(cd "$(dirname "$0")/.." && pwd)
cd "$ROOT_DIR/.."

# Ensure env exists
if [ ! -f .env ]; then
  echo ".env file not found in project root. Copying .env.example to .env"
  if [ -f .env.example ]; then
    cp .env.example .env
  else
    echo "No .env.example found. Please create a .env file with required values." && exit 1
  fi
fi

echo "Starting services via docker-compose..."
docker-compose pull --ignore-pull-failures || true
docker-compose up -d --remove-orphans --build

echo "Waiting for services to become healthy..."
# Wait a few seconds for services to start
sleep 6

docker ps --filter "name=seat-booking" --format "{{.Names}}: {{.Status}}"

echo "All services started. Use deployment/scripts/health-check.sh to verify service health."