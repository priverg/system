#!/usr/bin/env bash
set -euo pipefail

# Restart with minimal downtime by pulling new images and doing recreate
# Usage: ./deployment/scripts/restart.sh

cd "$(cd "$(dirname "$0")/.." && pwd)/.."

echo "Pulling latest images and recreating containers..."
docker-compose pull --ignore-pull-failures || true
docker-compose up -d --remove-orphans --build

echo "Restart completed."