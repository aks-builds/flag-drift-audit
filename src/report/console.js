const useColor = () => !process.env.NO_COLOR && process.env.FORCE_COLOR !== "0";

function color(code, text) {
  return useColor() ? `\x1b[${code}m${text}\x1b[0m` : text;
}

export function formatConsole(report) {
  const lines = [];
  lines.push(color("1", `Flag Drift Audit - environments: ${report.envNames.join(", ")}`));
  lines.push("");
  if (report.missing.length === 0) {
    lines.push(color("32", "No missing flags."));
  } else {
    lines.push(color("33", `Missing flags (${report.missing.length}):`));
    for (const m of report.missing) {
      lines.push(`  - ${m.flag}: present in [${m.presentIn.join(", ")}], missing from [${color("31", m.absentFrom.join(", "))}]`);
    }
  }
  lines.push("");
  if (report.valueDrift.length === 0) {
    lines.push(color("32", "No value drift."));
  } else {
    lines.push(color("33", `Value drift (${report.valueDrift.length}):`));
    for (const d of report.valueDrift) {
      lines.push(`  - ${d.flag}:`);
      for (const v of d.values) lines.push(`      ${v.env}: ${JSON.stringify(v.value)}`);
    }
  }
  if (report.stale && report.stale.length > 0) {
    lines.push("");
    lines.push(color("33", `Stale/orphaned flags (${report.stale.length}):`));
    for (const s of report.stale) {
      lines.push(`  - [${s.env}] ${s.flag}: ${s.reasons.join(", ")}`);
    }
  }
  lines.push("");
  lines.push(`Summary: ${report.missing.length} missing, ${report.valueDrift.length} drifted, ${report.stale?.length ?? 0} stale`);
  return lines.join("\n");
}
