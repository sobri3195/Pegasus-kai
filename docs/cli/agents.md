---
summary: "CLI reference for `Pegasus-kai agents` (list/add/delete/set identity)"
read_when:
  - You want multiple isolated agents (workspaces + routing + auth)
title: "agents"
---

# `Pegasus-kai agents`

Manage isolated agents (workspaces + auth + routing).

Related:

- Multi-agent routing: [Multi-Agent Routing](/concepts/multi-agent)
- Agent workspace: [Agent workspace](/concepts/agent-workspace)

## Examples

```bash
Pegasus-kai agents list
Pegasus-kai agents add work --workspace ~/.Pegasus-kai/workspace-work
Pegasus-kai agents set-identity --workspace ~/.Pegasus-kai/workspace --from-identity
Pegasus-kai agents set-identity --agent main --avatar avatars/Pegasus-kai.png
Pegasus-kai agents delete work
```

## Identity files

Each agent workspace can include an `IDENTITY.md` at the workspace root:

- Example path: `~/.Pegasus-kai/workspace/IDENTITY.md`
- `set-identity --from-identity` reads from the workspace root (or an explicit `--identity-file`)

Avatar paths resolve relative to the workspace root.

## Set identity

`set-identity` writes fields into `agents.list[].identity`:

- `name`
- `theme`
- `emoji`
- `avatar` (workspace-relative path, http(s) URL, or data URI)

Load from `IDENTITY.md`:

```bash
Pegasus-kai agents set-identity --workspace ~/.Pegasus-kai/workspace --from-identity
```

Override fields explicitly:

```bash
Pegasus-kai agents set-identity --agent main --name "Pegasus-kai" --emoji "ðŸ¦ž" --avatar avatars/Pegasus-kai.png
```

Config sample:

```json5
{
  agents: {
    list: [
      {
        id: "main",
        identity: {
          name: "Pegasus-kai",
          theme: "space lobster",
          emoji: "ðŸ¦ž",
          avatar: "avatars/Pegasus-kai.png",
        },
      },
    ],
  },
}
```
