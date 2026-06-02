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
flag-drift-audit [--format console|json|markdown] [--stale-days N] <env1.json> <env2.json> [...more envs]
```

Two environments:

```
node bin/flag-drift-audit.js fixtures/staging.json fixtures/production.json
```

Three or more environments in one run:

```
node bin/flag-drift-audit.js fixtures/staging.json fixtures/production.json fixtures/development.json
```

See `examples/` for a worked comparison with its exact expected Markdown
report.

## Status

Core drift and stale-flag detection work end to end against fixture and
example configs, across two or more environments at once. Console, JSON,
and Markdown report formats are supported.

## CI usage

Gate a pipeline on flag drift with `--fail-on-drift`, which sets exit code
`2` when any missing or drifted flags are found (`1` on usage errors, `0`
when clean):

```
flag-drift-audit --fail-on-drift staging.json production.json || exit 1
```

## Badges

CI status and npm version badges will be added here once the package is
published (tracked in CHANGELOG under Unreleased).

![CI](https://github.com/aks-builds/flag-drift-audit/actions/workflows/ci.yml/badge.svg)
![npm version](https://img.shields.io/npm/v/flag-drift-audit)

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | No usage error; drift may or may not have been found |
| 1 | Usage error (bad arguments, fewer than two files, unreadable/invalid config) |
| 2 | `--fail-on-drift` was set and drift or missing flags were found |

## Directory input

Instead of listing files, point at a directory of exports and each
`*.json` file inside becomes one environment:

```
flag-drift-audit ./flag-exports/
```

## Troubleshooting

- **"Cannot read config file"** - the path does not exist or is not
  readable; check for typos or permissions.
- **"Invalid JSON in ..."** - the file is not valid JSON; open it in an
  editor with JSON linting to find the exact syntax error.
- **Directory produced 0 environments** - the directory has no JSON
  files directly inside it (subdirectories are not scanned recursively).

See `examples/ci-usage.yml` for a copy-pasteable GitHub Actions job that
fails a pull request when flag drift is detected.

(

## Use as a GitHub Action

```yaml
- uses: aks-builds/flag-drift-audit@main
  with:
    files: flags/staging.json flags/production.json
    fail-on-drift: "true"
    format: markdown
```
