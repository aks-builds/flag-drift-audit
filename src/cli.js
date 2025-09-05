import { loadEnvironments } from "./loader.js";
import { compareEnvironments } from "./drift.js";
import { detectStaleFlags } from "./stale.js";
import { formatConsole, formatJson } from "./report.js";

export function main(argv) {
  const files = argv.filter((a) => !a.startsWith("-"));
  const formatArgIndex = argv.findIndex((a) => a === "--format" || a === "-f");
  const format = formatArgIndex >= 0 ? argv[formatArgIndex + 1] : "console";
  const staleDaysIndex = argv.findIndex((a) => a === "--stale-days");
  const staleDays = staleDaysIndex >= 0 ? Number(argv[staleDaysIndex + 1]) : undefined;

  if (files.length < 2) {
    console.log("Usage: flag-drift-audit [--format console|json] [--stale-days N] <env1.json> <env2.json> [...]");
    return;
  }
  const environments = loadEnvironments(files);
  const drift = compareEnvironments(environments);
  const stale = detectStaleFlags(environments, { staleDays });
  const report = { ...drift, stale };
  console.log(format === "json" ? formatJson(report) : formatConsole(report));
}
