# dsh-finops-suite

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

面向 DeepSeek Harness（DSH）的纯安装型财务运营四件套（install-only bundle），一条命令同步安装并版本锁定 `dsh-einvoice`、`dsh-bankrec`、`dsh-ap-three-way` 与 `dsh-travel-recon`，另随包提供可选第五件 `dsh-fin-statement` 安装脚本。

![dsh-finops-suite 工具卡片](docs/assets/dsh-finops-suite-tool-card-2026-12-13.png)

## 简介

- **它是什么**：`dsh-finops-suite`（当前版本 `0.2.12`）通过 `package.json#dependencies` 精确锁定四个核心财务成员插件的版本，并由 `cordis.patch.yml` 一次性将四行成员写入目标 profile。套件自身不注册工具、命令、UI 插槽或配置键，发票、银行流水、应付三单与差旅核对均由各自成员插件的本地工具执行。
- **适合**：需要一条命令统一装齐电子发票、银行对账、应付三单匹配与差旅对账，并保持成员版本共锁、支持离线自检的财务运营场景。
- **不适合**：只需要单个财务插件且希望独立升级版本，或期望套件本身直接注册业务处理工具与外部系统接口的场景。

## 快速上手

1. 在 DSH profile 中一键安装四件套：

```bash
dsh plugin --profile <profile> add dsh-finops-suite
```

2. 验证 profile 配置与离线成员解析自检（4/4 resolved）：

```bash
# macOS / Linux
dsh --profile <profile> --dump-config | grep dsh-finops-suite
# Windows PowerShell
dsh --profile <profile> --dump-config | Select-String dsh-finops-suite

node samples/quickstart/run.mjs --check
```

> **套件机制提示**：本包为纯安装型 bundle，**自身不注册任何工具**（工具由 4 个成员插件提供）；日后执行 `dsh plugin remove dsh-finops-suite` 仅移除套件行，**已安装的 4 个成员插件仍会保留**，需按需单独卸载。
> **装完后第一句试试**：「帮我装好财务运营四件套（电子发票、银行对账、三单匹配、差旅对账），确认四个成员包都能解析，并列出各自版本。」
> **离线自检示例（输入 / 输出）**：示例输入为本地合成 `samples/quickstart/input/profile.json`、本包 `package.json` 与 `cordis.patch.yml`；输出为与金标 `samples/quickstart/expected/result.json` 一致的 4/4 成员解析结果（支持 `--json` 与 `--check`）。

3. 如需同时安装第五件三表勾稽插件 `dsh-fin-statement`（从 `fin-close.json` 固定 GitHub commit 安装），运行随包脚本：

```bash
./install-fin-close.sh --profile <profile>
# Windows PowerShell
./install-fin-close.ps1 -Profile <profile>
```

![dsh-finops-suite 快速上手输出](docs/assets/quickstart.png)


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **一条命令装齐四件套**：统一安装电子发票（`dsh-einvoice`）、银行对账（`dsh-bankrec`）、AP 三单匹配（`dsh-ap-three-way`）与差旅对账（`dsh-travel-recon`）。
- **精确版本共锁**：`package.json#dependencies` 将 4 个成员锁定在经验证的兼容版本，检测到版本漂移时直接报 `E_SUITE_VERSION_MISMATCH`。
- **装配清单双向对账**：校验 `cordis.patch.yml` 插入行与 `dependencies` 一一对应，缺行、多行或重复 `id` 均报 `E_SUITE_PATCH_MISMATCH`。
- **纯离线快速自检**：`node samples/quickstart/run.mjs` 仅读取本地合成 `profile.json`、`package.json` 与 `cordis.patch.yml`，输出 4/4 解析状态，支持 `--json` 与 `--check` 金标比对。
- **成员独立可卸载**：卸载套件仅移除套件行，已安装的成员插件保持独立可用，按需逐个保留或移除。

## 工作原理

![dsh-finops-suite 工作流程图](docs/assets/dsh-finops-suite-flow-v5-light.svg)

安装时，DSH 按 `package.json#dependencies` 拉取固定版本的四个成员包并应用 `cordis.patch.yml`；运行自检脚本时，依次完成三步校验：清单可读性检查（`E_SUITE_MANIFEST_MISSING`）、patch 行与依赖表双向核对（`E_SUITE_PATCH_MISMATCH`）、已装版本与锁版本核对（`E_SUITE_VERSION_MISMATCH`），最终确认 4/4 成员可解析且零网络、零落盘、零工具面。

