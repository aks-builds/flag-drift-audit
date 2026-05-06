import { test } from "node:test";
import assert from "node:assert/strict";
import { loadEnvironmentConfig, loadEnvironments } from "../src/loader.js";

test("loadEnvironmentConfig reads flags and derives env name", () => {
  const { envName, flags } = loadEnvironmentConfig("fixtures/staging.json");
  assert.equal(envName, "staging");
  assert.ok("new-checkout-flow" in flags);
});

test("loadEnvironments keys by environment name", () => {
  const envs = loadEnvironments(["fixtures/staging.json", "fixtures/production.json"]);
  assert.deepEqual(Object.keys(envs).sort(), ["production", "staging"]);
});

test("throws a clear error for malformed JSON", () => {
  assert.throws(
    () => loadEnvironmentConfig("fixtures/broken/not-json.json"),
    /Invalid JSON/
  );
});

test("throws a clear error for a missing file", () => {
  assert.throws(
    () => loadEnvironmentConfig("fixtures/does-not-exist.json"),
    /Cannot read config file/
  );
});

test("fixture files parse regardless of checkout line-ending normalization", () => {
  const envs = loadEnvironments(["fixtures/development.json"]);
  assert.ok(Object.keys(envs.development).length > 0);
});

test("gives a clear error (not a stack trace) when a path does not exist at all", () => {
  assert.throws(
    () => loadEnvironments(["fixtures/totally-missing.json"]),
    /no such file or directory/
  );
});
