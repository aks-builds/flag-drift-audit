export function compareEnvironments(environments) {
  const envNames = Object.keys(environments);
  const allFlagKeys = new Set();
  for (const env of envNames) {
    for (const key of Object.keys(environments[env])) allFlagKeys.add(key);
  }

  const missing = [];
  const valueDrift = [];

  for (const flagKey of [...allFlagKeys].sort()) {
    const presentIn = envNames.filter((e) => flagKey in environments[e]);
    const absentFrom = envNames.filter((e) => !(flagKey in environments[e]));
    if (absentFrom.length > 0) {
      missing.push({ flag: flagKey, presentIn, absentFrom });
    }
    if (presentIn.length > 1) {
      const values = presentIn.map((e) => ({ env: e, value: environments[e][flagKey] }));
      if (hasDrift(values.map((v) => v.value))) {
        valueDrift.push({ flag: flagKey, values });
      }
    }
  }

  return { envNames, missing, valueDrift };
}

function hasDrift(flagDefs) {
  const normalized = flagDefs.map((f) => JSON.stringify(f));
  return new Set(normalized).size > 1;
}
