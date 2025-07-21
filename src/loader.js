import { readFileSync } from "node:fs";
import { basename } from "node:path";

export function loadEnvironmentConfig(filePath) {
  const raw = readFileSync(filePath, "utf8");
  const parsed = JSON.parse(raw);
  const envName = basename(filePath).replace(/\.json$/i, "");
  return { envName, flags: parsed.flags ?? parsed };
}

export function loadEnvironments(filePaths) {
  const environments = {};
  for (const filePath of filePaths) {
    const { envName, flags } = loadEnvironmentConfig(filePath);
    environments[envName] = flags;
  }
  return environments;
}
