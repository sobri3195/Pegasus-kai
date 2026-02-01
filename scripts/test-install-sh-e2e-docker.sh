#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
IMAGE_NAME="${Pegasus-kai_INSTALL_E2E_IMAGE:-${CLAWDBOT_INSTALL_E2E_IMAGE:-Pegasus-kai-install-e2e:local}}"
INSTALL_URL="${Pegasus-kai_INSTALL_URL:-${CLAWDBOT_INSTALL_URL:-https://Pegasus-kai.bot/install.sh}}"

OPENAI_API_KEY="${OPENAI_API_KEY:-}"
ANTHROPIC_API_KEY="${ANTHROPIC_API_KEY:-}"
ANTHROPIC_API_TOKEN="${ANTHROPIC_API_TOKEN:-}"
Pegasus-kai_E2E_MODELS="${Pegasus-kai_E2E_MODELS:-${CLAWDBOT_E2E_MODELS:-}}"

echo "==> Build image: $IMAGE_NAME"
docker build \
  -t "$IMAGE_NAME" \
  -f "$ROOT_DIR/scripts/docker/install-sh-e2e/Dockerfile" \
  "$ROOT_DIR/scripts/docker/install-sh-e2e"

echo "==> Run E2E installer test"
docker run --rm \
  -e Pegasus-kai_INSTALL_URL="$INSTALL_URL" \
  -e Pegasus-kai_INSTALL_TAG="${Pegasus-kai_INSTALL_TAG:-${CLAWDBOT_INSTALL_TAG:-latest}}" \
  -e Pegasus-kai_E2E_MODELS="$Pegasus-kai_E2E_MODELS" \
  -e Pegasus-kai_INSTALL_E2E_PREVIOUS="${Pegasus-kai_INSTALL_E2E_PREVIOUS:-${CLAWDBOT_INSTALL_E2E_PREVIOUS:-}}" \
  -e Pegasus-kai_INSTALL_E2E_SKIP_PREVIOUS="${Pegasus-kai_INSTALL_E2E_SKIP_PREVIOUS:-${CLAWDBOT_INSTALL_E2E_SKIP_PREVIOUS:-0}}" \
  -e OPENAI_API_KEY="$OPENAI_API_KEY" \
  -e ANTHROPIC_API_KEY="$ANTHROPIC_API_KEY" \
  -e ANTHROPIC_API_TOKEN="$ANTHROPIC_API_TOKEN" \
  "$IMAGE_NAME"
