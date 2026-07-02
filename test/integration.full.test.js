import { test } from "node:test";
import assert from "node:assert/strict";
import { loadEnvironments } from "../src/loader.js";
import { compareEnvironments } from "../src/drift.js";
import { detectStaleFlags } from "../src/stale.js";
import { formatReport } from "../src/report/index.js";

test("full N-way audit combines drift, stale, and ignore-keys in one pass", () => {
  const environments = loadEnvironments([
    "examples/realistic/staging.json",
    "examples/realistic/production.json",
    "examples/realistic/development.json",
  ]);
  const drift = compareEnvironments(environments, { ignoreKeys: ["lastModified"] });
  const stale = detectStaleFlags(environments, { now: "2026-06-08" });
  const report = { ...drift, stale };

  for (const format of ["console", "json", "markdown"]) {
    const out = formatReport(report, format);
    assert.ok(out.length > 0);
  }
  assert.ok(drift.valueDrift.every((d) => d.flag !== "dark-mode-default"));
});
