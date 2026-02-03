import { test } from "node:test";
import assert from "node:assert/strict";
import { loadEnvironments, resolveInputPaths } from "../src/loader.js";

test("resolveInputPaths expands a directory into its .json files", () => {
  const resolved = resolveInputPaths(["fixtures/envdir"]);
  assert.equal(resolved.length, 2);
});

test("loadEnvironments accepts a directory argument", () => {
  const envs = loadEnvironments(["fixtures/envdir"]);
  assert.deepEqual(Object.keys(envs).sort(), ["production", "staging"]);
});
