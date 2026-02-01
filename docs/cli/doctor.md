---
summary: "CLI reference for `Pegasus-kai doctor` (health checks + guided repairs)"
read_when:
  - You have connectivity/auth issues and want guided fixes
  - You updated and want a sanity check
title: "doctor"
---

# `Pegasus-kai doctor`

Health checks + quick fixes for the gateway and channels.

Related:

- Troubleshooting: [Troubleshooting](/gateway/troubleshooting)
- Security audit: [Security](/gateway/security)

## Examples

```bash
Pegasus-kai doctor
Pegasus-kai doctor --repair
Pegasus-kai doctor --deep
```

Notes:

- Interactive prompts (like keychain/OAuth fixes) only run when stdin is a TTY and `--non-interactive` is **not** set. Headless runs (cron, Telegram, no terminal) will skip prompts.
- `--fix` (alias for `--repair`) writes a backup to `~/.Pegasus-kai/Pegasus-kai.json.bak` and drops unknown config keys, listing each removal.

## macOS: `launchctl` env overrides

If you previously ran `launchctl setenv Pegasus-kai_GATEWAY_TOKEN ...` (or `...PASSWORD`), that value overrides your config file and can cause persistent â€œunauthorizedâ€ errors.

```bash
launchctl getenv Pegasus-kai_GATEWAY_TOKEN
launchctl getenv Pegasus-kai_GATEWAY_PASSWORD

launchctl unsetenv Pegasus-kai_GATEWAY_TOKEN
launchctl unsetenv Pegasus-kai_GATEWAY_PASSWORD
```
