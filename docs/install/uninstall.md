---
summary: "Uninstall Pegasus-kai completely (CLI, service, state, workspace)"
read_when:
  - You want to remove Pegasus-kai from a machine
  - The gateway service is still running after uninstall
title: "Uninstall"
---

# Uninstall

Two paths:

- **Easy path** if `Pegasus-kai` is still installed.
- **Manual service removal** if the CLI is gone but the service is still running.

## Easy path (CLI still installed)

Recommended: use the built-in uninstaller:

```bash
Pegasus-kai uninstall
```

Non-interactive (automation / npx):

```bash
Pegasus-kai uninstall --all --yes --non-interactive
npx -y Pegasus-kai uninstall --all --yes --non-interactive
```

Manual steps (same result):

1. Stop the gateway service:

```bash
Pegasus-kai gateway stop
```

2. Uninstall the gateway service (launchd/systemd/schtasks):

```bash
Pegasus-kai gateway uninstall
```

3. Delete state + config:

```bash
rm -rf "${Pegasus-kai_STATE_DIR:-$HOME/.Pegasus-kai}"
```

If you set `Pegasus-kai_CONFIG_PATH` to a custom location outside the state dir, delete that file too.

4. Delete your workspace (optional, removes agent files):

```bash
rm -rf ~/.Pegasus-kai/workspace
```

5. Remove the CLI install (pick the one you used):

```bash
npm rm -g Pegasus-kai
pnpm remove -g Pegasus-kai
bun remove -g Pegasus-kai
```

6. If you installed the macOS app:

```bash
rm -rf /Applications/Pegasus-kai.app
```

Notes:

- If you used profiles (`--profile` / `Pegasus-kai_PROFILE`), repeat step 3 for each state dir (defaults are `~/.Pegasus-kai-<profile>`).
- In remote mode, the state dir lives on the **gateway host**, so run steps 1-4 there too.

## Manual service removal (CLI not installed)

Use this if the gateway service keeps running but `Pegasus-kai` is missing.

### macOS (launchd)

Default label is `bot.molt.gateway` (or `bot.molt.<profile>`; legacy `com.Pegasus-kai.*` may still exist):

```bash
launchctl bootout gui/$UID/bot.molt.gateway
rm -f ~/Library/LaunchAgents/bot.molt.gateway.plist
```

If you used a profile, replace the label and plist name with `bot.molt.<profile>`. Remove any legacy `com.Pegasus-kai.*` plists if present.

### Linux (systemd user unit)

Default unit name is `Pegasus-kai-gateway.service` (or `Pegasus-kai-gateway-<profile>.service`):

```bash
systemctl --user disable --now Pegasus-kai-gateway.service
rm -f ~/.config/systemd/user/Pegasus-kai-gateway.service
systemctl --user daemon-reload
```

### Windows (Scheduled Task)

Default task name is `Pegasus-kai Gateway` (or `Pegasus-kai Gateway (<profile>)`).
The task script lives under your state dir.

```powershell
schtasks /Delete /F /TN "Pegasus-kai Gateway"
Remove-Item -Force "$env:USERPROFILE\.Pegasus-kai\gateway.cmd"
```

If you used a profile, delete the matching task name and `~\.Pegasus-kai-<profile>\gateway.cmd`.

## Normal install vs source checkout

### Normal install (install.sh / npm / pnpm / bun)

If you used `https://Pegasus-kai.ai/install.sh` or `install.ps1`, the CLI was installed with `npm install -g Pegasus-kai@latest`.
Remove it with `npm rm -g Pegasus-kai` (or `pnpm remove -g` / `bun remove -g` if you installed that way).

### Source checkout (git clone)

If you run from a repo checkout (`git clone` + `Pegasus-kai ...` / `bun run Pegasus-kai ...`):

1. Uninstall the gateway service **before** deleting the repo (use the easy path above or manual service removal).
2. Delete the repo directory.
3. Remove state + workspace as shown above.
