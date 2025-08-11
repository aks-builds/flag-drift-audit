import { loadEnvironments } from "./loader.js";
import { compareEnvironments } from "./drift.js";
import { formatConsole, formatJson } from "./report.js";

export function main(argv) {
  const files = argv.filter((a) => !a.startsWith("-"));
  const formatArgIndex = argv.findIndex((a) => a === "--format" || a === "-f");
  const format = formatArgIndex >= 0 ? argv[formatArgIndex + 1] : "console";

  if (files.length < 2) {
    console.log("Usage: flag-drift-audit [--format console|json] <env1.json> <env2.json> [...]");
    return;
  }
  const environments = loadEnvironments(files);
  const report = compareEnvironments(environments);
  console.log(format === "json" ? formatJson(report) : formatConsole(report));
}
