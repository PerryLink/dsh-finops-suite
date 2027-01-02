# dsh-finops-suite

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Pack d'installation uniquement pour les opérations financières sous DeepSeek Harness (DSH). Installe et fige en une commande les versions de `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way` et `dsh-travel-recon`, avec des scripts optionnels pour ajouter `dsh-fin-statement`.

![Carte d'outil dsh-finops-suite](docs/assets/dsh-finops-suite-tool-card-2026-12-13.png)

## Présentation

`dsh-finops-suite` fige quatre plugins financiers dans `package.json#dependencies` et insère leurs quatre lignes dans votre profil DSH via `cordis.patch.yml`. En tant que bundle d'installation uniquement, il n'expose aucun outil, commande, UI ou clé de configuration, ne lit aucun document et n'effectue aucun appel réseau ou modèle.

## Démarrage rapide

1. Installer le bundle de 4 plugins dans votre profil DSH :

```bash
dsh plugin --profile <profile> add dsh-finops-suite
```

2. Vérifier hors ligne la résolution 4/4 des membres :

```bash
node samples/quickstart/run.mjs --check
```

3. Ajouter en option le 5e composant (`dsh-fin-statement`, figé dans `fin-close.json`) :

```bash
./install-fin-close.sh --profile <profile>
# Windows PowerShell
./install-fin-close.ps1 -Profile <profile>
```

![Sortie quickstart de dsh-finops-suite](docs/assets/quickstart.png)

## Capacités principales

- **Installation en une commande** : installe ensemble `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way` et `dsh-travel-recon`.
- **Verrouillage exact des versions** : signale `E_SUITE_VERSION_MISMATCH` en cas de dérive.
- **Vérification croisée manifeste/patch** : garantit la correspondance 1-pour-1 entre `cordis.patch.yml` et `dependencies` (`E_SUITE_PATCH_MISMATCH`).
- **Auto-vérification hors ligne** : `node samples/quickstart/run.mjs` vérifie 4/4 sans réseau ni écriture disque.
- **Cycle de vie indépendant** : la désinstallation de la suite retire uniquement l'entrée de suite et conserve les 4 plugins membres.

## Fonctionnement

![Diagramme de flux dsh-finops-suite](docs/assets/dsh-finops-suite-flow-v5-light.svg)

Lors de l'installation, DSH résout les quatre dépendances figées et applique `cordis.patch.yml`. L'auto-vérification contrôle le manifeste (`E_SUITE_MANIFEST_MISSING`), l'alignement patch/dépendances (`E_SUITE_PATCH_MISMATCH`) et les versions figées (`E_SUITE_VERSION_MISMATCH`).

## Commandes, outils et interface

La suite elle-même n'enregistre aucun outil, commande ou interface Web. Membres figés :

| Plugin membre | Version figée | Rôle |
| --- | --- | --- |
| `dsh-einvoice` | `0.3.2` | Ingestion, analyse et archivage hors ligne des factures `.ofd` / `.xml` |
| `dsh-bankrec` | `0.2.2` | Rapprochement bancaire et grand livre |
| `dsh-ap-three-way` | `0.2.3` | Rapprochement trois voies commande / réception / facture |
| `dsh-travel-recon` | `0.2.2` | Rapprochement frais de déplacement et justificatifs |

Voir [docs/configuration.md](docs/configuration.md) pour les détails d'assemblage.

## Configuration

Ce bundle ne définit aucune clé Schemastery `Config` ni variable d'environnement. Configurez chaque membre selon son propre README ; voir [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, permissions et restrictions connues

- **Surface d'outils nulle et contrôle hors ligne** : aucune lecture de documents clients, aucune écriture disque, aucun appel réseau ni modèle.
- **Mise à niveau groupée** : mettre à jour un seul membre déclenche `E_SUITE_VERSION_MISMATCH`.
- **5e composant hors `dependencies` npm** : installé via script dédié pour éviter le blocage pnpm 12 `blockExoticSubdeps`.

## Compatibilité

Node `^24.22.3 || >=26.13.1` | DSH `>=0.4.0-rc.1 <0.5.0-0` | Licence : Apache-2.0. ESM pur sans étape de build ; voir [docs/compatibility.md](docs/compatibility.md).

## Extensions et usages avancés

- Ajoutez `dsh-fin-statement` via `install-fin-close.sh` / `install-fin-close.ps1`, puis combinez avec `dsh-finclose-workbench` et `dsh-fin-sources`.
- Compatible npm, GitHub et archive locale (`pnpm pack`).

## FAQ

- **La désinstallation de `dsh-finops-suite` supprime-t-elle les 4 membres ?** Non, seule l'entrée de la suite est retirée.
- **Pourquoi ne pas mettre `dsh-fin-statement` dans `dependencies` ?** pnpm 12 bloque par défaut les sous-dépendances git (`ERR_PNPM_EXOTIC_SUBDEP`).
- **La suite traite-t-elle directement factures ou relevés ?** Non, utilisez les outils des plugins membres.

## Écosystème et interopérabilité

Point d'entrée d'installation en une commande pour la gamme financière PerryLink — catalogue complet dans [docs/family.md](docs/family.md).

## Développement et licence

```bash
npm test
npm run check
```

Publié sous licence [Apache-2.0](LICENSE). Bundle communautaire, non affilié à DeepSeek.
