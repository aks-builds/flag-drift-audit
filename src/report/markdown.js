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
      lines.push(`| ${escapePipe(m.flag)} | ${escapePipe(m.presentIn.join(", "))} | ${escapePipe(m.absentFrom.join(", "))} |`);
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
        lines.push(`| ${escapePipe(d.flag)} | ${escapePipe(v.env)} | ${escapePipe(JSON.stringify(v.value))} |`);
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
        lines.push(`| ${escapePipe(s.env)} | ${escapePipe(s.flag)} | ${s.reasons.join(", ")} |`);
      }
    }
  }
  return lines.join("\n");
}
