import { readFileSync } from "node:fs";
import { basename } from "node:path";

export function loadEnvironmentConfig(filePath) {
  let raw;
  try {
    raw = readFileSync(filePath, "utf8");
  } catch (err) {
    throw new Error(`Cannot read config file "${filePath}": ${err.message}`);
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new Error(`Invalid JSON in "${filePath}": ${err.message}`);
  }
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
