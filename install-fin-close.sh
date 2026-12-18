#!/usr/bin/env bash
# Install the optional fin-close fifth member on top of the 4 npm suite members.
#
# 5-piece = dsh-finops-suite (dsh-einvoice, dsh-bankrec, dsh-ap-three-way,
# dsh-travel-recon from npm) + dsh-fin-statement from a pinned GitHub commit.
# dsh-fin-statement is NOT an npm dependency of dsh-finops-suite and is NOT
# installed by the suite itself.
#
# Usage: ./install-fin-close.sh --profile <profile> [--dry-run] [--help]
# DSH_BIN overrides the dsh executable (default: dsh).
set -euo pipefail

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
PIN_FILE="$ROOT/fin-close.json"
PACKAGE_FILE="$ROOT/package.json"
DSH_BIN=${DSH_BIN:-dsh}

usage() {
  cat <<'EOF'
Usage: ./install-fin-close.sh --profile <profile> [--dry-run] [--help]

Installs the 5-piece finance set:
  1. dsh-finops-suite@<package version>  (4 npm members)
  2. github:PerryLink/dsh-fin-statement#<commit>  (pinned GitHub commit)

Options:
  --profile <profile>   DSH profile to install into (required)
  --dry-run             print the two commands without running them
  --help, -h            show this help

Environment:
  DSH_BIN               dsh executable (default: dsh)
EOF
}

profile=""
dry_run=false
while [ "$#" -gt 0 ]; do
  case "$1" in
    --profile)
      if [ "$#" -lt 2 ] || [ -z "$2" ]; then
        echo "error: --profile requires a value" >&2
        usage >&2
        exit 2
      fi
      profile=$2
      shift 2
      ;;
    --profile=*)
      profile=${1#--profile=}
      shift
      ;;
    --dry-run)
      dry_run=true
      shift
      ;;
    --help|-h)
      usage
      exit 0
      ;;
    *)
      echo "error: unknown argument: $1" >&2
      usage >&2
      exit 2
      ;;
  esac
done

if [ -z "$profile" ]; then
  echo "error: --profile is required" >&2
  usage >&2
  exit 2
fi

if ! command -v node >/dev/null 2>&1; then
  echo "error: node is required to read $PIN_FILE" >&2
  exit 1
fi
if [ ! -f "$PIN_FILE" ] || [ ! -f "$PACKAGE_FILE" ]; then
  echo "error: fin-close.json or package.json missing beside this script" >&2
  exit 1
fi

PIN_VALUES=$(node -e '
const fs = require("node:fs");
const pkg = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
const pin = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
if (pin.schema !== "dsh-finops-suite/fin-close/v1") {
  console.error("error: unsupported fin-close schema: " + String(pin.schema));
  process.exit(1);
}
const addon = pin.addon || {};
if (pkg.name !== "dsh-finops-suite" || typeof pkg.version !== "string") {
  console.error("error: unexpected suite package.json");
  process.exit(1);
}
if (addon.id !== "dsh-fin-statement" || typeof addon.version !== "string") {
  console.error("error: unexpected fin-close addon pin");
  process.exit(1);
}
if (typeof addon.spec !== "string" || !/^github:PerryLink\/dsh-fin-statement#[0-9a-f]{40}$/.test(addon.spec)) {
  console.error("error: fin-close spec must pin a 40-character GitHub commit");
  process.exit(1);
}
process.stdout.write([pkg.name, pkg.version, addon.id, addon.version, addon.spec].join("\n"));
' "$PACKAGE_FILE" "$PIN_FILE")

SUITE_PACKAGE=$(printf '%s\n' "$PIN_VALUES" | sed -n '1p')
SUITE_VERSION=$(printf '%s\n' "$PIN_VALUES" | sed -n '2p')
ADDON_ID=$(printf '%s\n' "$PIN_VALUES" | sed -n '3p')
ADDON_VERSION=$(printf '%s\n' "$PIN_VALUES" | sed -n '4p')
ADDON_SPEC=$(printf '%s\n' "$PIN_VALUES" | sed -n '5p')
SUITE_SPEC="${SUITE_PACKAGE}@${SUITE_VERSION}"

if [ "$dry_run" = false ] && ! command -v "$DSH_BIN" >/dev/null 2>&1; then
  echo "error: dsh executable not found: $DSH_BIN" >&2
  echo "Set DSH_BIN to the dsh executable or install the DSH CLI first." >&2
  exit 1
fi

echo "Fin-close composition: ${SUITE_PACKAGE}@${SUITE_VERSION} (4 npm members) + ${ADDON_ID}@${ADDON_VERSION} (GitHub commit, not npm)"
echo "  suite: ${SUITE_SPEC}"
echo "  addon: ${ADDON_SPEC}"

run() {
  printf '+ %s\n' "$*"
  if [ "$dry_run" = false ]; then
    "$@"
  fi
}

run "$DSH_BIN" plugin --profile "$profile" add "$SUITE_SPEC"
run "$DSH_BIN" plugin --profile "$profile" add "$ADDON_SPEC"

if [ "$dry_run" = true ]; then
  echo "dry run: no commands were executed"
else
  echo "fin-close installed into profile '$profile'"
  echo "verify: dsh --profile '$profile' --dump-config | grep -E 'dsh-finops-suite|dsh-fin-statement'"
fi
