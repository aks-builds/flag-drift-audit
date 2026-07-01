export const HELP_TEXT = `flag-drift-audit - detect feature-flag config drift across environments

Usage:
  flag-drift-audit [options] <env1.json|dir> <env2.json|dir> [...more envs]

At least two environment sources are required to compare. Each JSON file
becomes one environment (named after the file), or pass a directory to
expand every JSON file inside it into one environment each.

Options:
  -f, --format <console|json|markdown>  Report format (default: console)
  -o, --output <path>                   Write the report to a file instead of stdout
      --stale-days <N>                  Age threshold for stale flags (default: 90)
      --ignore-keys <a,b>               Comma-separated flag keys to ignore in drift comparison
      --strict                          Fail if any config has an invalid flag shape
      --fail-on-drift                   Exit with code 2 if drift is found
      --no-color                        Disable ANSI color in console output
  -h, --help                            Show this help
  -v, --version                         Show version

Examples:
  flag-drift-audit staging.json production.json
  flag-drift-audit --format markdown --output report.md staging.json production.json
  flag-drift-audit --fail-on-drift ./flag-exports/
`;
