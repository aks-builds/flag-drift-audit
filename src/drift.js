const NUMERIC_EPSILON = 1e-9;

export function compareEnvironments(environments, opts = {}) {
  const ignoreKeys = new Set(opts.ignoreKeys ?? []);
  const envNames = Object.keys(environments);
  const allFlagKeys = new Set();
  for (const env of envNames) {
    const flags = environments[env] ?? {};
    for (const key of Object.keys(flags)) allFlagKeys.add(key);
  }

  const missing = [];
  const valueDrift = [];

  for (const flagKey of [...allFlagKeys].sort()) {
    const presentIn = envNames.filter((e) => flagKey in (environments[e] ?? {}));
    const absentFrom = envNames.filter((e) => !(flagKey in (environments[e] ?? {})));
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

function hasDrift(flagDefs, ignoreKeys) {
  for (let i = 1; i < flagDefs.length; i++) {
    if (!definitionsEqual(flagDefs[0], flagDefs[i], ignoreKeys)) return true;
  }
  return false;
}

function definitionsEqual(a, b, ignoreKeys) {
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) {
    return numericSafeEqual(a, b);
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
  if (typeof a === "object" && typeof b === "object" && a !== null && b !== null && !Array.isArray(a) && !Array.isArray(b)) {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const key of keys) {
      if (!deepEqual(a[key], b[key])) return false;
    }
    return true;
  }
  return JSON.stringify(a) === JSON.stringify(b);
}
