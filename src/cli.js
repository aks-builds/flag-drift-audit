import { loadEnvironments } from "./loader.js";
import { compareEnvironments } from "./drift.js";
import { detectStaleFlags } from "./stale.js";
import { formatReport } from "./report/index.js";
import { loadRcConfig } from "./config.js";

function parseIgnoreKeys(argv, rcIgnoreKeys) {
  const idx = argv.findIndex((a) => a === "--ignore-keys");
  if (idx < 0) return rcIgnoreKeys ?? [];
  return (argv[idx + 1] ?? "").split(",").map((k) => k.trim()).filter(Boolean);
}

export function main(argv) {
  const rc = loadRcConfig();
  const files = argv.filter((a) => !a.startsWith("-"));
  const formatArgIndex = argv.findIndex((a) => a === "--format" || a === "-f");
  const format = formatArgIndex >= 0 ? argv[formatArgIndex + 1] : rc.format ?? "console";
  const staleDaysIndex = argv.findIndex((a) => a === "--stale-days");
  const staleDays = staleDaysIndex >= 0 ? Number(argv[staleDaysIndex + 1]) : rc.staleDays;
  const ignoreKeys = parseIgnoreKeys(argv, rc.ignoreKeys);
  const failOnDrift = argv.includes("--fail-on-drift");

  if (files.length < 2) {
    console.error("Error: provide at least two environment JSON files to compare.");
    console.log("Usage: flag-drift-audit [--format console|json|markdown] [--stale-days N] [--ignore-keys a,b] [--fail-on-drift] <env1.json> <env2.json> [...more envs]");
    process.exitCode = 1;
    return;
  }
  const environments = loadEnvironments(files);
  const drift = compareEnvironments(environments, { ignoreKeys });
  const stale = detectStaleFlags(environments, { staleDays });
  const report = { ...drift, stale };
  console.log(formatReport(report, format));

  const hasDrift = drift.missing.length > 0 || drift.valueDrift.length > 0;
  if (failOnDrift && hasDrift) {
    process.exitCode = 2;
  }
}
