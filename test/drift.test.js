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

test("detects value drift when rollout percentage differs", () => {
  const report = compareEnvironments({
    staging: { a: { default: true, rollout: 100 } },
    production: { a: { default: true, rollout: 50 } },
  });
  assert.equal(report.valueDrift.length, 1);
  assert.equal(report.valueDrift[0].flag, "a");
});

test("no value drift when definitions match", () => {
  const report = compareEnvironments({
    staging: { a: { default: true, rollout: 100 } },
    production: { a: { default: true, rollout: 100 } },
  });
  assert.equal(report.valueDrift.length, 0);
});

test("does not crash when an environment has an empty flag set", () => {
  const report = compareEnvironments({ staging: {}, production: { a: { default: true } } });
  assert.equal(report.missing.length, 1);
  assert.equal(report.missing[0].flag, "a");
});

test("supports comparing three or more environments at once", () => {
  const report = compareEnvironments({
    staging: { a: { default: true, rollout: 100 } },
    production: { a: { default: true, rollout: 50 } },
    development: { a: { default: true, rollout: 100 }, b: { default: true } },
  });
  assert.equal(report.envNames.length, 3);
  assert.equal(report.missing.length, 1);
  assert.deepEqual(report.missing[0].absentFrom.sort(), ["production", "staging"]);
  assert.equal(report.valueDrift.length, 1);
});

test("--ignore-keys equivalent: opts.ignoreKeys excludes fields from drift comparison", () => {
  const report = compareEnvironments(
    {
      staging: { a: { default: true, lastModified: "2025-01-01" } },
      production: { a: { default: true, lastModified: "2025-06-01" } },
    },
    { ignoreKeys: ["lastModified"] }
  );
  assert.equal(report.valueDrift.length, 0);
});

test("an environment with zero flags only produces missing entries, no crash", () => {
  const report = compareEnvironments({
    empty: {},
    staging: { a: { default: true } },
  });
  assert.equal(report.missing.length, 1);
  assert.equal(report.valueDrift.length, 0);
});

test("nested rollout objects with the same keys in different order are not drift", () => {
  const report = compareEnvironments({
    staging: { a: { rollout: { percentage: 50, strategy: "gradual" } } },
    production: { a: { rollout: { strategy: "gradual", percentage: 50 } } },
  });
  assert.equal(report.valueDrift.length, 0);
});

test("nested rollout objects with different values are drift", () => {
  const report = compareEnvironments({
    staging: { a: { rollout: { percentage: 50, strategy: "gradual" } } },
    production: { a: { rollout: { percentage: 90, strategy: "gradual" } } },
  });
  assert.equal(report.valueDrift.length, 1);
});
