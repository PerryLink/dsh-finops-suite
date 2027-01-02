# dsh-finops-suite

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Reines Installations-Bundle für Finanzoperationen in DeepSeek Harness (DSH). Installiert und pinnt `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way` und `dsh-travel-recon` in einem Befehl, ergänzt um optionale Skripte für `dsh-fin-statement`.

![dsh-finops-suite Tool-Karte](docs/assets/dsh-finops-suite-tool-card-2026-12-13.png)

## Überblick

`dsh-finops-suite` pinnt vier zentrale Finanz-Plugins in `package.json#dependencies` und fügt alle vier Einträge per `cordis.patch.yml` in Ihr DSH-Profil ein. Als reines Installations-Bundle registriert es keine eigenen Tools, Befehle, UI-Slots oder Konfigurationsschlüssel und führt weder Dateizugriffe noch Netzwerk- oder Modellaufrufe aus.

## Schnellstart

1. 4-Plugin-Bundle in Ihr DSH-Profil installieren:

```bash
dsh plugin --profile <profile> add dsh-finops-suite
```

2. Offline-Selbstprüfung (4/4 Mitglieder aufgelöst) ausführen:

```bash
node samples/quickstart/run.mjs --check
```

3. Optional die 5. Komponente (`dsh-fin-statement` aus `fin-close.json`) hinzufügen:

```bash
./install-fin-close.sh --profile <profile>
# Windows PowerShell
./install-fin-close.ps1 -Profile <profile>
```

![dsh-finops-suite Quickstart-Ausgabe](docs/assets/quickstart.png)

## Kernfunktionen

- **Ein-Befehl-Installation**: installiert `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way` und `dsh-travel-recon` gemeinsam.
- **Exaktes Version-Pinning**: meldet bei Abweichungen `E_SUITE_VERSION_MISMATCH`.
- **Manifest-/Patch-Abgleich**: prüft 1:1-Übereinstimmung zwischen `cordis.patch.yml` und `dependencies` (`E_SUITE_PATCH_MISMATCH`).
- **Offline-Quickstart-Prüfung**: `node samples/quickstart/run.mjs` prüft 4/4 ohne Netzwerk und ohne Schreibvorgänge.
- **Unabhängiger Lebenszyklus**: Deinstallation der Suite entfernt nur den Suite-Eintrag; die 4 Mitglieder bleiben erhalten.

## Funktionsweise

![dsh-finops-suite Workflow-Diagramm](docs/assets/dsh-finops-suite-flow-v5-light.svg)

Bei der Installation löst DSH die vier gepinnten Abhängigkeiten auf und wendet `cordis.patch.yml` an. Der Selbsttest prüft Manifest (`E_SUITE_MANIFEST_MISSING`), Patch-Abgleich (`E_SUITE_PATCH_MISMATCH`) und exakte Versionen (`E_SUITE_VERSION_MISMATCH`).

## Befehle, Tools & Oberfläche

Die Suite selbst registriert keine Tools, Befehle oder Web-UI. Gepinnte Mitglieder:

| Mitglieds-Plugin | Gepinnte Version | Aufgabe |
| --- | --- | --- |
| `dsh-einvoice` | `0.3.2` | Offline-Import, Parsing und Archivierung von `.ofd`- / `.xml`-E-Rechnungen |
| `dsh-bankrec` | `0.2.2` | Bankkontoauszug- vs. Hauptbuch-Abgleich |
| `dsh-ap-three-way` | `0.2.3` | Drei-Wege-Abgleich Bestellung / Wareneingang / Rechnung |
| `dsh-travel-recon` | `0.2.2` | Reisekosten-, Beleg- und Kartenabgleich |

Details zur Zusammenstellung siehe [docs/configuration.md](docs/configuration.md).

## Konfiguration

Dieses Bundle definiert keine Schemastery-`Config`-Schlüssel oder Umgebungsvariablen. Konfigurieren Sie jedes Mitglied gemäß dessen README; Details in [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Keine eigene Tool-Fläche & Offline-Prüfung**: keine Dokumentenlesung, keine Dateischreibvorgänge, keine Netzwerk- oder Modellaufrufe.
- **Aktualisierung als gesperrtes Set**: Einzel-Upgrades eines Mitglieds lösen `E_SUITE_VERSION_MISMATCH` aus.
- **Optionale 5. Komponente**: `dsh-fin-statement` wird per separatem Skript installiert, um pnpm-12-`blockExoticSubdeps` zu vermeiden.

## Kompatibilität

Node `^24.22.3 || >=26.13.1` | DSH `>=0.4.0-rc.1 <0.5.0-0` | Lizenz: Apache-2.0. Reines ESM ohne Build-Schritt; siehe [docs/compatibility.md](docs/compatibility.md).

## Erweiterungen & Fortgeschrittenes

- Mit `install-fin-close.sh` / `install-fin-close.ps1` um `dsh-fin-statement` erweitern und mit `dsh-finclose-workbench` sowie `dsh-fin-sources` kombinieren.
- Unterstützt npm, GitHub und lokale Tarballs (`pnpm pack`).

## FAQ

- **Entfernt die Deinstallation von `dsh-finops-suite` auch die vier Mitglieder?** Nein, nur der Suite-Eintrag wird entfernt.
- **Warum steht `dsh-fin-statement` nicht in `dependencies`?** pnpm 12 blockiert standardmäßig Git-Unterabhängigkeiten in npm-Paketen (`ERR_PNPM_EXOTIC_SUBDEP`).
- **Kann die Suite selbst Rechnungen oder Kontoauszüge verarbeiten?** Nein, dafür dienen die Tools der einzelnen Mitglieds-Plugins.

## Ökosystem & Interoperabilität

Zentrales Installations-Bundle für PerryLinks DSH-Finanzplugins — vollständiger Katalog unter [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```bash
npm test
npm run check
```

Veröffentlicht unter [Apache-2.0](LICENSE). Community-Bundle, nicht mit DeepSeek verbunden.
