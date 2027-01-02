# Changelog

## [Unreleased]

## [0.2.12] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.2.11] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.2.10] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.2.9] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.8] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.7] - 2026-12-20

### Fixed

- **The token fallback now leaves the release run green.** Marked the OIDC publish step `continue-on-error: true`; when OIDC fails, the guarded NPM_TOKEN fallback runs and determines the job result. Primary OIDC publishing was already used by the preceding release; no runtime code or dependency changes.

## [0.2.6] - 2026-12-20

### Fixed

- **NPM_TOKEN fallback now runs after a failed OIDC step.** Added `failure()` to the fallback condition (`if: failure() && steps.publish-oidc.outcome == 'failure'`). Primary OIDC publishing was already used by the preceding release; no runtime code or dependency changes.

## [0.2.5] - 2026-12-20

### Fixed

- **Release workflow fallback for a package without a configured npm Trusted Publisher.** OIDC publishing remains the primary path; a guarded `NPM_TOKEN` step runs only if the OIDC exchange fails (ENEEDAUTH), so tag releases can still publish with provenance. No runtime code or dependency changes.

## [0.2.4] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.2.3] - 2026-12-19

- **Trusted Publishing verification release**: 本版仅版本号/文档更新，无代码或依赖变更；用于验证 npm Trusted Publisher（OIDC）配置生效并生成 provenance。

## [0.2.2] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.1] - 2026-12-18

### Added

- **Paid diagnostic pilot template** ([`DIAGNOSTIC.md`](DIAGNOSTIC.md)) for month-end close / audit workpapers: target customers (50–500-person manufacturing/trading finance shared-service teams, bookkeeping agencies, internal audit), scope (three-statement tie-out workpaper, optional `dsh-fin-statement` evidence manifest, and bank/three-way/invoice reconciliation summaries), the 90-day path (3 interviews → 2 desensitized XLSX check-ups → 1 paid diagnostic), data redaction/local processing/NDA points, deliverables, acceptance and stop-loss rules. It explicitly does **not** provide bookkeeping, filing, audit opinions/assurance or tax conclusions. The document is a **template only**: no clients, no interviews, no payment and no client data.
- Links to the diagnostic template from the five READMEs, `SUITE.md` and `CHANGELOG.md`; `DIAGNOSTIC.md` is included in `package.json#files`.

### Changed

- Package version `0.2.0` → `0.2.1`; the quickstart golden, README version references, install-command examples and the generated README hero/flow assets were synchronized. The four npm member pins, the fin-close GitHub pin and the install scripts are unchanged; the suite remains install-only with no new tools/checkers.

## [0.2.0] - 2026-12-18

### Added

- Optional **fin-close fifth member** path for `dsh-fin-statement`: a fixed GitHub commit pin in `fin-close.json`, `install-fin-close.sh` / `install-fin-close.ps1`, and `FIN-CLOSE.md`. This is **5-piece = 4 npm + 1 GitHub**, not a 5-member npm suite. The npm suite's four exact member pins and patch are unchanged.
- Suite tests and gate now assert exact npm pins, that the GitHub addon is not in `dependencies`, the fin-close pin shape, the shipped files, the documented composition, and both install scripts' dry-run output. `ACCEPTANCE.csv` gains a fin-close evidence row.

### Notes

- Why the addon is not a dependency: `dsh-fin-statement` is still 404 on npm, and a GitHub spec inside a subdependency fails on the default DSH profile with pnpm 12's `blockExoticSubdeps` (`ERR_PNPM_EXOTIC_SUBDEP`). The GitHub spec works when installed as a top-level profile dependency, which is what the fin-close scripts do. See `FIN-CLOSE.md` and `TROUBLESHOOTING.md`.
- The fifth member's three-statement workpaper and deterministic SHA-256 evidence manifest live in `dsh-fin-statement` 0.2.1; this suite adds no checker, tool or accounting boundary.
- Docs (five README languages, `SUITE.md`, locale metadata) now state the 4 npm + 1 GitHub composition; no npm member versions changed.

## [0.1.9] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies and docs aligned to the 0.3 line.

## [0.1.8] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies and docs aligned to the 0.3 line.

## [0.1.7] - 2026-12-13

### Changed

- Docs: the five-language README hero is now a **real tool-result-card screenshot** instead of an illustrative banner — `docs/assets/dsh-finops-suite-tool-card-2026-12-13.png`, captured with Playwright from the live DeepSeek Harness `dsh-v0.3.0-rc.1` Web UI. The suite is install-only and has no tool surface, so the card shows a genuine result from one of its pinned members: `travel_match` from `dsh-travel-recon`, after a real three-way travel match on the shipped member sample (`match=2 exceptions=2`). `capture.json`/`screenshots.json` record the capture as `real: true` with fixture, command, selectors and assertions; the generated hero banners and demo GIF stay in `docs/assets/` for external deep links. The quickstart golden file was regenerated for `0.1.7` (it embeds the suite version). No code/API change.


## [0.1.6] - 2026-12-13

### Fixed

- Docs: regenerate the quickstart golden file (`samples/quickstart/expected/result.json`) and sync the five-language inline output and version claims to `0.1.6`; after the `0.1.6` bump the golden still embedded `0.1.4`, so `node samples/quickstart/run.mjs --check` and two `test/suite.test.mjs` cases failed.

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.1.5] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.1.4] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.3] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).
- Install contract: restore the exact member pins (`dsh-einvoice` 0.3.2, `dsh-bankrec` 0.2.2, `dsh-ap-three-way` 0.2.3, `dsh-travel-recon` 0.2.2) in `package.json`, refresh the quickstart synthetic profile and regenerate the golden result (the documented golden lag is fixed), and sync the pinned-member tables in the five READMEs and `SUITE.md`.

## [0.1.2] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.1] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.1.0] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.0-alpha.7] — 2026-11-01

### Changed

- Member pins updated to the 2026-11-01 releases:
- `dsh-einvoice` -> `0.2.0-alpha.8`
- `dsh-bankrec` -> `0.1.0-alpha.11`
- `dsh-ap-three-way` -> `0.1.0-alpha.8`
- `dsh-travel-recon` -> `0.1.0-alpha.10`

## [0.1.0-alpha.6] — 2026-11-01

### Changed

- Documentation: five-language fixture/acceptance links now resolve on npm; added specific related-checker/tool links.
- Marketplace metadata: taxonomy category, archetype, domains and status; docs page now shows the same.
- Added `SUITE.md` with member pins, install/uninstall/upgrade semantics.

All notable changes to `dsh-finops-suite` are documented here. The format follows Keep a Changelog; this project uses alpha versions.

## [0.1.0-alpha.4] — 2026-11-01

### Added

- Five-language READMEs: English, 简体中文, Español, Português, हिन्दी.
- Local workflow SVG at `docs/assets/dsh-finops-suite-flow.svg`.
- Family cross-links (domain index, checker family, `perrylink-dsh-kit`), compatibility, permissions, and related-work sections.
- Standard repository files: `SECURITY.md`, `PRIVACY.md`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, and `icon.svg`.

### Changed

- README aligned with the PerryLink DSH checker/plugin family style; package remains public/synthetic, alpha, not GA.

## [Earlier]

Earlier alpha builds are available from npm and GitHub Releases; this file starts at the family-standard documentation wave.
