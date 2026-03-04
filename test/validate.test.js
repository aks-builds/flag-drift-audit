import { test } from "node:test";
import assert from "node:assert/strict";
import { validateFlagDefinition, validateEnvironment, validateEnvironments } from "../src/validate.js";

test("flags a negative rollout percentage as invalid", () => {
  const errors = validateFlagDefinition("a", { rollout: -10 });
  assert.equal(errors.length, 1);
});

test("flags a rollout percentage above 100 as invalid", () => {
  const errors = validateFlagDefinition("a", { rollout: 150 });
  assert.equal(errors.length, 1);
});

test("accepts a valid rollout percentage", () => {
  const errors = validateFlagDefinition("a", { rollout: 50 });
  assert.equal(errors.length, 0);
});

test("validateEnvironment prefixes errors with the environment name", () => {
  const errors = validateEnvironment("staging", { a: { rollout: -1 } });
  assert.match(errors[0], /^\[staging\]/);
});

test("rejects a flag definition that is not an object", () => {
  const errors = validateFlagDefinition("a", "not-an-object");
  assert.equal(errors.length, 1);
});

test("validateEnvironments aggregates errors across all environments", () => {
  const errors = validateEnvironments({
    staging: { a: { rollout: -5 } },
    production: { b: { rollout: 200 } },
  });
  assert.equal(errors.length, 2);
});
