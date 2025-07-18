# flag-drift-audit

Multi-environment feature-flag setups drift silently: a flag gets added in
staging and forgotten in production, a rollout percentage gets bumped in one
environment and not another, or a flag outlives its purpose and nobody
removes it. These are the JSON exports most flag providers already let you
download - this project is about diffing them properly.

## Status

Early scaffold. Not yet functional. Planned pieces:

- Load environment JSON exports (e.g. `staging.json`, `production.json`)
- Diff flags present in one environment but not another
- Diff default values / rollout percentages across environments
- Flag orphaned/stale flags via an `unused` marker or age heuristic
- Console, JSON, and Markdown report output
