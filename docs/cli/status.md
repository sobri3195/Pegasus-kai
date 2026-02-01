---
summary: "CLI reference for `Pegasus-kai status` (diagnostics, probes, usage snapshots)"
read_when:
  - You want a quick diagnosis of channel health + recent session recipients
  - You want a pasteable â€œallâ€ status for debugging
title: "status"
---

# `Pegasus-kai status`

Diagnostics for channels + sessions.

```bash
Pegasus-kai status
Pegasus-kai status --all
Pegasus-kai status --deep
Pegasus-kai status --usage
```

Notes:

- `--deep` runs live probes (WhatsApp Web + Telegram + Discord + Google Chat + Slack + Signal).
- Output includes per-agent session stores when multiple agents are configured.
- Overview includes Gateway + node host service install/runtime status when available.
- Overview includes update channel + git SHA (for source checkouts).
- Update info surfaces in the Overview; if an update is available, status prints a hint to run `Pegasus-kai update` (see [Updating](/install/updating)).
