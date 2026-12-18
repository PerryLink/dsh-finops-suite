# dsh-finops-suite — suite contract

**Kind:** install-only bundle. **No tools of its own.** Members keep their own tools, stores, versions and acceptance rows.

## Members

| Member | Pinned version |
|---|---:|
| `dsh-einvoice` | `0.3.2` |
| `dsh-bankrec` | `0.2.2` |
| `dsh-ap-three-way` | `0.2.3` |
| `dsh-travel-recon` | `0.2.2` |

The npm suite has exactly these four members. See **Fin-close fifth member** below for the optional separate `dsh-fin-statement` install.

## Install

```sh
dsh plugin --profile <profile> add dsh-finops-suite
```

## Uninstall

```sh
dsh plugin --profile <profile> remove dsh-finops-suite
```

Removing the suite removes only the suite row. Member packages remain installed; remove them individually if you no longer need them.

## Upgrade

The suite pins exact member versions. A member bump requires a new suite release; do not assume a suite upgrade moves members independently.

## Fin-close fifth member (optional: 5-piece = 4 npm + 1 GitHub)

**This is not a 5-member npm suite.** The npm package's `dependencies` and `cordis.patch.yml` stay at the four members above. The fifth member, `dsh-fin-statement` (three-statement tie-out and workpaper, pinned at `0.2.1`), is **not** a dependency; it is installed as a separate top-level profile dependency from a fixed GitHub commit recorded only in `fin-close.json`:

```sh
./install-fin-close.sh --profile <profile>
./install-fin-close.ps1 -Profile <profile>   # Windows PowerShell
```

The scripts install `dsh-finops-suite@0.2.1` first, then `github:PerryLink/dsh-fin-statement#5c66312beef9dedf93814a0402f6e2c1a450effa`. Manual equivalent:

```sh
dsh plugin --profile <profile> add dsh-finops-suite@0.2.1
dsh plugin --profile <profile> add github:PerryLink/dsh-fin-statement#5c66312beef9dedf93814a0402f6e2c1a450effa
```

Why it is not in `dependencies`: `dsh-fin-statement` is still 404 on npm, and pnpm 12 defaults to `blockExoticSubdeps`, which rejects a git dependency in an npm package's subdependencies (`ERR_PNPM_EXOTIC_SUBDEP`); making it a dependency would produce an uninstallable suite. The addon must be removed separately; removing the suite does not remove it. See [FIN-CLOSE.md](FIN-CLOSE.md).

Make sure the pinned commit is visible on GitHub before installing the fifth member. The four-member npm suite remains installable on its own.

## Conflicts

No shared service, port or storage domain. Members are separate Cordis rows and can be installed individually.

## Verification

The install smoke workflow installs the suite, asserts every member row is present, and removes the suite again. Member acceptance rows stay with the member repositories.

The offline gate additionally asserts that the four npm pins stay exact, that `dsh-fin-statement` is not in `dependencies`, that `fin-close.json` pins a 40-character GitHub commit, that the fin-close files ship in the package, and that both install scripts produce the expected commands in dry-run mode.

## Diagnostic pilot (template)

[`DIAGNOSTIC.md`](DIAGNOSTIC.md) is a 90-day paid-diagnostic pilot template for month-end close / audit workpapers (3 interviews → 2 desensitized XLSX check-ups → 1 paid diagnostic). It is a **template only**: no clients, no interviews, no payment and no client data. It does not change this install-only suite. The three-statement workpaper part uses the optional `dsh-fin-statement` fifth member; the diagnostic does not provide bookkeeping, filing, audit opinions/assurance or tax conclusions.
