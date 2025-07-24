import { loadEnvironments } from "./loader.js";

export function main(argv) {
  const files = argv.filter((a) => !a.startsWith("-"));
  if (files.length === 0) {
    console.log("Usage: flag-drift-audit <env1.json> <env2.json> [...]");
    return;
  }
  const environments = loadEnvironments(files);
  for (const [envName, flags] of Object.entries(environments)) {
    console.log(`${envName}: ${Object.keys(flags).length} flags`);
  }
}
