import { parseArgs } from "node:util";
import { loadEnvironments } from "./loader.js";
import { compareEnvironments } from "./drift.js";
import { detectStaleFlags } from "./stale.js";
import { formatReport } from "./report/index.js";
import { loadRcConfig } from "./config.js";

export function main(argv) {
  const rc = loadRcConfig();
  let values, positionals;
  try {
    ({ values, positionals } = parseArgs({
      args: argv,
      options: {
        format: { type: "string", short: "f" },
        "stale-days": { type: "string" },
        "ignore-keys": { type: "string" },
        "fail-on-drift": { type: "boolean", default: false },
        "no-color": { type: "boolean", default: false },
      },
      allowPositionals: true,
    }));
  } catch (err) {
    console.error(`Argument error: ${err.message}`);
    process.exitCode = 1;
    return;
  }

  if (values["no-color"]) process.env.NO_COLOR = "1";

  const format = values.format ?? rc.format ?? "console";
  const staleDays = values["stale-days"] !== undefined ? Number(values["stale-days"]) : rc.staleDays;
  const ignoreKeys = values["ignore-keys"]
    ? values["ignore-keys"].split(",").map((k) => k.trim()).filter(Boolean)
    : rc.ignoreKeys ?? [];

  if (positionals.length < 2) {
    console.error("Error: provide at least two environment JSON files to compare.");
    console.log("Usage: flag-drift-audit [--format console|json|markdown] [--stale-days N] [--ignore-keys a,b] [--fail-on-drift] [--no-color] <env1.json> <env2.json> [...more envs]");
    process.exitCode = 1;
    return;
  }
  const environments = loadEnvironments(positionals);
  const drift = compareEnvironments(environments, { ignoreKeys });
  const stale = detectStaleFlags(environments, { staleDays });
  const report = { ...drift, stale };
  console.log(formatReport(report, format));

  const hasDrift = drift.missing.length > 0 || drift.valueDrift.length > 0;
  if (values["fail-on-drift"] && hasDrift) {
    process.exitCode = 2;
  }
}
