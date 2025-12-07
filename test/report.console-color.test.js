import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

test("output contains no ANSI escapes when NO_COLOR is set", () => {
  const out = execFileSync(
    "node",
    ["bin/flag-drift-audit.js", "fixtures/staging.json", "fixtures/production.json"],
    { encoding: "utf8", env: { ...process.env, NO_COLOR: "1" } }
  );
  assert.doesNotMatch(out, /\x1b\[/);
});

test("--no-color flag suppresses ANSI escapes", () => {
  const out = execFileSync(
    "node",
    ["bin/flag-drift-audit.js", "--no-color", "fixtures/staging.json", "fixtures/production.json"],
    { encoding: "utf8" }
  );
  assert.doesNotMatch(out, /\x1b\[/);
});
