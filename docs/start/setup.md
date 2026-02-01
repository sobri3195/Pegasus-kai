---
summary: "Setup guide: keep your Pegasus-kai setup tailored while staying up-to-date"
read_when:
  - Setting up a new machine
  - You want â€œlatest + greatestâ€ without breaking your personal setup
title: "Setup"
---

# Setup

Last updated: 2026-01-01

## TL;DR

- **Tailoring lives outside the repo:** `~/.Pegasus-kai/workspace` (workspace) + `~/.Pegasus-kai/Pegasus-kai.json` (config).
- **Stable workflow:** install the macOS app; let it run the bundled Gateway.
- **Bleeding edge workflow:** run the Gateway yourself via `pnpm gateway:watch`, then let the macOS app attach in Local mode.

## Prereqs (from source)

- Node `>=22`
- `pnpm`
- Docker (optional; only for containerized setup/e2e â€” see [Docker](/install/docker))

## Tailoring strategy (so updates donâ€™t hurt)

If you want â€œ100% tailored to meâ€ _and_ easy updates, keep your customization in:

- **Config:** `~/.Pegasus-kai/Pegasus-kai.json` (JSON/JSON5-ish)
- **Workspace:** `~/.Pegasus-kai/workspace` (skills, prompts, memories; make it a private git repo)

Bootstrap once:

```bash
Pegasus-kai setup
```

From inside this repo, use the local CLI entry:

```bash
Pegasus-kai setup
```

If you donâ€™t have a global install yet, run it via `pnpm Pegasus-kai setup`.

## Stable workflow (macOS app first)

1. Install + launch **Pegasus-kai.app** (menu bar).
2. Complete the onboarding/permissions checklist (TCC prompts).
3. Ensure Gateway is **Local** and running (the app manages it).
4. Link surfaces (example: WhatsApp):

```bash
Pegasus-kai channels login
```

5. Sanity check:

```bash
Pegasus-kai health
```

If onboarding is not available in your build:

- Run `Pegasus-kai setup`, then `Pegasus-kai channels login`, then start the Gateway manually (`Pegasus-kai gateway`).

## Bleeding edge workflow (Gateway in a terminal)

Goal: work on the TypeScript Gateway, get hot reload, keep the macOS app UI attached.

### 0) (Optional) Run the macOS app from source too

If you also want the macOS app on the bleeding edge:

```bash
./scripts/restart-mac.sh
```

### 1) Start the dev Gateway

```bash
pnpm install
pnpm gateway:watch
```

`gateway:watch` runs the gateway in watch mode and reloads on TypeScript changes.

### 2) Point the macOS app at your running Gateway

In **Pegasus-kai.app**:

- Connection Mode: **Local**
  The app will attach to the running gateway on the configured port.

### 3) Verify

- In-app Gateway status should read **â€œUsing existing gateway â€¦â€**
- Or via CLI:

```bash
Pegasus-kai health
```

### Common footguns

- **Wrong port:** Gateway WS defaults to `ws://127.0.0.1:18789`; keep app + CLI on the same port.
- **Where state lives:**
  - Credentials: `~/.Pegasus-kai/credentials/`
  - Sessions: `~/.Pegasus-kai/agents/<agentId>/sessions/`
  - Logs: `/tmp/Pegasus-kai/`

## Credential storage map

Use this when debugging auth or deciding what to back up:

- **WhatsApp**: `~/.Pegasus-kai/credentials/whatsapp/<accountId>/creds.json`
- **Telegram bot token**: config/env or `channels.telegram.tokenFile`
- **Discord bot token**: config/env (token file not yet supported)
- **Slack tokens**: config/env (`channels.slack.*`)
- **Pairing allowlists**: `~/.Pegasus-kai/credentials/<channel>-allowFrom.json`
- **Model auth profiles**: `~/.Pegasus-kai/agents/<agentId>/agent/auth-profiles.json`
- **Legacy OAuth import**: `~/.Pegasus-kai/credentials/oauth.json`
  More detail: [Security](/gateway/security#credential-storage-map).

## Updating (without wrecking your setup)

- Keep `~/.Pegasus-kai/workspace` and `~/.Pegasus-kai/` as â€œyour stuffâ€; donâ€™t put personal prompts/config into the `Pegasus-kai` repo.
- Updating source: `git pull` + `pnpm install` (when lockfile changed) + keep using `pnpm gateway:watch`.

## Linux (systemd user service)

Linux installs use a systemd **user** service. By default, systemd stops user
services on logout/idle, which kills the Gateway. Onboarding attempts to enable
lingering for you (may prompt for sudo). If itâ€™s still off, run:

```bash
sudo loginctl enable-linger $USER
```

For always-on or multi-user servers, consider a **system** service instead of a
user service (no lingering needed). See [Gateway runbook](/gateway) for the systemd notes.

## Related docs

- [Gateway runbook](/gateway) (flags, supervision, ports)
- [Gateway configuration](/gateway/configuration) (config schema + examples)
- [Discord](/channels/discord) and [Telegram](/channels/telegram) (reply tags + replyToMode settings)
- [Pegasus-kai assistant setup](/start/Pegasus-kai)
- [macOS app](/platforms/macos) (gateway lifecycle)
