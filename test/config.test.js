import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { loadRcConfig } from "../src/config.js";

test("returns empty object when no .flagdriftrc exists", () => {
  assert.deepEqual(loadRcConfig("fixtures"), {});
});

test("loads staleDays and ignoreKeys from .flagdriftrc", () => {
  mkdirSync(".tmp-rc-test", { recursive: true });
  writeFileSync(".tmp-rc-test/.flagdriftrc", JSON.stringify({ staleDays: 45, ignoreKeys: ["lastModified"] }));
  try {
    const rc = loadRcConfig(".tmp-rc-test");
    assert.equal(rc.staleDays, 45);
    assert.deepEqual(rc.ignoreKeys, ["lastModified"]);
  } finally {
    rmSync(".tmp-rc-test", { recursive: true, force: true });
  }
});
