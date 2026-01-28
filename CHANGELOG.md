# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.4.0] - 2026-01-29

### Added

- `--help` / `-h` and `--version` / `-v` flags, reading version from package.json
- npm publish workflow triggered on tag push
- CI and npm version badges, exit-code reference table in README

### Fixed

- CRLF line endings on Windows checkouts no longer risk breaking fixture JSON parsing

## [0.3.1] - 2025-12-30

### Fixed

- `detectStaleFlags` no longer throws on an invalid `lastModified` string

## [0.3.0] - 2025-11-30

### Added

- `--ignore-keys` CLI flag and `.flagdriftrc` config file support
- `--fail-on-drift` flag with exit code 2 for CI gating
- Config shape validator flagging out-of-range rollout percentages
- CLI argument parsing rewritten on `node:util` `parseArgs`

## [0.2.0] - 2025-09-30

### Added

- Stale/orphaned flag detection via `unused` marker and `lastModified` age heuristic
- `--stale-days` CLI flag
- Markdown report formatter
- `report/` module split (console, json, markdown, index)

### Fixed

- Drift comparison no longer crashes on an empty environment flag set

## [0.1.0] - 2025-08-22

### Added

- Config loader for environment JSON exports
- Drift detection for missing flags and value/rollout drift
- Console and JSON report formatters
- `--format` CLI flag
