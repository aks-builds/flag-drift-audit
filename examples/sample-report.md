# Flag Drift Audit

Environments: env-a, env-b

## Missing Flags

| Flag | Present In | Absent From |
| --- | --- | --- |
| old-banner | env-a | env-b |

## Value Drift

| Flag | Environment | Value |
| --- | --- | --- |
| checkout-v2 | env-a | {"default":true,"rollout":100,"lastModified":"2025-09-01"} |
| checkout-v2 | env-b | {"default":true,"rollout":75,"lastModified":"2025-09-15"} |

## Stale / Orphaned Flags

| Environment | Flag | Reason |
| --- | --- | --- |
| env-a | checkout-v2 | unchanged for 232d |
| env-a | loyalty-points | unchanged for 202d |
| env-a | old-banner | marked unused, unchanged for 841d |
| env-b | checkout-v2 | unchanged for 218d |
| env-b | loyalty-points | unchanged for 202d |
