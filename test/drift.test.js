import { test } from "node:test";
import assert from "node:assert/strict";
import { compareEnvironments } from "../src/drift.js";

test("detects a flag missing from one environment", () => {
  const report = compareEnvironments({
    staging: { a: { default: true }, b: { default: true } },
    production: { a: { default: true } },
  });
  assert.equal(report.missing.length, 1);
  assert.equal(report.missing[0].flag, "b");
  assert.deepEqual(report.missing[0].absentFrom, ["production"]);
});

test("reports no missing flags when environments match", () => {
  const report = compareEnvironments({
    staging: { a: { default: true } },
    production: { a: { default: true } },
  });
  assert.equal(report.missing.length, 0);
});
