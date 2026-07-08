# Contributing

Thanks for considering a contribution to flag-drift-audit.

## Setup

```
git clone https://github.com/aks-builds/flag-drift-audit.git
cd flag-drift-audit
npm test
```

There are no runtime dependencies, so there is no `npm install` step.

## Guidelines

- Add a test alongside any behavior change (`test/*.test.js`, run via
  `node --test test/*.test.js`).
- Keep the CLI dependency-free where practical.
- Update `CHANGELOG.md` under `[Unreleased]` for any user-facing change.

## Running a single test file

```
node --test test/drift.test.js
```

## Linting

```
npx eslint .
```
