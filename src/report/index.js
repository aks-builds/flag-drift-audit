import { formatConsole } from "./console.js";
import { formatJson } from "./json.js";
import { formatMarkdown } from "./markdown.js";

export { formatConsole, formatJson, formatMarkdown };

const FORMATTERS = {
  console: formatConsole,
  json: formatJson,
  markdown: formatMarkdown,
};

export function formatReport(report, format = "console") {
  const formatter = FORMATTERS[format] ?? FORMATTERS.console;
  return formatter(report);
}
