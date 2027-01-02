# Finance Ops Suite (`dsh-finops-suite`)

**One-command install and exact version pinning for four finance operations plugins (e-invoice, bank reconciliation, AP three-way match, travel reconciliation), plus optional scripts for `dsh-fin-statement`.**

## What Problem It Solves

- **Fragmented setup & version drift**: Pins `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way`, and `dsh-travel-recon` in `package.json#dependencies` and inserts all four rows via `cordis.patch.yml`, failing loudly with `E_SUITE_VERSION_MISMATCH` on drift.
- **Offline assembly verification**: Includes a zero-network quickstart self-check (`node samples/quickstart/run.mjs --check`) validating 1-to-1 parity between `cordis.patch.yml` and `dependencies`.
- **Independent member lifecycle**: Uninstalling the suite removes only the bundle row while keeping installed member plugins intact.

## Pinned Members & Optional Extension

- `dsh-einvoice` (`0.3.2`): Offline `.ofd` / `.xml` e-invoice ingest, parsing, deduplication, and archiving.
- `dsh-bankrec` (`0.2.2`): 1:1 bank statement vs. general ledger reconciliation.
- `dsh-ap-three-way` (`0.2.3`): Purchase order, goods receipt, and invoice three-way matching.
- `dsh-travel-recon` (`0.2.2`): Travel order, invoice, and corporate card reconciliation.
- Optional 5th component: `install-fin-close.sh` / `install-fin-close.ps1` adds `dsh-fin-statement` from a pinned GitHub commit in `fin-close.json`.

## Quick Install

```sh
dsh plugin --profile <profile> add dsh-finops-suite
```

Verify offline 4/4 member resolution:

```sh
node samples/quickstart/run.mjs --check
```

## Security Boundaries & Limitations

- **Install-only bundle (zero tool surface)**: Registers no tools, commands, UI slots, or config keys; reads no customer documents, writes zero files, and makes zero network or model calls.
- **Upgrade as a locked set**: Upgrading an individual member triggers `E_SUITE_VERSION_MISMATCH`; wait for a new pinned suite release.
- **Optional 5th component outside npm `dependencies`**: Installed via standalone scripts to avoid pnpm 12 `blockExoticSubdeps` (`ERR_PNPM_EXOTIC_SUBDEP`).
