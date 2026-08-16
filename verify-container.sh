#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# Verifies a running portfolio container.
#
#   docker run --rm -p 8080:80 muhammad-mujtaba-portfolio
#   ./verify-container.sh
#
# Optional: ./verify-container.sh http://localhost:3000
# ---------------------------------------------------------------------------
set -uo pipefail

BASE="${1:-http://localhost:8080}"
pass=0; fail=0

check() { # name expected actual
  if [ "$2" = "$3" ]; then
    printf '  \033[32m✓\033[0m %-42s %s\n' "$1" "$3"; pass=$((pass+1))
  else
    printf '  \033[31m✗\033[0m %-42s got %s, want %s\n' "$1" "$3" "$2"; fail=$((fail+1))
  fi
}

code() { curl -s -o /dev/null -w '%{http_code}' "$1"; }

echo
echo "Verifying $BASE"
echo

echo "Routing"
check "home page"            200 "$(code "$BASE/")"
check "deep link (SPA)"      200 "$(code "$BASE/work/multi-agent-research-assistant")"
check "deep link (SPA)"      200 "$(code "$BASE/work/brain-tumor-predictor")"
check "health endpoint"      200 "$(code "$BASE/healthz")"
check "missing asset → 404"  404 "$(code "$BASE/assets/does-not-exist.js")"

echo
echo "Assets"
check "favicon"              200 "$(code "$BASE/favicon.svg")"
check "open graph image"     200 "$(code "$BASE/og.png")"

ASSET=$(curl -s "$BASE/" | grep -oE '/assets/[A-Za-z0-9._-]+\.js' | head -1)
if [ -n "$ASSET" ]; then
  check "hashed js bundle"   200 "$(code "$BASE$ASSET")"
  cc=$(curl -sI "$BASE$ASSET" | tr -d '\r' | awk -F': ' 'tolower($1)=="cache-control"{print $2}')
  case "$cc" in
    *immutable*) printf '  \033[32m✓\033[0m %-42s %s\n' "asset caching" "$cc"; pass=$((pass+1)) ;;
    *)           printf '  \033[31m✗\033[0m %-42s %s\n' "asset caching" "${cc:-none}"; fail=$((fail+1)) ;;
  esac
  gz=$(curl -sI -H 'Accept-Encoding: gzip' "$BASE$ASSET" | tr -d '\r' \
        | awk -F': ' 'tolower($1)=="content-encoding"{print $2}')
  check "gzip enabled"       gzip "${gz:-none}"
else
  printf '  \033[31m✗\033[0m could not find a hashed bundle in index.html\n'; fail=$((fail+1))
fi

echo
echo "Document + headers"
title=$(curl -s "$BASE/" | grep -oE '<title>[^<]*' | sed 's/<title>//')
check "page title" "Muhammad Mujtaba | AI/ML Engineer" "$title"

idx=$(curl -sI "$BASE/" | tr -d '\r' | awk -F': ' 'tolower($1)=="cache-control"{print $2}')
case "$idx" in
  *no-cache*) printf '  \033[32m✓\033[0m %-42s %s\n' "index.html not cached" "$idx"; pass=$((pass+1)) ;;
  *)          printf '  \033[31m✗\033[0m %-42s %s\n' "index.html not cached" "${idx:-none}"; fail=$((fail+1)) ;;
esac

for h in x-content-type-options referrer-policy; do
  v=$(curl -sI "$BASE/" | tr -d '\r' | awk -v k="$h" -F': ' 'tolower($1)==k{print $2}')
  if [ -n "$v" ]; then
    printf '  \033[32m✓\033[0m %-42s %s\n' "$h" "$v"; pass=$((pass+1))
  else
    printf '  \033[31m✗\033[0m %-42s missing\n' "$h"; fail=$((fail+1))
  fi
done

echo
if [ "$fail" -eq 0 ]; then
  printf '\033[32m%s checks passed.\033[0m The container is serving correctly.\n\n' "$pass"
else
  printf '\033[31m%s failed\033[0m, %s passed.\n\n' "$fail" "$pass"
  exit 1
fi
