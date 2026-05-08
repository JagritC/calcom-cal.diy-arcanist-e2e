#!/usr/bin/env bash
set -euo pipefail

corepack enable
yarn config set httpTimeout 1200000
yarn install --immutable
yarn prisma generate
yarn prisma migrate deploy --schema packages/prisma/schema.prisma
yarn workspace @calcom/prisma seed-app-store
yarn turbo run copy-app-store-static --filter=@calcom/web
exec yarn workspace @calcom/web exec next dev --turbopack --hostname 0.0.0.0 --port 3000
