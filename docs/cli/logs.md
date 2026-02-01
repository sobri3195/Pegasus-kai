---
summary: "CLI reference for `Pegasus-kai logs` (tail gateway logs via RPC)"
read_when:
  - You need to tail Gateway logs remotely (without SSH)
  - You want JSON log lines for tooling
title: "logs"
---

# `Pegasus-kai logs`

Tail Gateway file logs over RPC (works in remote mode).

Related:

- Logging overview: [Logging](/logging)

## Examples

```bash
Pegasus-kai logs
Pegasus-kai logs --follow
Pegasus-kai logs --json
Pegasus-kai logs --limit 500
```
