#!/usr/bin/env bash
set -euo pipefail
export NEXT_TELEMETRY_DISABLED=1
export NEXT_PUBLIC_API_ORIGIN=https://david-cite-api-gvyzwp77za-uk.a.run.app
# This is a second line of defense. Never stage a private file in the first place.
if git ls-files | grep -Eiq '(^|/)(corpus|\.david_cite|\.gcloud|\.env[^/]*|\.published|out|\.next|site_uploads)(/|$)|\.(sqlite3?|db|pdf|pem|key)$|^.+/.*\.md$'; then
  echo "A private or generated path was tracked. Refusing to deploy."
  exit 1
fi
npm ci --no-audit --no-fund
npm run test:terminal
python3 scripts/published.py
npm run build
grep -q "Send me a voice memo" out/index.html
grep -q "Your email\|email me" out/index.html
if grep -qi "mailto:" out/index.html; then echo "Direct email link restored unexpectedly"; exit 1; fi
python3 scripts/published.py --verify
printf '%s\n' "$GITHUB_SHA" > out/site-version.txt
