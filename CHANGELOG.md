# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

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
