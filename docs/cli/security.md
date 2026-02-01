---
summary: "CLI reference for `Pegasus-kai security` (audit and fix common security footguns)"
read_when:
  - You want to run a quick security audit on config/state
  - You want to apply safe â€œfixâ€ suggestions (chmod, tighten defaults)
title: "security"
---

# `Pegasus-kai security`

Security tools (audit + optional fixes).

Related:

- Security guide: [Security](/gateway/security)

## Audit

```bash
Pegasus-kai security audit
Pegasus-kai security audit --deep
Pegasus-kai security audit --fix
```

The audit warns when multiple DM senders share the main session and recommends `session.dmScope="per-channel-peer"` (or `per-account-channel-peer` for multi-account channels) for shared inboxes.
It also warns when small models (`<=300B`) are used without sandboxing and with web/browser tools enabled.
