---
summary: "Top-level overview of Pegasus-kai, features, and purpose"
read_when:
  - Introducing Pegasus-kai to newcomers
title: "Pegasus-kai"
---

# Pegasus-kai ðŸ¦ž

> _"EXFOLIATE! EXFOLIATE!"_ â€” A space lobster, probably

<p align="center">
    <img
        src="/assets/Pegasus-kai-logo-text-dark.png"
        alt="Pegasus-kai"
        width="500"
        class="dark:hidden"
    />
    <img
        src="/assets/Pegasus-kai-logo-text.png"
        alt="Pegasus-kai"
        width="500"
        class="hidden dark:block"
    />
</p>

<p align="center">
  <strong>Any OS + WhatsApp/Telegram/Discord/iMessage gateway for AI agents (Pi).</strong><br />
  Plugins add Mattermost and more.
  Send a message, get an agent response â€” from your pocket.
</p>

<p align="center">
  <a href="https://github.com/sobri3195/pegasus-kai">GitHub</a> Â·
  <a href="https://github.com/sobri3195/pegasus-kai/releases">Releases</a> Â·
  <a href="/">Docs</a> Â·
  <a href="/start/Pegasus-kai">Pegasus-kai assistant setup</a>
</p>

Pegasus-kai bridges WhatsApp (via WhatsApp Web / Baileys), Telegram (Bot API / grammY), Discord (Bot API / channels.discord.js), and iMessage (imsg CLI) to coding agents like [Pi](https://github.com/badlogic/pi-mono). Plugins add Mattermost (Bot API + WebSocket) and more.
Pegasus-kai also powers the Pegasus-kai assistant.

## Start here

- **New install from zero:** [Getting Started](/start/getting-started)
- **Guided setup (recommended):** [Wizard](/start/wizard) (`Pegasus-kai onboard`)
- **Open the dashboard (local Gateway):** http://127.0.0.1:18789/ (or http://localhost:18789/)

If the Gateway is running on the same computer, that link opens the browser Control UI
immediately. If it fails, start the Gateway first: `Pegasus-kai gateway`.

## Dashboard (browser Control UI)

The dashboard is the browser Control UI for chat, config, nodes, sessions, and more.
Local default: http://127.0.0.1:18789/
Remote access: [Web surfaces](/web) and [Tailscale](/gateway/tailscale)

<p align="center">
  <img src="whatsapp-Pegasus-kai.jpg" alt="Pegasus-kai" width="420" />
</p>

## How it works

```
WhatsApp / Telegram / Discord / iMessage (+ plugins)
        â”‚
        â–¼
  â”Œâ”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”
  â”‚          Gateway          â”‚  ws://127.0.0.1:18789 (loopback-only)
  â”‚     (single source)       â”‚
  â”‚                           â”‚  http://<gateway-host>:18793
  â”‚                           â”‚    /__Pegasus-kai__/canvas/ (Canvas host)
  â””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”¬â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”˜
              â”‚
              â”œâ”€ Pi agent (RPC)
              â”œâ”€ CLI (Pegasus-kai â€¦)
              â”œâ”€ Chat UI (SwiftUI)
              â”œâ”€ macOS app (Pegasus-kai.app)
              â”œâ”€ iOS node via Gateway WS + pairing
              â””â”€ Android node via Gateway WS + pairing
```

Most operations flow through the **Gateway** (`Pegasus-kai gateway`), a single long-running process that owns channel connections and the WebSocket control plane.

## Network model

- **One Gateway per host (recommended)**: it is the only process allowed to own the WhatsApp Web session. If you need a rescue bot or strict isolation, run multiple gateways with isolated profiles and ports; see [Multiple gateways](/gateway/multiple-gateways).
- **Loopback-first**: Gateway WS defaults to `ws://127.0.0.1:18789`.
  - The wizard now generates a gateway token by default (even for loopback).
  - For Tailnet access, run `Pegasus-kai gateway --bind tailnet --token ...` (token is required for non-loopback binds).
- **Nodes**: connect to the Gateway WebSocket (LAN/tailnet/SSH as needed); legacy TCP bridge is deprecated/removed.
- **Canvas host**: HTTP file server on `canvasHost.port` (default `18793`), serving `/__Pegasus-kai__/canvas/` for node WebViews; see [Gateway configuration](/gateway/configuration) (`canvasHost`).
- **Remote use**: SSH tunnel or tailnet/VPN; see [Remote access](/gateway/remote) and [Discovery](/gateway/discovery).

## Features (high level)

- ðŸ“± **WhatsApp Integration** â€” Uses Baileys for WhatsApp Web protocol
- âœˆï¸ **Telegram Bot** â€” DMs + groups via grammY
- ðŸŽ® **Discord Bot** â€” DMs + guild channels via channels.discord.js
- ðŸ§© **Mattermost Bot (plugin)** â€” Bot token + WebSocket events
- ðŸ’¬ **iMessage** â€” Local imsg CLI integration (macOS)
- ðŸ¤– **Agent bridge** â€” Pi (RPC mode) with tool streaming
- â±ï¸ **Streaming + chunking** â€” Block streaming + Telegram draft streaming details ([/concepts/streaming](/concepts/streaming))
- ðŸ§  **Multi-agent routing** â€” Route provider accounts/peers to isolated agents (workspace + per-agent sessions)
- ðŸ” **Subscription auth** â€” Anthropic (Claude Pro/Max) + OpenAI (ChatGPT/Codex) via OAuth
- ðŸ’¬ **Sessions** â€” Direct chats collapse into shared `main` (default); groups are isolated
- ðŸ‘¥ **Group Chat Support** â€” Mention-based by default; owner can toggle `/activation always|mention`
- ðŸ“Ž **Media Support** â€” Send and receive images, audio, documents
- ðŸŽ¤ **Voice notes** â€” Optional transcription hook
- ðŸ–¥ï¸ **WebChat + macOS app** â€” Local UI + menu bar companion for ops and voice wake
- ðŸ“± **iOS node** â€” Pairs as a node and exposes a Canvas surface
- ðŸ“± **Android node** â€” Pairs as a node and exposes Canvas + Chat + Camera

Note: legacy Claude/Codex/Gemini/Opencode paths have been removed; Pi is the only coding-agent path.

## Quick start

Runtime requirement: **Node â‰¥ 22**.

```bash
# Recommended: global install (npm/pnpm)
npm install -g Pegasus-kai@latest
# or: pnpm add -g Pegasus-kai@latest

# Onboard + install the service (launchd/systemd user service)
Pegasus-kai onboard --install-daemon

# Pair WhatsApp Web (shows QR)
Pegasus-kai channels login

# Gateway runs via the service after onboarding; manual run is still possible:
Pegasus-kai gateway --port 18789
```

Switching between npm and git installs later is easy: install the other flavor and run `Pegasus-kai doctor` to update the gateway service entrypoint.

From source (development):

```bash
git clone https://github.com/sobri3195/pegasus-kai.git
cd Pegasus-kai
pnpm install
pnpm ui:build # auto-installs UI deps on first run
pnpm build
Pegasus-kai onboard --install-daemon
```

If you donâ€™t have a global install yet, run the onboarding step via `pnpm Pegasus-kai ...` from the repo.

Multi-instance quickstart (optional):

```bash
Pegasus-kai_CONFIG_PATH=~/.Pegasus-kai/a.json \
Pegasus-kai_STATE_DIR=~/.Pegasus-kai-a \
Pegasus-kai gateway --port 19001
```

Send a test message (requires a running Gateway):

```bash
Pegasus-kai message send --target +15555550123 --message "Hello from Pegasus-kai"
```

## Configuration (optional)

Config lives at `~/.Pegasus-kai/Pegasus-kai.json`.

- If you **do nothing**, Pegasus-kai uses the bundled Pi binary in RPC mode with per-sender sessions.
- If you want to lock it down, start with `channels.whatsapp.allowFrom` and (for groups) mention rules.

Example:

```json5
{
  channels: {
    whatsapp: {
      allowFrom: ["+15555550123"],
      groups: { "*": { requireMention: true } },
    },
  },
  messages: { groupChat: { mentionPatterns: ["@Pegasus-kai"] } },
}
```

## Docs

- Start here:
  - [Docs hubs (all pages linked)](/start/hubs)
  - [Help](/help) â† _common fixes + troubleshooting_
  - [Configuration](/gateway/configuration)
  - [Configuration examples](/gateway/configuration-examples)
  - [Slash commands](/tools/slash-commands)
  - [Multi-agent routing](/concepts/multi-agent)
  - [Updating / rollback](/install/updating)
  - [Pairing (DM + nodes)](/start/pairing)
  - [Nix mode](/install/nix)
  - [Pegasus-kai assistant setup](/start/Pegasus-kai)
  - [Skills](/tools/skills)
  - [Skills config](/tools/skills-config)
  - [Workspace templates](/reference/templates/AGENTS)
  - [RPC adapters](/reference/rpc)
  - [Gateway runbook](/gateway)
  - [Nodes (iOS/Android)](/nodes)
  - [Web surfaces (Control UI)](/web)
  - [Discovery + transports](/gateway/discovery)
  - [Remote access](/gateway/remote)
- Providers and UX:
  - [WebChat](/web/webchat)
  - [Control UI (browser)](/web/control-ui)
  - [Telegram](/channels/telegram)
  - [Discord](/channels/discord)
  - [Mattermost (plugin)](/channels/mattermost)
  - [iMessage](/channels/imessage)
  - [Groups](/concepts/groups)
  - [WhatsApp group messages](/concepts/group-messages)
  - [Media: images](/nodes/images)
  - [Media: audio](/nodes/audio)
- Companion apps:
  - [macOS app](/platforms/macos)
  - [iOS app](/platforms/ios)
  - [Android app](/platforms/android)
  - [Windows (WSL2)](/platforms/windows)
  - [Linux app](/platforms/linux)
- Ops and safety:
  - [Sessions](/concepts/session)
  - [Cron jobs](/automation/cron-jobs)
  - [Webhooks](/automation/webhook)
  - [Gmail hooks (Pub/Sub)](/automation/gmail-pubsub)
  - [Security](/gateway/security)
  - [Troubleshooting](/gateway/troubleshooting)

## The name

**Pegasus-kai = CLAW + TARDIS** â€” because every space lobster needs a time-and-space machine.

---

_"We're all just playing with our own prompts."_ â€” an AI, probably high on tokens

## Credits

- **Peter Steinberger** ([@steipete](https://x.com/steipete)) â€” Creator, lobster whisperer
- **Mario Zechner** ([@badlogicc](https://x.com/badlogicgames)) â€” Pi creator, security pen-tester
- **Clawd** â€” The space lobster who demanded a better name

## Core Contributors

- **Maxim Vovshin** (@Hyaxia, 36747317+Hyaxia@users.noreply.github.com) â€” Blogwatcher skill
- **Nacho Iacovino** (@nachoiacovino, nacho.iacovino@gmail.com) â€” Location parsing (Telegram + WhatsApp)

## License

MIT â€” Free as a lobster in the ocean ðŸ¦ž

---

_"We're all just playing with our own prompts."_ â€” An AI, probably high on tokens
