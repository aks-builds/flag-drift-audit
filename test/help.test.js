import { test } from "node:test";
import assert from "node:assert/strict";
import { HELP_TEXT } from "../src/help.js";

test("help text documents the core flags", () => {
  assert.match(HELP_TEXT, /--format/);
  assert.match(HELP_TEXT, /--stale-days/);
  assert.match(HELP_TEXT, /--fail-on-drift/);
});
