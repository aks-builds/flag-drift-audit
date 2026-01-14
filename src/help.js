export const HELP_TEXT = `flag-drift-audit - detect feature-flag config drift across environments

Usage:
  flag-drift-audit [options] <env1.json> <env2.json> [...more envs]

Options:
  -f, --format <console|json|markdown>  Report format (default: console)
      --stale-days <N>                  Age threshold for stale flags (default: 90)
      --ignore-keys <a,b>               Comma-separated flag keys to ignore in drift comparison
      --fail-on-drift                   Exit with code 2 if drift is found
      --no-color                        Disable ANSI color in console output
  -h, --help                            Show this help
  -v, --version                         Show version
`;
