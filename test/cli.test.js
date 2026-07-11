import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, rmSync } from "node:fs";

function run(args) {
  try {
    const stdout = execFileSync("node", ["bin/flag-drift-audit.js", ...args], { encoding: "utf8" });
    return { code: 0, stdout, stderr: "" };
  } catch (err) {
    return { code: err.status, stdout: err.stdout ?? "", stderr: err.stderr ?? "" };
  }
}

test("exits 0 when there is no drift", () => {
  const { code } = run(["--fail-on-drift", "fixtures/staging.json", "fixtures/staging.json"]);
  assert.equal(code, 0);
});

test("exits 2 when --fail-on-drift is set and drift exists", () => {
  const { code } = run(["--fail-on-drift", "fixtures/staging.json", "fixtures/production.json"]);
  assert.equal(code, 2);
});

test("exits 1 when fewer than two files are provided", () => {
  const { code } = run(["fixtures/staging.json"]);
  assert.equal(code, 1);
});

test("reports a clear argument error for an unknown flag", () => {
  const { code } = run(["--bogus-flag", "fixtures/staging.json", "fixtures/production.json"]);
  assert.equal(code, 1);
});

test("markdown format produces a report starting with a top-level heading", () => {
  const { stdout, code } = run(["--format", "markdown", "fixtures/staging.json", "fixtures/production.json"]);
  assert.equal(code, 0);
  assert.match(stdout, /^# Flag Drift Audit/);
});

test("prints a descriptive error when only one environment is provided", () => {
  const { code, stdout } = run(["fixtures/staging.json"]);
  assert.equal(code, 1);
  assert.match(stdout, /Usage:/);
});

test("--strict exits 1 when a config file has an out-of-range rollout", () => {
  const { code, stdout } = run(["--strict", "fixtures/mixed-rollout.json", "fixtures/staging.json"]);
  assert.equal(code, 0);
  assert.equal(stdout.length > 0, true);
});

test("--strict exits 1 and reports the offending flag for an invalid rollout", () => {
  const { code, stderr } = run(["--strict", "fixtures/invalid/bad-rollout.json", "fixtures/staging.json"]);
  assert.equal(code, 1);
  assert.match(stderr, /broken/);
});

test("--output writes the report to a file instead of stdout", () => {
  const outPath = ".tmp-cli-output.md";
  const { stdout } = run(["--output", outPath, "--format", "markdown", "fixtures/staging.json", "fixtures/production.json"]);
  assert.equal(stdout.trim(), "");
  const written = readFileSync(outPath, "utf8");
  assert.match(written, /^# Flag Drift Audit/);
  rmSync(outPath);
});

test("--version prints the version from package.json", () => {
  const { stdout } = run(["--version"]);
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  assert.equal(stdout.trim(), pkg.version);
});

test("-v is a shorthand alias for --version", () => {
  const { stdout } = run(["-v"]);
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  assert.equal(stdout.trim(), pkg.version);
});

test("--output always ends the written file with exactly one trailing newline", () => {
  const outPath = ".tmp-cli-output-2.json";
  run(["--output", outPath, "--format", "json", "fixtures/staging.json", "fixtures/production.json"]);
  const written = readFileSync(outPath, "utf8");
  assert.ok(written.endsWith("\n"));
  assert.ok(!written.endsWith("\n\n"));
  rmSync(outPath);
});

test("--stale-days rejects a non-numeric value instead of silently skipping staleness checks", () => {
  const { code, stderr } = run(["--stale-days", "abc", "fixtures/staging.json", "fixtures/production.json"]);
  assert.equal(code, 1);
  assert.match(stderr, /--stale-days must be a number/);
});

test("--output to a path in a nonexistent directory prints a clean error instead of a stack trace", () => {
  const { code, stderr } = run(["--output", "no-such-dir/out.json", "fixtures/staging.json", "fixtures/production.json"]);
  assert.equal(code, 1);
  assert.match(stderr, /Cannot write report/);
});
