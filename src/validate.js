export function validateFlagDefinition(flagKey, def) {
  const errors = [];
  if (def && typeof def === "object" && "rollout" in def) {
    const { rollout } = def;
    if (typeof rollout === "number" && (rollout < 0 || rollout > 100)) {
      errors.push(`Flag "${flagKey}" has an out-of-range rollout: ${rollout} (expected 0-100)`);
    }
  }
  return errors;
}

export function validateEnvironment(envName, flags) {
  const errors = [];
  for (const [flagKey, def] of Object.entries(flags)) {
    errors.push(...validateFlagDefinition(flagKey, def).map((e) => `[${envName}] ${e}`));
  }
  return errors;
}
