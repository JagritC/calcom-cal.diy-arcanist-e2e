#!/usr/bin/env bash
set -euo pipefail

corepack enable
export YARN_HTTP_TIMEOUT=1200000
yarn install --immutable
yarn prisma generate
yarn prisma migrate deploy
yarn workspace @calcom/prisma seed-app-store
yarn turbo run copy-app-store-static --filter=@calcom/web
exec yarn workspace @calcom/web exec next dev --turbopack --hostname 0.0.0.0 --port 3000
