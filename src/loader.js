import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { basename, join, sep } from "node:path";

const configCache = new Map();

export function loadEnvironmentConfig(filePath) {
  if (configCache.has(filePath)) return configCache.get(filePath);

  if (!existsSync(filePath)) {
    throw new Error(`Cannot read config file "${filePath}": no such file or directory`);
  }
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
  const result = { envName, flags: parsed.flags ?? parsed };
  configCache.set(filePath, result);
  return result;
}

function expandDirectory(dirPath) {
  return readdirSync(dirPath)
    .filter((name) => name.toLowerCase().endsWith(".json"))
    .map((name) => join(dirPath, name).split(sep).join("/"));
}

export function resolveInputPaths(paths) {
  const resolved = [];
  for (const p of paths) {
    if (!existsSync(p)) {
      throw new Error(`Cannot read config file "${p}": no such file or directory`);
    }
    if (statSync(p).isDirectory()) {
      resolved.push(...expandDirectory(p));
    } else {
      resolved.push(p);
    }
  }
  return resolved;
}

export function loadEnvironments(filePaths) {
  const environments = {};
  for (const filePath of resolveInputPaths(filePaths)) {
    const { envName, flags } = loadEnvironmentConfig(filePath);
    environments[envName] = flags;
  }
  return environments;
}
