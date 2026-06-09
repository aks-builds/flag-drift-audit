import { test } from "node:test";
import assert from "node:assert/strict";
import { loadEnvironments } from "../src/loader.js";
import { compareEnvironments } from "../src/drift.js";
import { detectStaleFlags } from "../src/stale.js";

test("a full audit against the realistic 3-env fixtures finds the expected drift shape", () => {
  const environments = loadEnvironments([
    "examples/realistic/staging.json",
    "examples/realistic/production.json",
    "examples/realistic/development.json",
  ]);
  const drift = compareEnvironments(environments);
  const stale = detectStaleFlags(environments, { now: "2026-06-08" });

  assert.equal(drift.envNames.length, 3);
  assert.ok(drift.missing.some((m) => m.flag === "loyalty-tier-preview"));
  assert.ok(drift.valueDrift.some((d) => d.flag === "checkout-v3"));
  assert.ok(stale.some((s) => s.flag === "legacy-search-fallback"));
});
