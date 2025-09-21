#!/usr/bin/env bash
set -euo pipefail

# Backup Postgres database from docker-compose
# Usage: ./deployment/scripts/backup.sh [output-dir]

OUTPUT_DIR=${1:-backups}
mkdir -p "$OUTPUT_DIR"

TIMESTAMP=$(date -u +"%Y%m%dT%H%M%SZ")
FILENAME="seat_booking_backup_$TIMESTAMP.sql"

DB_CONTAINER=$(docker-compose ps -q db 2>/dev/null || true)
if [ -z "$DB_CONTAINER" ]; then
  echo "Postgres container not found. Are services running?" && exit 1
fi

echo "Running pg_dump inside container $DB_CONTAINER..."
docker exec -i "$DB_CONTAINER" pg_dump -U ${DB_USER:-postgres} ${DB_NAME:-seat_booking} > "$OUTPUT_DIR/$FILENAME"

echo "Backup saved to $OUTPUT_DIR/$FILENAME"