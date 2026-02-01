---
summary: "CLI reference for `Pegasus-kai config` (get/set/unset config values)"
read_when:
  - You want to read or edit config non-interactively
title: "config"
---

# `Pegasus-kai config`

Config helpers: get/set/unset values by path. Run without a subcommand to open
the configure wizard (same as `Pegasus-kai configure`).

## Examples

```bash
Pegasus-kai config get browser.executablePath
Pegasus-kai config set browser.executablePath "/usr/bin/google-chrome"
Pegasus-kai config set agents.defaults.heartbeat.every "2h"
Pegasus-kai config set agents.list[0].tools.exec.node "node-id-or-name"
Pegasus-kai config unset tools.web.search.apiKey
```

## Paths

Paths use dot or bracket notation:

```bash
Pegasus-kai config get agents.defaults.workspace
Pegasus-kai config get agents.list[0].id
```

Use the agent list index to target a specific agent:

```bash
Pegasus-kai config get agents.list
Pegasus-kai config set agents.list[1].tools.exec.node "node-id-or-name"
```

## Values

Values are parsed as JSON5 when possible; otherwise they are treated as strings.
Use `--json` to require JSON5 parsing.

```bash
Pegasus-kai config set agents.defaults.heartbeat.every "0m"
Pegasus-kai config set gateway.port 19001 --json
Pegasus-kai config set channels.whatsapp.groups '["*"]' --json
```

Restart the gateway after edits.
