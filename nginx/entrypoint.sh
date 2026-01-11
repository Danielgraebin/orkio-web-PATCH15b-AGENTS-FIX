#!/usr/bin/env bash
set -euo pipefail

: "${PORT:=80}"
: "${API_UPSTREAM:=https://downloads-orkio-api-patched-production.up.railway.app}"

# Normalize: remove trailing slash (important for nginx proxy_pass URI behavior)
API_UPSTREAM="${API_UPSTREAM%/}"

export PORT API_UPSTREAM

envsubst '${API_UPSTREAM} ${PORT}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf

nginx -g 'daemon off;'
