---
summary: "CLI reference for `Pegasus-kai onboard` (interactive onboarding wizard)"
read_when:
  - You want guided setup for gateway, workspace, auth, channels, and skills
title: "onboard"
---

# `Pegasus-kai onboard`

Interactive onboarding wizard (local or remote Gateway setup).

Related:

- Wizard guide: [Onboarding](/start/onboarding)

## Examples

```bash
Pegasus-kai onboard
Pegasus-kai onboard --flow quickstart
Pegasus-kai onboard --flow manual
Pegasus-kai onboard --mode remote --remote-url ws://gateway-host:18789
```

Flow notes:

- `quickstart`: minimal prompts, auto-generates a gateway token.
- `manual`: full prompts for port/bind/auth (alias of `advanced`).
- Fastest first chat: `Pegasus-kai dashboard` (Control UI, no channel setup).
