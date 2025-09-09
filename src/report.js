export function formatConsole(report) {
  const lines = [];
  lines.push(`Flag Drift Audit - environments: ${report.envNames.join(", ")}`);
  lines.push("");
  if (report.missing.length === 0) {
    lines.push("No missing flags.");
  } else {
    lines.push(`Missing flags (${report.missing.length}):`);
    for (const m of report.missing) {
      lines.push(`  - ${m.flag}: present in [${m.presentIn.join(", ")}], missing from [${m.absentFrom.join(", ")}]`);
    }
  }
  lines.push("");
  if (report.valueDrift.length === 0) {
    lines.push("No value drift.");
  } else {
    lines.push(`Value drift (${report.valueDrift.length}):`);
    for (const d of report.valueDrift) {
      lines.push(`  - ${d.flag}:`);
      for (const v of d.values) lines.push(`      ${v.env}: ${JSON.stringify(v.value)}`);
    }
  }
  if (report.stale && report.stale.length > 0) {
    lines.push("");
    lines.push(`Stale/orphaned flags (${report.stale.length}):`);
    for (const s of report.stale) {
      lines.push(`  - [${s.env}] ${s.flag}: ${s.reasons.join(", ")}`);
    }
  }
  return lines.join("\n");
}

export function formatJson(report) {
  return JSON.stringify(report, null, 2);
}
