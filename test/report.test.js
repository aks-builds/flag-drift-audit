import { test } from "node:test";
import assert from "node:assert/strict";
import { formatConsole, formatJson, formatMarkdown, formatReport } from "../src/report/index.js";
import { compareEnvironments } from "../src/drift.js";

const sample = compareEnvironments({
  staging: { a: { default: true, rollout: 100 }, b: { default: true } },
  production: { a: { default: true, rollout: 50 } },
});

test("formatConsole mentions missing and drifted flags", () => {
  const out = formatConsole(sample);
  assert.match(out, /Missing flags/);
  assert.match(out, /Value drift/);
});

test("formatJson round-trips the report shape", () => {
  const out = JSON.parse(formatJson(sample));
  assert.deepEqual(out.envNames.sort(), ["production", "staging"]);
  assert.equal(out.missing.length, 1);
  assert.equal(out.valueDrift.length, 1);
});

test("formatMarkdown renders tables for missing and drifted flags", () => {
  const out = formatMarkdown(sample);
  assert.match(out, /## Missing Flags/);
  assert.match(out, /\| Flag \| Present In \| Absent From \|/);
});

test("formatReport dispatches on format name", () => {
  assert.match(formatReport(sample, "json"), /^{/);
  assert.match(formatReport(sample, "markdown"), /^# Flag Drift Audit/);
  assert.match(formatReport(sample, "console"), /Flag Drift Audit -/);
});

test("formatConsole ends with a one-line summary of counts", () => {
  const out = formatConsole(sample);
  assert.match(out, /Summary: 1 missing, 1 drifted, \d+ stale/);
});

test("formatMarkdown renders one table row per environment for a drifted flag", () => {
  const out = formatMarkdown(sample);
  const rows = out.split("\n").filter((l) => l.startsWith("| a |"));
  assert.equal(rows.length, 2);
});

test("formatMarkdown escapes pipe characters that appear in flag or env names", () => {
  const withPipe = compareEnvironments({
    "staging|canary": { "weird|flag": { default: true } },
    production: {},
  });
  const out = formatMarkdown(withPipe);
  assert.match(out, /staging\\\|canary/);
  assert.match(out, /weird\\\|flag/);
});
