---
summary: "CLI reference for `Pegasus-kai plugins` (list, install, enable/disable, doctor)"
read_when:
  - You want to install or manage in-process Gateway plugins
  - You want to debug plugin load failures
title: "plugins"
---

# `Pegasus-kai plugins`

Manage Gateway plugins/extensions (loaded in-process).

Related:

- Plugin system: [Plugins](/plugin)
- Plugin manifest + schema: [Plugin manifest](/plugins/manifest)
- Security hardening: [Security](/gateway/security)

## Commands

```bash
Pegasus-kai plugins list
Pegasus-kai plugins info <id>
Pegasus-kai plugins enable <id>
Pegasus-kai plugins disable <id>
Pegasus-kai plugins doctor
Pegasus-kai plugins update <id>
Pegasus-kai plugins update --all
```

Bundled plugins ship with Pegasus-kai but start disabled. Use `plugins enable` to
activate them.

All plugins must ship a `Pegasus-kai.plugin.json` file with an inline JSON Schema
(`configSchema`, even if empty). Missing/invalid manifests or schemas prevent
the plugin from loading and fail config validation.

### Install

```bash
Pegasus-kai plugins install <path-or-spec>
```

Security note: treat plugin installs like running code. Prefer pinned versions.

Supported archives: `.zip`, `.tgz`, `.tar.gz`, `.tar`.

Use `--link` to avoid copying a local directory (adds to `plugins.load.paths`):

```bash
Pegasus-kai plugins install -l ./my-plugin
```

### Update

```bash
Pegasus-kai plugins update <id>
Pegasus-kai plugins update --all
Pegasus-kai plugins update <id> --dry-run
```

Updates only apply to plugins installed from npm (tracked in `plugins.installs`).
