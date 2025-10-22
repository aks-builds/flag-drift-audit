const DEFAULT_STALE_DAYS = 90;

export function detectStaleFlags(environments, opts = {}) {
  const staleDays = opts.staleDays ?? DEFAULT_STALE_DAYS;
  const now = opts.now ? new Date(opts.now) : new Date();
  const stale = [];

  for (const envName of Object.keys(environments).sort()) {
    const flags = environments[envName];
    for (const flagKey of Object.keys(flags).sort()) {
      const def = flags[flagKey];
      if (!def || typeof def !== "object") continue;
      const reasons = [];
      if (def.unused === true) reasons.push("marked unused");
      if (def.lastModified) {
        const ageDays = (now - new Date(def.lastModified)) / (1000 * 60 * 60 * 24);
        if (Number.isFinite(ageDays) && ageDays >= staleDays) {
          reasons.push(`unchanged for ${Math.floor(ageDays)}d`);
        }
      }
      if (reasons.length > 0) {
        stale.push({ env: envName, flag: flagKey, reasons });
      }
    }
  }
  return stale;
}
