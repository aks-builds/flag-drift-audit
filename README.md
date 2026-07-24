<div align="center">

# 🚩 flag-drift-audit

**Diff feature-flag exports across environments to catch missing flags, value drift, and stale flags.**

[![CI](https://github.com/aks-builds/flag-drift-audit/actions/workflows/ci.yml/badge.svg)](https://github.com/aks-builds/flag-drift-audit/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/flag-drift-audit)](https://www.npmjs.com/package/flag-drift-audit)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![CodeQL](https://github.com/aks-builds/flag-drift-audit/actions/workflows/codeql.yml/badge.svg)](https://github.com/aks-builds/flag-drift-audit/actions/workflows/codeql.yml)

<img src="docs/how-it-works.png" width="900" alt="How flag-drift-audit works: load environments, optionally validate flag shapes with --strict, run two detection passes (missing/value-drift flags and stale flags), merge into one report, then format it as console, JSON, or markdown output" />

![flag-drift-audit console report showing missing flags, value drift, and stale flags](docs/screenshot.png)

*A real capture of `flag-drift-audit` run against this repo's own `fixtures/staging.json`, `fixtures/production.json`, and `fixtures/development.json` exports.*

</div>

## Why flag-drift-audit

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
flag-drift-audit [options] <env1.json|dir> <env2.json|dir> [...more envs]
```

Two environments:

```
node bin/flag-drift-audit.js fixtures/staging.json fixtures/production.json
```

Three or more environments, or a directory of exports:

```
node bin/flag-drift-audit.js fixtures/staging.json fixtures/production.json fixtures/development.json
node bin/flag-drift-audit.js ./flag-exports/
```

See `examples/` for worked comparisons with checked-in expected output,
including a realistic multi-flag, multi-environment scenario in
`examples/realistic/`.

## Options

| Flag | Description |
| --- | --- |
| `-f, --format <console\|json\|markdown>` | Report format (default: console) |
| `-o, --output <path>` | Write the report to a file instead of stdout |
| `--stale-days <N>` | Age threshold for stale flags (default: 90) |
| `--ignore-keys <a,b>` | Comma-separated flag keys to ignore in drift comparison |
| `--strict` | Fail if any config has an invalid flag shape |
| `--fail-on-drift` | Exit with code 2 if drift is found |
| `--no-color` | Disable ANSI color in console output |
| `-h, --help` | Show help |
| `-v, --version` | Show version |

## CI usage

Gate a pipeline on flag drift with `--fail-on-drift`, which sets exit code
`2` when any missing or drifted flags are found (`1` on usage errors, `0`
when clean):

```
flag-drift-audit --fail-on-drift staging.json production.json || exit 1
```

See `examples/ci-usage.yml` for a copy-pasteable GitHub Actions job.

## Use as a GitHub Action

```yaml
- uses: aks-builds/flag-drift-audit@main
  with:
    files: flags/staging.json flags/production.json
    fail-on-drift: "true"
    format: markdown
```

## Directory input

Instead of listing files, point at a directory of exports and each
`*.json` file inside becomes one environment:

```
flag-drift-audit ./flag-exports/
```

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | No usage error; drift may or may not have been found |
| 1 | Usage error (bad arguments, fewer than two files, unreadable/invalid config) |
| 2 | `--fail-on-drift` was set and drift or missing flags were found |

## Troubleshooting

- **"Cannot read config file"** - the path does not exist or is not
  readable; check for typos or permissions.
- **"Invalid JSON in ..."** - the file is not valid JSON; open it in an
  editor with JSON linting to find the exact syntax error.
- **Directory produced 0 environments** - the directory has no JSON
  files directly inside it (subdirectories are not scanned recursively).
- **"Cannot write report to ..."** - the `--output` path's parent
  directory does not exist; create it before running the command.

1.0.0: the CLI surface is stable. Drift, stale-flag detection, and strict
validation work end to end against fixture, example, and realistic
multi-environment configs, with console, JSON, and Markdown report formats
and optional file output via `--output`.

## Real test run

A genuine, passing `npm test` run against this repo (61 tests, 0 failures).
A few lines in the middle are the CLI's own error/validation messages -
intentionally printed by tests that exercise those error paths, not test
failures:

```
$ npm test

> flag-drift-audit@1.0.0 test
> node --test test/*.test.js

Error: provide at least two environment JSON files (or directories) to compare.
Argument error: Unknown option '--bogus-flag'. To specify a positional argument starting with a '-', place it at the end of the command after '--', as in '-- "--bogus-flag"
Error: provide at least two environment JSON files (or directories) to compare.
Strict validation failed:
  - [bad-rollout] Flag "broken" has an out-of-range rollout: -50 (expected 0-100)
Error: --stale-days must be a number, got "abc"
Cannot write report to "no-such-dir/out.json": ENOENT: no such file or directory, open 'no-such-dir/out.json'
✔ exits 0 when there is no drift (134.7035ms)
✔ exits 2 when --fail-on-drift is set and drift exists (143.5886ms)
✔ exits 1 when fewer than two files are provided (147.7734ms)
✔ reports a clear argument error for an unknown flag (147.8302ms)
✔ markdown format produces a report starting with a top-level heading (164.3805ms)
✔ prints a descriptive error when only one environment is provided (157.2349ms)
✔ --strict exits 1 when a config file has an out-of-range rollout (166.2065ms)
✔ --strict exits 1 and reports the offending flag for an invalid rollout (157.0637ms)
✔ --output writes the report to a file instead of stdout (154.2476ms)
✔ --version prints the version from package.json (150.7247ms)
✔ -v is a shorthand alias for --version (156.3087ms)
✔ --output always ends the written file with exactly one trailing newline (161.4177ms)
✔ --stale-days rejects a non-numeric value instead of silently skipping staleness checks (150.5357ms)
✔ --output to a path in a nonexistent directory prints a clean error instead of a stack trace (154.4648ms)
✔ returns empty object when no .flagdriftrc exists (1.7254ms)
✔ loads staleDays and ignoreKeys from .flagdriftrc (3.3132ms)
✔ detects a flag missing from one environment (2.0438ms)
✔ reports no missing flags when environments match (1.0637ms)
✔ detects value drift when rollout percentage differs (0.2217ms)
✔ no value drift when definitions match (0.1544ms)
✔ does not crash when an environment has an empty flag set (0.1302ms)
✔ supports comparing three or more environments at once (0.2156ms)
✔ --ignore-keys equivalent: opts.ignoreKeys excludes fields from drift comparison (0.1838ms)
✔ an environment with zero flags only produces missing entries, no crash (0.1126ms)
✔ nested rollout objects with the same keys in different order are not drift (0.193ms)
✔ nested rollout objects with different values are drift (0.2396ms)
✔ examples fixtures produce the checked-in sample-report.md snapshot (15.0651ms)
✔ examples fixtures produce the checked-in expected markdown report (29.6244ms)
✔ help text documents the core flags (0.7056ms)
✔ full N-way audit combines drift, stale, and ignore-keys in one pass (11.7916ms)
✔ resolveInputPaths expands a directory into its .json files (2.1502ms)
✔ loadEnvironments accepts a directory argument (6.4195ms)
✔ resolveInputPaths returns an empty list for a directory with no JSON files (1.234ms)
✔ loadEnvironmentConfig reads flags and derives env name (2.8298ms)
✔ loadEnvironments keys by environment name (3.3109ms)
✔ throws a clear error for malformed JSON (1.7311ms)
✔ throws a clear error for a missing file (0.2548ms)
✔ fixture files parse regardless of checkout line-ending normalization (1.182ms)
✔ gives a clear error (not a stack trace) when a path does not exist at all (0.2568ms)
✔ a full audit against the realistic 3-env fixtures finds the expected drift shape (8.9291ms)
✔ output contains no ANSI escapes when NO_COLOR is set (98.4974ms)
✔ --no-color flag suppresses ANSI escapes (82.8239ms)
✔ formatConsole mentions missing and drifted flags (1.7847ms)
✔ formatJson round-trips the report shape (0.7805ms)
✔ formatMarkdown renders tables for missing and drifted flags (0.2582ms)
✔ formatReport dispatches on format name (0.2011ms)
✔ formatConsole ends with a one-line summary of counts (0.3105ms)
✔ formatMarkdown renders one table row per environment for a drifted flag (0.1489ms)
✔ formatMarkdown escapes pipe characters that appear in flag or env names (0.1495ms)
✔ flags marked unused are reported as stale (0.9351ms)
✔ flags older than staleDays are reported as stale (0.1641ms)
✔ recently modified flags are not stale (0.0978ms)
✔ ignores an invalid lastModified string instead of throwing (0.9079ms)
✔ a flag exactly at the staleDays boundary counts as stale (0.197ms)
✔ staleDays boundary check is independent of the local system timezone (0.1221ms)
✔ flags a negative rollout percentage as invalid (0.7563ms)
✔ flags a rollout percentage above 100 as invalid (0.1555ms)
✔ accepts a valid rollout percentage (0.0924ms)
✔ validateEnvironment prefixes errors with the environment name (0.2876ms)
✔ rejects a flag definition that is not an object (0.3358ms)
✔ validateEnvironments aggregates errors across all environments (0.3686ms)
ℹ tests 61
ℹ suites 0
ℹ pass 61
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 2313.1408
```

## Example data used in this README

The hero screenshot above compares three mock environment exports checked
into `fixtures/`. Here is `fixtures/staging.json`, the smallest of the
three - a realistic shape for what most flag providers let you download:

```json
{
  "flags": {
    "new-checkout-flow": { "default": true, "rollout": 100, "lastModified": "2025-08-20" },
    "dark-mode": { "default": true, "rollout": 100, "lastModified": "2025-06-01" },
    "beta-search": { "default": false, "rollout": 25, "lastModified": "2025-09-01" },
    "legacy-cart-v1": { "default": false, "rollout": 0, "unused": true, "lastModified": "2024-11-02" }
  }
}
```

## Tags

`feature-flags` `devops` `cli` `config-drift` `release-engineering`
