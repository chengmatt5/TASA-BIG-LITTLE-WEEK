#!/usr/bin/env bash
set -euo pipefail

# Usage:
# DATABASE_URL="postgres://user:pass@host:port/db?sslmode=require" API_URL="https://your-backend" ./backend/scripts/run_schema_and_test.sh

SCRIPT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
SCHEMA_PATH="$SCRIPT_DIR/../schema.sql"

API_URL="${API_URL:-http://localhost:4000}"

if [ -z "${DATABASE_URL:-}" ]; then
  echo "ERROR: DATABASE_URL must be set. Example: export DATABASE_URL=\"postgres://user:pass@host:port/db?sslmode=require\""
  exit 1
fi

if [ ! -f "$SCHEMA_PATH" ]; then
  echo "ERROR: schema.sql not found at $SCHEMA_PATH"
  exit 1
fi

echo "Applying DB schema from $SCHEMA_PATH..."
psql "$DATABASE_URL" -f "$SCHEMA_PATH"

echo "Waiting for API at $API_URL/health..."
# wait up to 30s for health
for i in {1..30}; do
  if curl -sSf "$API_URL/health" >/dev/null 2>&1; then
    echo "API healthy"
    break
  fi
  sleep 1
done

echo "Testing registration endpoint..."
TEST_EMAIL="tasatime-test+$(date +%s)@example.com"
RESPONSE_FILE=$(mktemp)
set +e
curl -sS -X POST "$API_URL/api/auth/register" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"$TEST_EMAIL\",\"password\":\"testpass\",\"name\":\"TasaTest\"}" -o "$RESPONSE_FILE" -w "%{http_code}"
CURL_CODE=$?
set -e

echo "Registration response (body):"
cat "$RESPONSE_FILE"
rm -f "$RESPONSE_FILE"

echo "Done. If the registration returned a token, the deploy + API are functioning." 
