#!/usr/bin/env bash
# QA screenshots of the New Year's guide (and the pop-up guide for comparison) at the
# brief's viewport widths, using headless Chrome against a running local server.
#   research/nye-2027/tools/screenshots.sh http://localhost:3100 /path/to/outdir
set -uo pipefail
BASE="${1:-http://localhost:3100}"
OUT="${2:-$(cd "$(dirname "$0")/.." && pwd)/qa/screenshots}"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p "$OUT"
for page in new-years-eve-milwaukee christmas-pop-up-bars-milwaukee; do
  for w in 375 390 430 768 1024 1440; do
    h=$(( w < 500 ? 7000 : 5000 ))
    "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
      --window-size=${w},${h} --virtual-time-budget=6000 \
      --screenshot="$OUT/${page}-${w}.png" "$BASE/$page" >/dev/null 2>&1 \
      && echo "✓ $page @ ${w}px" || echo "✗ $page @ ${w}px"
  done
done
