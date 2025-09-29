# flag-drift-audit

Multi-environment feature-flag setups drift silently: a flag gets added in
staging and forgotten in production, a rollout percentage gets bumped in one
environment and not another, or a flag outlives its purpose and nobody
removes it. These are the JSON exports most flag providers already let you
download - this project diffs them properly.

## What it detects

- **Missing flags** - present in one environment, absent from another
- **Value drift** - a flag exists everywhere but its default value or
  rollout percentage differs across environments
- **Stale/orphaned flags** - flags marked `"unused": true`, or untouched
  for longer than a configurable threshold via `lastModified`

## Usage

```
flag-drift-audit [--format console|json|markdown] [--stale-days N] <env1.json> <env2.json> [...]
```

Example:

```
node bin/flag-drift-audit.js fixtures/staging.json fixtures/production.json
```

## Status

Core drift and stale-flag detection work end to end against fixture
configs. Console, JSON, and Markdown report formats are supported.