## 命令、工具与界面

套件自身为纯安装型 bundle，**不注册**独立工具、命令或 Web UI（上方工具卡片截图展示的是成员包 `dsh-travel-recon` 的真实工具输出）。四件套锁定的成员插件如下：

| 成员插件 | 锁定版本 | 核心职责 |
| --- | --- | --- |
| `dsh-einvoice` | `0.3.2` | 电子发票（`.ofd` / `.xml`）入库、解析与归档 |
| `dsh-bankrec` | `0.2.2` | 银行流水与总账对账匹配 |
| `dsh-ap-three-way` | `0.2.3` | 采购单、收货单与发票三单匹配 |
| `dsh-travel-recon` | `0.2.2` | 差旅申请、行程单与报销三单核对 |

完整装配片段、第五件安装脚本与错误码清单见 [docs/configuration.md](docs/configuration.md)。

## 配置

本套件无 Schemastery `Config` 配置项或运行时环境变量。各成员插件的配置与环境变量请分别参阅对应成员仓库 README，套件装配细节见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **权限声明（零工具面与纯离线自检）**：
  - 读：仅在离线自检时读取 `samples/quickstart/input/profile.json`（合成 profile dump）与本包 `cordis.patch.yml`、`package.json`；不读取任何业务单据。
  - 写：无（套件本身不写入业务文件或修改磁盘数据）。
  - 联网：无（纯离线自检，不发起外部网络请求，也不调用模型）。
  - 外部系统：无（不接入外部 API 或第三方系统；各成员插件按各自边界独立运行）。
- **成员版本须随套件同步升级**：单独升级某个成员会导致 `E_SUITE_VERSION_MISMATCH`；升级成员请等待套件发布新的锁定版本。
- **第五件非 npm 依赖**：`dsh-fin-statement` 通过独立脚本从固定 GitHub commit 安装，不写入 `dependencies`（避免 pnpm 12 `blockExoticSubdeps` 阻断安装）；仓库附带的 `DIAGNOSTIC.md` 仅为 90 天财务诊断试点模板，不含客户数据。

## 兼容性

<!-- automd:compat -->
Node `^24.22.3 || >=26.13.1` | DSH `>=0.4.0-rc.1 <0.5.0-0`（兼容 `0.4.1-alpha.1` PTC 默认模式） | License: Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**5,534**（2026-10-31 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-finops-suite)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

纯 ESM 实现，无构建步骤；运行时依赖为上述 4 个锁定版本的成员插件。

## 扩展与进阶

- **升级为财务月结五件套**：通过 `install-fin-close.sh` / `install-fin-close.ps1` 追加 `dsh-fin-statement`，再配合 `dsh-finclose-workbench` 与 `dsh-fin-sources` 组成完整月结工作台。
- **多种安装通道**：支持 npm、GitHub 仓库（`github:PerryLink/dsh-finops-suite`）、本地 tarball（`pnpm pack`）以及 `dsh1024` 商店通道。

## FAQ

**卸载 `dsh-finops-suite` 会把四个成员插件一并删除吗？**
不会。卸载套件仅从 profile 中移除套件本身，四个成员插件仍保留在环境中，如需清理可逐个执行 `dsh plugin remove`。

**为什么不把第五件 `dsh-fin-statement` 直接放进 `dependencies`？**
pnpm 12 默认开启 `blockExoticSubdeps`，会拒绝 npm 包子依赖中的 git 依赖（`ERR_PNPM_EXOTIC_SUBDEP`）。通过独立脚本与 `fin-close.json` 安装可确保主 npm 套件稳定可装。

**套件本身能直接处理我的发票或银行流水吗？**
不能。套件仅负责统一安装与版本锁定，实际核对请调用各成员包注册的专用工具。

## 生态与互操作

`dsh-finops-suite` 是 PerryLink DSH 财务运营插件的一键分发入口，与 `dsh-fin-statement`、`dsh-finclose-workbench`、`dsh-fin-sources`、`dsh-deliverables` 配套使用。完整插件清单见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
npm test
npm run check
```

基于 [Apache-2.0](LICENSE) 许可证发布。本套件为社区作品，与 DeepSeek 官方无关。

<!-- automd:footer -->
<!-- /automd:footer -->
