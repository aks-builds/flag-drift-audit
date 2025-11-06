import { readFileSync, existsSync } from "node:fs";

const RC_FILENAME = ".flagdriftrc";

export function loadRcConfig(cwd = process.cwd()) {
  const path = `${cwd}/${RC_FILENAME}`;
  if (!existsSync(path)) return {};
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (err) {
    throw new Error(`Invalid ${RC_FILENAME}: ${err.message}`);
  }
}
