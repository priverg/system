#!/usr/bin/env bash
set -euo pipefail

# Graceful stop script
# Usage: ./deployment/scripts/stop.sh

cd "$(cd "$(dirname "$0")/.." && pwd)/.."

echo "Stopping services..."
docker-compose down

echo "Services stopped."