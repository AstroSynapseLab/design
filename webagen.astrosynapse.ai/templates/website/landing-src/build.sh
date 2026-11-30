#!/usr/bin/env bash
# Rebuild the prototype's landing page (prototype/landing.html + prototype/landing/) from the web-a-gen source.
#
#   webagen.astrosynapse.ai/templates/website/landing-src/build.sh /path/to/web-a-gen
#
# Then run `python3 build.py` in the design repo root and commit.
set -euo pipefail

SRC="$(cd "$(dirname "$0")" && pwd)"
PROTO="$(cd "$SRC/../prototype" && pwd)"
WEB="$(cd "${1:?usage: build.sh /path/to/web-a-gen}/web" && pwd)"
TMP="$WEB/.design-landing"

[ -d "$WEB/node_modules" ] || (cd "$WEB" && npm ci --no-audit --no-fund)
mkdir -p "$TMP"
cp "$SRC/landing.html" "$SRC/landing.tsx" "$SRC/vite.config.ts" "$TMP/"

# Replace the previous build's assets only.
[ -d "$PROTO/landing" ] && find "$PROTO/landing" -mindepth 1 -delete
(cd "$WEB" && OUT_DIR="$PROTO" npx vite build --config "$TMP/vite.config.ts")
# A classic deferred script and plain stylesheet link, so the page loads from file:// too.
sed -i -e 's/<script type="module" crossorigin /<script defer /' -e 's/ crossorigin / /g' "$PROTO/landing.html"
find "$TMP" -mindepth 1 -delete && rmdir "$TMP"

echo "Built $PROTO/landing.html from web-a-gen $(git -C "$WEB" rev-parse --short HEAD)"
