#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
DIST_ROOT="${DIST_ROOT:-$PROJECT_ROOT/../dist-center}"
PROJECT_SLUG="${PROJECT_SLUG:-law-firm-clients}"

COMPOSE_SRC="$PROJECT_ROOT/docker/docker-compose.yml"
ENV_SRC="$PROJECT_ROOT/docker/.env.example"
INIT_DB_SRC="$PROJECT_ROOT/scripts/init-db"
SCHEMA_SRC="$PROJECT_ROOT/backend/src/main/resources/schema.sql"
DATA_SRC="$PROJECT_ROOT/backend/src/main/resources/data.sql"
SECRETS_SRC=""
for candidate in \
  "$PROJECT_ROOT/scripts/init-secrets.sh" \
  "$PROJECT_ROOT/deploy/init-secrets.sh" \
  "$PROJECT_ROOT/docker/secrets/init-secrets.sh"
do
  if [[ -f "$candidate" ]]; then
    SECRETS_SRC="$candidate"
    break
  fi
done

COMPOSE_DEST="$DIST_ROOT/assets/compose/$PROJECT_SLUG"
SCRIPTS_DEST="$DIST_ROOT/assets/scripts"

mkdir -p "$COMPOSE_DEST/secrets" "$SCRIPTS_DEST/init-db"

cp "$COMPOSE_SRC" "$COMPOSE_DEST/docker-compose.yml"
if [[ -f "$ENV_SRC" ]]; then
  cp "$ENV_SRC" "$COMPOSE_DEST/.env.example"
fi
if [[ -n "$SECRETS_SRC" ]]; then
  cp "$SECRETS_SRC" "$COMPOSE_DEST/secrets/init-secrets.sh"
fi
if [[ -f "$SCHEMA_SRC" ]]; then
  cp "$SCHEMA_SRC" "$COMPOSE_DEST/schema.sql"
fi
if [[ -f "$DATA_SRC" ]]; then
  cp "$DATA_SRC" "$COMPOSE_DEST/data.sql"
fi

if [[ -d "$INIT_DB_SRC" ]]; then
  if command -v rsync >/dev/null 2>&1; then
    rsync -a --delete "$INIT_DB_SRC/" "$SCRIPTS_DEST/init-db/"
  else
    rm -rf "$SCRIPTS_DEST/init-db"
    mkdir -p "$SCRIPTS_DEST/init-db"
    cp -R "$INIT_DB_SRC"/. "$SCRIPTS_DEST/init-db/"
  fi
  tar -czf "$SCRIPTS_DEST/${PROJECT_SLUG}-init-db.tar.gz" -C "$SCRIPTS_DEST" init-db
fi

cat <<EOF
Synced distribution-center assets.
Dist root: $DIST_ROOT
Project: $PROJECT_SLUG
Compose: $COMPOSE_DEST/docker-compose.yml
Schema: $COMPOSE_DEST/schema.sql
Seed: $COMPOSE_DEST/data.sql
EOF
