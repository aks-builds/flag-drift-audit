import { formatConsole } from "./console.js";
import { formatJson } from "./json.js";
import { formatMarkdown } from "./markdown.js";

export { formatConsole, formatJson, formatMarkdown };

export function formatReport(report, format) {
  switch (format) {
    case "json":
      return formatJson(report);
    case "markdown":
      return formatMarkdown(report);
    default:
      return formatConsole(report);
  }
}
