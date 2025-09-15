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

function escapePipe(value) {
  return String(value).replace(/\|/g, "\\|");
}

export function formatMarkdown(report) {
  const lines = [];
  lines.push("# Flag Drift Audit");
  lines.push("");
  lines.push(`Environments: ${report.envNames.join(", ")}`);
  lines.push("");
  lines.push("## Missing Flags");
  lines.push("");
  if (report.missing.length === 0) {
    lines.push("_None._");
  } else {
    lines.push("| Flag | Present In | Absent From |");
    lines.push("| --- | --- | --- |");
    for (const m of report.missing) {
      lines.push(`| ${escapePipe(m.flag)} | ${m.presentIn.join(", ")} | ${m.absentFrom.join(", ")} |`);
    }
  }
  lines.push("");
  lines.push("## Value Drift");
  lines.push("");
  if (report.valueDrift.length === 0) {
    lines.push("_None._");
  } else {
    lines.push("| Flag | Environment | Value |");
    lines.push("| --- | --- | --- |");
    for (const d of report.valueDrift) {
      for (const v of d.values) {
        lines.push(`| ${escapePipe(d.flag)} | ${v.env} | ${escapePipe(JSON.stringify(v.value))} |`);
      }
    }
  }
  if (report.stale) {
    lines.push("");
    lines.push("## Stale / Orphaned Flags");
    lines.push("");
    if (report.stale.length === 0) {
      lines.push("_None._");
    } else {
      lines.push("| Environment | Flag | Reason |");
      lines.push("| --- | --- | --- |");
      for (const s of report.stale) {
        lines.push(`| ${s.env} | ${escapePipe(s.flag)} | ${s.reasons.join(", ")} |`);
      }
    }
  }
  return lines.join("\n");
}
