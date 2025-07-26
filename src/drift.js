export function compareEnvironments(environments) {
  const envNames = Object.keys(environments);
  const allFlagKeys = new Set();
  for (const env of envNames) {
    for (const key of Object.keys(environments[env])) allFlagKeys.add(key);
  }

  const missing = [];
  for (const flagKey of [...allFlagKeys].sort()) {
    const presentIn = envNames.filter((e) => flagKey in environments[e]);
    const absentFrom = envNames.filter((e) => !(flagKey in environments[e]));
    if (absentFrom.length > 0) {
      missing.push({ flag: flagKey, presentIn, absentFrom });
    }
  }

  return { envNames, missing };
}
