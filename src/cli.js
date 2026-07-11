import { parseArgs } from "node:util";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { loadEnvironments } from "./loader.js";
import { compareEnvironments } from "./drift.js";
import { detectStaleFlags } from "./stale.js";
import { validateEnvironments } from "./validate.js";
import { formatReport } from "./report/index.js";
import { loadRcConfig } from "./config.js";
import { HELP_TEXT } from "./help.js";

function readPackageVersion() {
  const pkgPath = new URL("../package.json", import.meta.url);
  const pkg = JSON.parse(readFileSync(fileURLToPath(pkgPath), "utf8"));
  return pkg.version;
}

function parseCliArgs(argv) {
  return parseArgs({
    args: argv,
    options: {
      format: { type: "string", short: "f" },
      output: { type: "string", short: "o" },
      "stale-days": { type: "string" },
      "ignore-keys": { type: "string" },
      "fail-on-drift": { type: "boolean", default: false },
      "no-color": { type: "boolean", default: false },
      strict: { type: "boolean", default: false },
      version: { type: "boolean", short: "v", default: false },
      help: { type: "boolean", short: "h", default: false },
    },
    allowPositionals: true,
  });
}

function writeOutput(output, outputPath) {
  const withNewline = output.endsWith("\n") ? output : `${output}\n`;
  if (!outputPath) {
    process.stdout.write(withNewline);
    return;
  }
  try {
    writeFileSync(outputPath, withNewline);
  } catch (err) {
    throw new Error(`Cannot write report to "${outputPath}": ${err.message}`);
  }
}

function runAudit(positionals, values, rc) {
  if (values["no-color"]) process.env.NO_COLOR = "1";

  const format = values.format ?? rc.format ?? "console";

  let staleDays = rc.staleDays;
  if (values["stale-days"] !== undefined) {
    const parsed = Number(values["stale-days"]);
    if (Number.isNaN(parsed)) {
      console.error(`Error: --stale-days must be a number, got "${values["stale-days"]}"`);
      process.exitCode = 1;
      return;
    }
    staleDays = parsed;
  }

  const ignoreKeys = values["ignore-keys"]
    ? values["ignore-keys"].split(",").map((k) => k.trim()).filter(Boolean)
    : rc.ignoreKeys ?? [];

  if (positionals.length < 2) {
    console.error("Error: provide at least two environment JSON files (or directories) to compare.");
    console.log(HELP_TEXT);
    process.exitCode = 1;
    return;
  }

  let environments;
  try {
    environments = loadEnvironments(positionals);
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
    return;
  }

  if (values.strict) {
    const errors = validateEnvironments(environments);
    if (errors.length > 0) {
      console.error("Strict validation failed:");
      for (const e of errors) console.error(`  - ${e}`);
      process.exitCode = 1;
      return;
    }
  }

  const drift = compareEnvironments(environments, { ignoreKeys });
  const stale = detectStaleFlags(environments, { staleDays });
  const report = { ...drift, stale };
  try {
    writeOutput(formatReport(report, format), values.output);
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
    return;
  }

  const hasDrift = drift.missing.length > 0 || drift.valueDrift.length > 0;
  if (values["fail-on-drift"] && hasDrift) {
    process.exitCode = 2;
  }
}

export function main(argv) {
  const rc = loadRcConfig();
  let values, positionals;
  try {
    ({ values, positionals } = parseCliArgs(argv));
  } catch (err) {
    console.error(`Argument error: ${err.message}`);
    process.exitCode = 1;
    return;
  }

  if (values.version) {
    console.log(readPackageVersion());
    return;
  }
  if (values.help || positionals.length === 0) {
    console.log(HELP_TEXT);
    return;
  }

  runAudit(positionals, values, rc);
}
