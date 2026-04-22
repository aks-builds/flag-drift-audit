import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadEnvironments } from "../src/loader.js";
import { compareEnvironments } from "../src/drift.js";
import { detectStaleFlags } from "../src/stale.js";
import { formatMarkdown } from "../src/report/index.js";

test("examples fixtures produce the checked-in sample-report.md snapshot", () => {
  const environments = loadEnvironments(["examples/env-a.json", "examples/env-b.json"]);
  const drift = compareEnvironments(environments);
  const stale = detectStaleFlags(environments, { now: "2026-04-21" });
  const report = { ...drift, stale };
  const actual = formatMarkdown(report);
  const expected = readFileSync("examples/sample-report.md", "utf8").trim();
  assert.equal(actual.trim(), expected);
});
