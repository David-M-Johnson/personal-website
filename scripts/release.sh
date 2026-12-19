#!/usr/bin/env bash
set -euo pipefail
: "${CLOUDFLARE_API_TOKEN:?Missing deployment token}" "${CLOUDFLARE_ACCOUNT_ID:?Missing Cloudflare account ID}"
test "$GITHUB_REPOSITORY" = David-M-Johnson/personal-website
test "$GITHUB_REF" = refs/heads/main
test "$GITHUB_EVENT_NAME" = push
test "$(cat out/site-version.txt)" = "$GITHUB_SHA"
# Versions leave the existing DNS, custom domain, and triggers alone.
cli="$RUNNER_TEMP/deployer/node_modules/.bin/wrangler"
export NO_COLOR=1 WRANGLER_SEND_METRICS=false
"$cli" versions upload --message "GitHub $GITHUB_SHA" | tee "$RUNNER_TEMP/upload.log"
version=$(awk '/Worker Version ID:/ {print $NF}' "$RUNNER_TEMP/upload.log")
[[ "$version" =~ ^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$ ]]
"$cli" versions deploy "$version@100%" --yes --message "GitHub $GITHUB_SHA"
