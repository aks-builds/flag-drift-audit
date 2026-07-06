import { test } from "node:test";
import assert from "node:assert/strict";
import { detectStaleFlags } from "../src/stale.js";

test("flags marked unused are reported as stale", () => {
  const stale = detectStaleFlags({ staging: { a: { unused: true } } });
  assert.equal(stale.length, 1);
  assert.match(stale[0].reasons[0], /unused/);
});

test("flags older than staleDays are reported as stale", () => {
  const stale = detectStaleFlags(
    { staging: { a: { lastModified: "2024-01-01" } } },
    { staleDays: 30, now: "2024-06-01" }
  );
  assert.equal(stale.length, 1);
  assert.match(stale[0].reasons[0], /unchanged for/);
});

test("recently modified flags are not stale", () => {
  const stale = detectStaleFlags(
    { staging: { a: { lastModified: "2024-05-30" } } },
    { staleDays: 30, now: "2024-06-01" }
  );
  assert.equal(stale.length, 0);
});

test("ignores an invalid lastModified string instead of throwing", () => {
  assert.doesNotThrow(() => {
    const stale = detectStaleFlags({ staging: { a: { lastModified: "not-a-date" } } });
    assert.equal(stale.length, 0);
  });
});

test("a flag exactly at the staleDays boundary counts as stale", () => {
  const stale = detectStaleFlags(
    { staging: { a: { lastModified: "2024-05-02" } } },
    { staleDays: 30, now: "2024-06-01" }
  );
  assert.equal(stale.length, 1);
});

test("staleDays boundary check is independent of the local system timezone", () => {
  const stale = detectStaleFlags(
    { staging: { a: { lastModified: "2024-05-01T23:59:59Z" } } },
    { staleDays: 30, now: "2024-06-01T00:00:01Z" }
  );
  assert.equal(stale.length, 1);
});
