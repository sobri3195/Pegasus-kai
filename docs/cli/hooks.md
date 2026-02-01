---
summary: "CLI reference for `Pegasus-kai hooks` (agent hooks)"
read_when:
  - You want to manage agent hooks
  - You want to install or update hooks
title: "hooks"
---

# `Pegasus-kai hooks`

Manage agent hooks (event-driven automations for commands like `/new`, `/reset`, and gateway startup).

Related:

- Hooks: [Hooks](/hooks)
- Plugin hooks: [Plugins](/plugin#plugin-hooks)

## List All Hooks

```bash
Pegasus-kai hooks list
```

List all discovered hooks from workspace, managed, and bundled directories.

**Options:**

- `--eligible`: Show only eligible hooks (requirements met)
- `--json`: Output as JSON
- `-v, --verbose`: Show detailed information including missing requirements

**Example output:**

```
Hooks (4/4 ready)

Ready:
  ðŸš€ boot-md âœ“ - Run BOOT.md on gateway startup
  ðŸ“ command-logger âœ“ - Log all command events to a centralized audit file
  ðŸ’¾ session-memory âœ“ - Save session context to memory when /new command is issued
  ðŸ˜ˆ soul-evil âœ“ - Swap injected SOUL content during a purge window or by random chance
```

**Example (verbose):**

```bash
Pegasus-kai hooks list --verbose
```

Shows missing requirements for ineligible hooks.

**Example (JSON):**

```bash
Pegasus-kai hooks list --json
```

Returns structured JSON for programmatic use.

## Get Hook Information

```bash
Pegasus-kai hooks info <name>
```

Show detailed information about a specific hook.

**Arguments:**

- `<name>`: Hook name (e.g., `session-memory`)

**Options:**

- `--json`: Output as JSON

**Example:**

```bash
Pegasus-kai hooks info session-memory
```

**Output:**

```
ðŸ’¾ session-memory âœ“ Ready

Save session context to memory when /new command is issued

Details:
  Source: Pegasus-kai-bundled
  Path: /path/to/Pegasus-kai/hooks/bundled/session-memory/HOOK.md
  Handler: /path/to/Pegasus-kai/hooks/bundled/session-memory/handler.ts
  Homepage: https://docs.Pegasus-kai.ai/hooks#session-memory
  Events: command:new

Requirements:
  Config: âœ“ workspace.dir
```

## Check Hooks Eligibility

```bash
Pegasus-kai hooks check
```

Show summary of hook eligibility status (how many are ready vs. not ready).

**Options:**

- `--json`: Output as JSON

**Example output:**

```
Hooks Status

Total hooks: 4
Ready: 4
Not ready: 0
```

## Enable a Hook

```bash
Pegasus-kai hooks enable <name>
```

Enable a specific hook by adding it to your config (`~/.Pegasus-kai/config.json`).

**Note:** Hooks managed by plugins show `plugin:<id>` in `Pegasus-kai hooks list` and
canâ€™t be enabled/disabled here. Enable/disable the plugin instead.

**Arguments:**

- `<name>`: Hook name (e.g., `session-memory`)

**Example:**

```bash
Pegasus-kai hooks enable session-memory
```

**Output:**

```
âœ“ Enabled hook: ðŸ’¾ session-memory
```

**What it does:**

- Checks if hook exists and is eligible
- Updates `hooks.internal.entries.<name>.enabled = true` in your config
- Saves config to disk

**After enabling:**

- Restart the gateway so hooks reload (menu bar app restart on macOS, or restart your gateway process in dev).

## Disable a Hook

```bash
Pegasus-kai hooks disable <name>
```

Disable a specific hook by updating your config.

**Arguments:**

- `<name>`: Hook name (e.g., `command-logger`)

**Example:**

```bash
Pegasus-kai hooks disable command-logger
```

**Output:**

```
â¸ Disabled hook: ðŸ“ command-logger
```

**After disabling:**

- Restart the gateway so hooks reload

## Install Hooks

```bash
Pegasus-kai hooks install <path-or-spec>
```

Install a hook pack from a local folder/archive or npm.

**What it does:**

- Copies the hook pack into `~/.Pegasus-kai/hooks/<id>`
- Enables the installed hooks in `hooks.internal.entries.*`
- Records the install under `hooks.internal.installs`

**Options:**

- `-l, --link`: Link a local directory instead of copying (adds it to `hooks.internal.load.extraDirs`)

**Supported archives:** `.zip`, `.tgz`, `.tar.gz`, `.tar`

**Examples:**

```bash
# Local directory
Pegasus-kai hooks install ./my-hook-pack

# Local archive
Pegasus-kai hooks install ./my-hook-pack.zip

# NPM package
Pegasus-kai hooks install @Pegasus-kai/my-hook-pack

# Link a local directory without copying
Pegasus-kai hooks install -l ./my-hook-pack
```

## Update Hooks

```bash
Pegasus-kai hooks update <id>
Pegasus-kai hooks update --all
```

Update installed hook packs (npm installs only).

**Options:**

- `--all`: Update all tracked hook packs
- `--dry-run`: Show what would change without writing

## Bundled Hooks

### session-memory

Saves session context to memory when you issue `/new`.

**Enable:**

```bash
Pegasus-kai hooks enable session-memory
```

**Output:** `~/.Pegasus-kai/workspace/memory/YYYY-MM-DD-slug.md`

**See:** [session-memory documentation](/hooks#session-memory)

### command-logger

Logs all command events to a centralized audit file.

**Enable:**

```bash
Pegasus-kai hooks enable command-logger
```

**Output:** `~/.Pegasus-kai/logs/commands.log`

**View logs:**

```bash
# Recent commands
tail -n 20 ~/.Pegasus-kai/logs/commands.log

# Pretty-print
cat ~/.Pegasus-kai/logs/commands.log | jq .

# Filter by action
grep '"action":"new"' ~/.Pegasus-kai/logs/commands.log | jq .
```

**See:** [command-logger documentation](/hooks#command-logger)

### soul-evil

Swaps injected `SOUL.md` content with `SOUL_EVIL.md` during a purge window or by random chance.

**Enable:**

```bash
Pegasus-kai hooks enable soul-evil
```

**See:** [SOUL Evil Hook](/hooks/soul-evil)

### boot-md

Runs `BOOT.md` when the gateway starts (after channels start).

**Events**: `gateway:startup`

**Enable**:

```bash
Pegasus-kai hooks enable boot-md
```

**See:** [boot-md documentation](/hooks#boot-md)
