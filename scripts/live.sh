#!/usr/bin/env bash
set -euo pipefail
origin=https://davidmcqueston.com
verify() {
  local page
  for page in site-version.txt index.html projects.html writing.html chat.html; do
    case "$page" in
      index.html) route=/ ;;
      *) route="/${page%.html}" ;;
    esac
    curl -fsS --max-time 25 --compressed "$origin$route?release=$GITHUB_SHA" -o "$RUNNER_TEMP/live" || return 1
    cmp -s "$RUNNER_TEMP/live" "out/$page" || { echo "$page has not matched yet"; return 1; }
  done
}
for delay in 0 3 6 12 24 40; do
  sleep "$delay"
  if verify; then
    echo "Verified release $GITHUB_SHA on $origin"
    exit 0
  fi
done
echo "The website did not match the built release. Check Cloudflare before retrying."
exit 1
