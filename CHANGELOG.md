# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [1.0.0] - 2026-07-16

### Added

- README now embeds a real terminal screenshot of the console report

### Fixed

- `npm test` and `npm run test:coverage` now pass an explicit `test/*.test.js` glob instead of a bare directory, avoiding a `MODULE_NOT_FOUND` crash under Node 24's test runner
- `--stale-days` now rejects non-numeric values with a clear error instead of silently disabling lastModified-based staleness checks
- `--output` to a path in a nonexistent directory now prints a clean error instead of an uncaught ENOENT stack trace

### Changed

- package.json now lists an explicit `files` allowlist alongside `.npmignore` for a leaner npm tarball

## [0.9.0] - 2026-06-30

### Added

- `action.yml` composite GitHub Action for reuse in other repos
- Realistic 3-environment example fixtures under `examples/realistic/`
- `npm publish --dry-run` verification step ahead of the real publish

### Fixed

- File output (`--output`) always ends with exactly one trailing newline

### Changed

- Internal cleanup of `src/drift.js`: unified deep-equal helper, no behavior change

## [0.7.0] - 2026-05-31

### Added

- `--output` flag to write reports to a file
- JSDoc type definitions for core data shapes
- `npm run test:coverage` using `node --experimental-test-coverage`

### Fixed

- Missing config files now produce a clean CLI error instead of an uncaught exception
- Markdown report escapes pipe characters in every column, not just flag names

## [0.6.0] - 2026-04-30

### Added

- Report format registry in `report/index.js`
- `examples/sample-report.md` snapshot test

### Changed

- Config loading now caches parsed files to avoid redundant reads during `--strict` + audit runs

## [0.5.0] - 2026-03-31

### Added

- `--strict` flag validating flag shape (out-of-range rollout percentages, non-object definitions)
- `examples/ci-usage.yml` sample GitHub Actions job

### Fixed

- Nested rollout object comparison now does a real deep-equal instead of relying on key iteration order

## [0.4.1] - 2026-02-28

### Fixed

- Directory input expansion now normalizes path separators on Windows
- Clearer error messaging when fewer than two environments are provided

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
