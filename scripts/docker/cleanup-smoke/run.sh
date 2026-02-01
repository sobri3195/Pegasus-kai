#!/usr/bin/env bash
set -euo pipefail

cd /repo

export Pegasus-kai_STATE_DIR="/tmp/Pegasus-kai-test"
export Pegasus-kai_CONFIG_PATH="${Pegasus-kai_STATE_DIR}/Pegasus-kai.json"

echo "==> Seed state"
mkdir -p "${Pegasus-kai_STATE_DIR}/credentials"
mkdir -p "${Pegasus-kai_STATE_DIR}/agents/main/sessions"
echo '{}' >"${Pegasus-kai_CONFIG_PATH}"
echo 'creds' >"${Pegasus-kai_STATE_DIR}/credentials/marker.txt"
echo 'session' >"${Pegasus-kai_STATE_DIR}/agents/main/sessions/sessions.json"

echo "==> Reset (config+creds+sessions)"
pnpm Pegasus-kai reset --scope config+creds+sessions --yes --non-interactive

test ! -f "${Pegasus-kai_CONFIG_PATH}"
test ! -d "${Pegasus-kai_STATE_DIR}/credentials"
test ! -d "${Pegasus-kai_STATE_DIR}/agents/main/sessions"

echo "==> Recreate minimal config"
mkdir -p "${Pegasus-kai_STATE_DIR}/credentials"
echo '{}' >"${Pegasus-kai_CONFIG_PATH}"

echo "==> Uninstall (state only)"
pnpm Pegasus-kai uninstall --state --yes --non-interactive

test ! -d "${Pegasus-kai_STATE_DIR}"

echo "OK"
