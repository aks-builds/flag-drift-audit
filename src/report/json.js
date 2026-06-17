export function formatJson(report) {
  const output = JSON.stringify(report, null, 2);
  return output;
}
