# dsh-finops-suite

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

面向 DeepSeek Harness（DSH）的純安裝型財務營運四件套（install-only bundle），一條指令同步安裝並鎖定版本：`dsh-einvoice`、`dsh-bankrec`、`dsh-ap-three-way` 與 `dsh-travel-recon`，另隨包提供可選第五件 `dsh-fin-statement` 安裝腳本。

![dsh-finops-suite 工具卡片](docs/assets/dsh-finops-suite-tool-card-2026-12-13.png)

## 簡介

`dsh-finops-suite` 透過 `package.json#dependencies` 精確鎖定四個核心財務成員外掛的版本，並由 `cordis.patch.yml` 一次性將四行成員寫入目標 profile。套件本身不註冊工具、指令、UI 插槽或設定鍵，不讀取業務單據、不聯網也不呼叫模型；實際財務核對皆由四個成員外掛的本機工具執行。

## 快速上手

1. 在 DSH profile 中一鍵安裝四件套：

```bash
dsh plugin --profile <profile> add dsh-finops-suite
```

2. 驗證 profile 設定與離線成員解析自檢（4/4 resolved）：

```bash
node samples/quickstart/run.mjs --check
```

3. 如需追加第五件三表勾稽外掛 `dsh-fin-statement`（從 `fin-close.json` 固定 GitHub commit 安裝）：

```bash
./install-fin-close.sh --profile <profile>
# Windows PowerShell
./install-fin-close.ps1 -Profile <profile>
```

![dsh-finops-suite 快速上手輸出](docs/assets/quickstart.png)

## 核心能力

- **一條指令裝齊四件套**：統一安裝 `dsh-einvoice`、`dsh-bankrec`、`dsh-ap-three-way` 與 `dsh-travel-recon`。
- **精確版本共鎖**：在 `package.json#dependencies` 鎖定四個成員的相容版本，漂移時回報 `E_SUITE_VERSION_MISMATCH`。
- **裝配清單雙向對帳**：校驗 `cordis.patch.yml` 與 `dependencies` 一一對應，不符即報 `E_SUITE_PATCH_MISMATCH`。
- **純離線快速自檢**：`node samples/quickstart/run.mjs` 僅讀取本機合成範例、清單與 patch，輸出 4/4 解析結果。
- **成員獨立可解除安裝**：移除套件僅移除套件行，已安裝的成員外掛保持獨立可用。

## 工作原理

![dsh-finops-suite 工作流程圖](docs/assets/dsh-finops-suite-flow-v5-light.svg)

安裝時 DSH 依 `package.json#dependencies` 拉取鎖定版本的四個成員並套用 `cordis.patch.yml`；自檢腳本依序檢查清單可讀性（`E_SUITE_MANIFEST_MISSING`）、patch 與依賴雙向一致性（`E_SUITE_PATCH_MISMATCH`）與版本鎖定（`E_SUITE_VERSION_MISMATCH`）。

## 指令、工具與介面

套件本身為純安裝型 bundle，**不註冊**獨立工具、指令或 Web UI。鎖定成員如下：

| 成員外掛 | 鎖定版本 | 核心職責 |
| --- | --- | --- |
| `dsh-einvoice` | `0.3.2` | 電子發票（`.ofd` / `.xml`）入庫、解析與歸檔 |
| `dsh-bankrec` | `0.2.2` | 銀行流水與總帳對帳比對 |
| `dsh-ap-three-way` | `0.2.3` | 採購單、收貨單與發票三單比對 |
| `dsh-travel-recon` | `0.2.2` | 差旅申請、行程單與報銷三單核對 |

完整裝配細節見 [docs/configuration.md](docs/configuration.md)。

## 設定

本套件無 Schemastery `Config` 設定鍵或執行期環境變數。各成員設定請參閱各自 README，套件裝配細節見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **零工具面與純離線自檢**：套件本身不讀業務單據、不寫磁碟、不呼叫模型、不發起網路請求。
- **成組升級約束**：單獨升級某個成員會觸發 `E_SUITE_VERSION_MISMATCH`，請隨套件新版同步升級。
- **第五件非 npm 依賴**：`dsh-fin-statement` 透過獨立腳本安裝，避免 pnpm 12 `blockExoticSubdeps` 阻斷。

## 相容性

Node `^24.22.3 || >=26.13.1` | DSH `>=0.4.0-rc.1 <0.5.0-0` | License: Apache-2.0。純 ESM，無建置步驟。詳見 [docs/compatibility.md](docs/compatibility.md)。

## 擴充與進階

- 透過 `install-fin-close.sh` / `install-fin-close.ps1` 追加 `dsh-fin-statement`，並可搭配 `dsh-finclose-workbench` 與 `dsh-fin-sources`。
- 支援 npm、GitHub 與本機 tarball（`pnpm pack`）多種安裝通道。

## FAQ

- **解除安裝 `dsh-finops-suite` 會一併刪除四個成員嗎？** 不會，僅移除套件行；成員外掛須按需個別移除。
- **為何不把 `dsh-fin-statement` 寫入 `dependencies`？** pnpm 12 預設啟用 `blockExoticSubdeps`，會阻斷 npm 子依賴中的 git 依賴。
- **套件本身能直接處理發票或銀行流水嗎？** 不能，請呼叫各成員外掛註冊的專用工具。

## 生態與互操作

`dsh-finops-suite` 是 PerryLink DSH 財務營運外掛的一鍵分發入口，完整外掛清單見 [docs/family.md](docs/family.md)。

## 開發與授權

```bash
npm test
npm run check
```

基於 [Apache-2.0](LICENSE) 授權發布。社群作品，與 DeepSeek 官方無關。
