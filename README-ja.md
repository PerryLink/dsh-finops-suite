# dsh-finops-suite

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DeepSeek Harness（DSH）向けのインストール専用財務オペレーション4点セットバンドルです。1コマンドで `dsh-einvoice`・`dsh-bankrec`・`dsh-ap-three-way`・`dsh-travel-recon` を厳密な固定バージョンで一括導入でき、任意で5点目 `dsh-fin-statement` を追加するスクリプトも同梱します。

![dsh-finops-suite ツールカード](docs/assets/dsh-finops-suite-tool-card-2026-12-13.png)

## 概要

`dsh-finops-suite` は `package.json#dependencies` で4つの財務メンバープラグインのバージョンを固定し、`cordis.patch.yml` で一括登録します。バンドル自体はツール・コマンド・UIスロット・設定キーを持たず、業務帳票の読み取り・通信・モデル呼び出しを一切行いません。

## クイックスタート

1. DSH プロファイルへ4点セットを一括インストール：

```bash
dsh plugin --profile <profile> add dsh-finops-suite
```

2. オフラインでの 4/4 メンバー解決セルフチェックを実行：

```bash
node samples/quickstart/run.mjs --check
```

3. 任意で5点目 `dsh-fin-statement`（`fin-close.json` の固定コミット）を追加：

```bash
./install-fin-close.sh --profile <profile>
# Windows PowerShell
./install-fin-close.ps1 -Profile <profile>
```

![dsh-finops-suite クイックスタート出力](docs/assets/quickstart.png)

## 主な機能

- **1コマンド一括導入**：`dsh-einvoice`、`dsh-bankrec`、`dsh-ap-three-way`、`dsh-travel-recon` をまとめて導入。
- **厳密なバージョン固定**：バージョン乖離時に `E_SUITE_VERSION_MISMATCH` を明示出力。
- **マニフェストとパッチの双方向照合**：`cordis.patch.yml` と `dependencies` の不一致を `E_SUITE_PATCH_MISMATCH` で検出。
- **完全オフライン自己診断**：`node samples/quickstart/run.mjs` でローカル構成のみで 4/4 解決を確認。
- **メンバー独立ライフサイクル**：スイート削除後も各メンバープラグインはそのまま残存します。

## 動作の仕組み

![dsh-finops-suite ワークフロー図](docs/assets/dsh-finops-suite-flow-v5-light.svg)

導入時に DSH が固定バージョンの4依存を解決して `cordis.patch.yml` を適用します。自己診断スクリプトはマニフェスト存在確認（`E_SUITE_MANIFEST_MISSING`）、パッチ整合性（`E_SUITE_PATCH_MISMATCH`）、バージョン一致（`E_SUITE_VERSION_MISMATCH`）を順に検証します。

## コマンド・ツール・UI

本バンドル自体はツール・コマンド・Web UI を登録しません。固定メンバーは以下の通りです：

| メンバープラグイン | 固定バージョン | 主な役割 |
| --- | --- | --- |
| `dsh-einvoice` | `0.3.2` | オフライン `.ofd` / `.xml` 電子請求書の取り込み・解析・保管 |
| `dsh-bankrec` | `0.2.2` | 銀行明細と総勘定元帳の照合 |
| `dsh-ap-three-way` | `0.2.3` | 発注書・検収書・請求書の三者照合 |
| `dsh-travel-recon` | `0.2.2` | 出張申請・旅程・精算の三者照合 |

詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## 設定

本バンドルに Schemastery `Config` キーや実行時環境変数はありません。各メンバープラグインの README および [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティ境界・権限・既知の制限

- **ツール面ゼロ＆完全オフライン検証**：顧客データの読み取り、ディスク書き込み、外部通信、モデル呼び出しを一切行いません。
- **セット単位のアップグレード**：単体メンバーのみ更新すると `E_SUITE_VERSION_MISMATCH` となります。
- **5点目は npm 依存外**：pnpm 12 の `blockExoticSubdeps` 回避のため、`dsh-fin-statement` は独立スクリプト経由で導入します。

## 互換性

Node `^24.22.3 || >=26.13.1` | DSH `>=0.4.0-rc.1 <0.5.0-0` | License: Apache-2.0（純 ESM・ビルド不要、詳細：[docs/compatibility.md](docs/compatibility.md)）。

## 拡張と応用

- `install-fin-close.sh` / `install-fin-close.ps1` で `dsh-fin-statement` を追加し、`dsh-finclose-workbench`・`dsh-fin-sources` と連携可能。
- npm、GitHub、ローカル tarball（`pnpm pack`）に対応します。

## FAQ

- **`dsh-finops-suite` を削除すると4メンバーも消えますか？** いいえ、バンドル行のみ削除されます。
- **なぜ `dsh-fin-statement` を `dependencies` に入れないのですか？** pnpm 12 の `blockExoticSubdeps` が npm 経由の git サブ依存をブロックするためです。
- **スイート自体で請求書や銀行明細を処理できますか？** いいえ、各メンバープラグインのツールを使用してください。

## エコシステムと相互運用

PerryLink DSH 財務オペレーション群の一括配布バンドルです。全プラグイン一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
npm test
npm run check
```

[Apache-2.0](LICENSE) ライセンスで公開されています。コミュニティ作品であり、DeepSeek 公式とは無関係です。
