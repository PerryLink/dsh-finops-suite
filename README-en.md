# dsh-finops-suite

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Install-only finance operations bundle for DeepSeek Harness (DSH). Installs and version-pins `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way`, and `dsh-travel-recon` in a single command, with optional scripts to add `dsh-fin-statement` from a pinned GitHub commit.

![dsh-finops-suite tool card](docs/assets/dsh-finops-suite-tool-card-2026-12-13.png)

## Overview

`dsh-finops-suite` pins four core finance plugins in `package.json#dependencies` and inserts all four rows into your DSH profile via `cordis.patch.yml`. As an install-only bundle, the suite exposes zero tools, commands, UI slots, or config keys—performing no document reads, network calls, or model invocations itself; all operational work runs inside the member plugins.

## Quick Start

1. Install the 4-plugin bundle into your DSH profile:

```bash
dsh plugin --profile <profile> add dsh-finops-suite
```

2. Verify profile registration and run the offline 4/4 member resolution check:

```bash
# macOS / Linux
dsh --profile <profile> --dump-config | grep dsh-finops-suite
# Windows PowerShell
dsh --profile <profile> --dump-config | Select-String dsh-finops-suite

node samples/quickstart/run.mjs --check
```

> **Bundle lifecycle note**: This package is an install-only bundle and **registers zero tools of its own** (all tools come from the 4 member plugins). Running `dsh plugin remove dsh-finops-suite` removes only the bundle row — **the 4 installed member plugins stay installed** until removed individually.

3. Optionally install the 5th component (`dsh-fin-statement`, pinned in `fin-close.json`):

```bash
./install-fin-close.sh --profile <profile>
# Windows PowerShell
./install-fin-close.ps1 -Profile <profile>
```

![dsh-finops-suite quickstart output](docs/assets/quickstart.png)

## Core Capabilities

- **One-Command Bundle Install**: Installs `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way`, and `dsh-travel-recon` together.
- **Exact Version Pinning**: Locks all four members in `package.json#dependencies` and fails loudly with `E_SUITE_VERSION_MISMATCH` on version drift.
- **Manifest & Patch Cross-Check**: Verifies 1-to-1 alignment between `cordis.patch.yml` rows and `dependencies` (`E_SUITE_PATCH_MISMATCH` on mismatch or duplicates).
- **Offline Quickstart Self-Check**: `node samples/quickstart/run.mjs` reads only the synthetic `profile.json`, `package.json`, and `cordis.patch.yml` to verify 4/4 resolution with `--json` and `--check` golden comparison.
- **Independent Member Lifecycle**: Uninstalling the suite removes only the bundle entry while leaving installed member plugins intact.

## How It Works

![dsh-finops-suite workflow diagram](docs/assets/dsh-finops-suite-flow-v5-light.svg)

During installation, DSH resolves the four pinned dependencies and applies `cordis.patch.yml`. The offline self-check validates manifest readability (`E_SUITE_MANIFEST_MISSING`), patch-to-dependency parity (`E_SUITE_PATCH_MISMATCH`), and exact version pins (`E_SUITE_VERSION_MISMATCH`), confirming 4/4 resolved members with zero network, zero disk writes, and zero suite-level tools.

## Commands, Tools & UI

The suite itself registers **no** tools, commands, or Web UI (the card screenshot above shows live tool output from member `dsh-travel-recon`). Pinned bundle members:

| Member Plugin | Pinned Version | Role |
| --- | --- | --- |
| `dsh-einvoice` | `0.3.2` | Offline `.ofd` / `.xml` e-invoice ingest, parsing, and archiving |
| `dsh-bankrec` | `0.2.2` | Bank statement vs. general ledger reconciliation |
| `dsh-ap-three-way` | `0.2.3` | Purchase order, goods receipt, and invoice three-way matching |
| `dsh-travel-recon` | `0.2.2` | Travel request, itinerary, and reimbursement reconciliation |

See [docs/configuration.md](docs/configuration.md) for the full `cordis.patch.yml`, optional 5th-component scripts, and error codes.

## Configuration

This bundle defines no Schemastery `Config` keys or runtime environment variables. Configure individual member plugins according to their own READMEs; see [docs/configuration.md](docs/configuration.md) for bundle assembly details.

## Security Boundaries, Permissions & Known Limitations

- **Zero Tool Surface & Offline Self-Check**: Reads no customer documents, writes zero files, and makes zero network or model calls.
- **Upgrade as a Locked Set**: Upgrading a single member independently triggers `E_SUITE_VERSION_MISMATCH`; wait for a new pinned suite release to upgrade members together.
- **Optional 5th Component**: `dsh-fin-statement` is installed via separate scripts from a pinned GitHub commit rather than npm `dependencies` (preventing pnpm 12 `ERR_PNPM_EXOTIC_SUBDEP`); `DIAGNOSTIC.md` is a pilot template only with no customer data.

## Compatibility

<!-- automd:compat -->
Node >=24.9.0 <25 | DSH >=0.4.0-rc.1 <0.5.0-0 | License: Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **5,534** (2026-10-31 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-finops-suite); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

Pure ESM with no build step; depends on the four exact-pinned member packages listed above.

## Extensions & Advanced Usage

- **5-Plugin Month-End Close Stack**: Run `install-fin-close.sh` / `install-fin-close.ps1` to add `dsh-fin-statement`, then pair with `dsh-finclose-workbench` and `dsh-fin-sources`.
- **Multiple Install Channels**: Supports npm, GitHub (`github:PerryLink/dsh-finops-suite`), local tarball (`pnpm pack`), and `dsh1024`.

## FAQ

**Does uninstalling `dsh-finops-suite` remove the four member plugins?**
No. Removing the suite only removes the suite entry; uninstall individual member packages separately if you no longer need them.

**Why isn't `dsh-fin-statement` included in `dependencies`?**
pnpm 12 enables `blockExoticSubdeps` by default, which blocks git sub-dependencies inside npm packages (`ERR_PNPM_EXOTIC_SUBDEP`). Providing standalone install scripts keeps the npm bundle cleanly installable.

**Can the suite process my invoices or bank statements directly?**
No. The suite only installs and pins the member packages; use the tools provided by each member plugin for actual reconciliation.

## Ecosystem & Interoperability

`dsh-finops-suite` is the one-command distribution bundle for PerryLink's DSH finance operations suite, working alongside `dsh-fin-statement`, `dsh-finclose-workbench`, `dsh-fin-sources`, and `dsh-deliverables`. See [docs/family.md](docs/family.md) for the full catalog.

## Development & License

```bash
npm test
npm run check
```

Released under the [Apache-2.0](LICENSE) license. Community bundle, not affiliated with DeepSeek.

<!-- automd:footer -->
