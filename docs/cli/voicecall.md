---
summary: "CLI reference for `Pegasus-kai voicecall` (voice-call plugin command surface)"
read_when:
  - You use the voice-call plugin and want the CLI entry points
  - You want quick examples for `voicecall call|continue|status|tail|expose`
title: "voicecall"
---

# `Pegasus-kai voicecall`

`voicecall` is a plugin-provided command. It only appears if the voice-call plugin is installed and enabled.

Primary doc:

- Voice-call plugin: [Voice Call](/plugins/voice-call)

## Common commands

```bash
Pegasus-kai voicecall status --call-id <id>
Pegasus-kai voicecall call --to "+15555550123" --message "Hello" --mode notify
Pegasus-kai voicecall continue --call-id <id> --message "Any questions?"
Pegasus-kai voicecall end --call-id <id>
```

## Exposing webhooks (Tailscale)

```bash
Pegasus-kai voicecall expose --mode serve
Pegasus-kai voicecall expose --mode funnel
Pegasus-kai voicecall unexpose
```

Security note: only expose the webhook endpoint to networks you trust. Prefer Tailscale Serve over Funnel when possible.
