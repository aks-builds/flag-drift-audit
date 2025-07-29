import { loadEnvironments } from "./loader.js";
import { compareEnvironments } from "./drift.js";
import { formatConsole } from "./report.js";

export function main(argv) {
  const files = argv.filter((a) => !a.startsWith("-"));
  if (files.length < 2) {
    console.log("Usage: flag-drift-audit <env1.json> <env2.json> [...]");
    return;
  }
  const environments = loadEnvironments(files);
  const report = compareEnvironments(environments);
  console.log(formatConsole(report));
}
