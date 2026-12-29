# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Import Fulcrum's host id and port from its own package** (`fulcrum-startos/startos/utils`) rather than hardcoding, so a change on its side breaks the build here instead of silently misconnecting.
- **Keep the Fulcrum range on the `#blake` flavor.** A range matches one flavor, and the standard Fulcrum stops at the activation height.
- **Don't re-add Electrs or a published upstream image.** No Electrs package follows BLAKE2b, and the upstream images cannot parse a 164 byte header. The images build from the `canary` submodule.
- **Keep the explorer lookups' `.catch(() => [])`.** An uninstalled explorer must degrade to "no links", never to a failed start.
- **Provision the ntfy publisher only from the ntfy dependency's `withInit`, and write the token from there, never from `setupMain`.** Provision Publisher is `access: 'dependent'` and mints a new token on every run.
