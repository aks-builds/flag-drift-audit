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
  return lines.join("\n");
}
