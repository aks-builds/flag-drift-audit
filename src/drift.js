const NUMERIC_EPSILON = 1e-9;

export function compareEnvironments(environments, opts = {}) {
  const ignoreKeys = new Set(opts.ignoreKeys ?? []);
  const envNames = Object.keys(environments);
  const allFlagKeys = collectFlagKeys(environments, envNames);

  const missing = [];
  const valueDrift = [];

  for (const flagKey of [...allFlagKeys].sort()) {
    const presentIn = envNames.filter((e) => flagKey in (environments[e] ?? {}));
    const absentFrom = envNames.filter((e) => !presentIn.includes(e));
    if (absentFrom.length > 0) {
      missing.push({ flag: flagKey, presentIn, absentFrom });
    }
    if (presentIn.length > 1) {
      const values = presentIn.map((e) => ({ env: e, value: environments[e][flagKey] }));
      if (hasDrift(values.map((v) => v.value), ignoreKeys)) {
        valueDrift.push({ flag: flagKey, values });
      }
    }
  }

  return { envNames, missing, valueDrift };
}

function collectFlagKeys(environments, envNames) {
  const keys = new Set();
  for (const env of envNames) {
    for (const key of Object.keys(environments[env] ?? {})) keys.add(key);
  }
  return keys;
}

function hasDrift(flagDefs, ignoreKeys) {
  return flagDefs.slice(1).some((def) => !definitionsEqual(flagDefs[0], def, ignoreKeys));
}

function definitionsEqual(a, b, ignoreKeys) {
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) {
    return deepEqual(a, b);
  }
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const key of keys) {
    if (ignoreKeys.has(key)) continue;
    if (!deepEqual(a[key], b[key])) return false;
  }
  return true;
}

function deepEqual(a, b) {
  if (typeof a === "number" && typeof b === "number") {
    return Math.abs(a - b) < NUMERIC_EPSILON;
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    return [...keys].every((key) => deepEqual(a[key], b[key]));
  }
  return JSON.stringify(a) === JSON.stringify(b);
}

function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
