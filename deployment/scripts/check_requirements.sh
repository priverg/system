#!/usr/bin/env bash
set -euo pipefail

# Check required tools for running project locally
REQUIRED=(docker docker-compose jq curl)
MISSING=()
for cmd in "${REQUIRED[@]}"; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    MISSING+=("$cmd")
  fi
done

if [ ${#MISSING[@]} -eq 0 ]; then
  echo "All required tools are installed."
  docker --version
  docker-compose --version || true
else
  echo "Missing required tools: ${MISSING[*]}"
  exit 1
fi