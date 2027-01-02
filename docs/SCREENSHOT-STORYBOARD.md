# `dsh-finops-suite` 截图分镜（Screenshot Storyboard）

> 既有实拍资产 `docs/assets/dsh-finops-suite-tool-card-2026-12-13.png`、`docs/assets/quickstart.png` 与流程图 `docs/assets/dsh-finops-suite-flow-v5-light.svg` 保留不动；本分镜用于后续 1440×900 市场三图补拍或复拍核对。

## 图 1：套件装配与成员工具卡片（Hero）
- **目标画面**：DSH Web UI 中展示已装齐四件套后的成员工具卡片（如 `dsh-travel-recon` 或 `dsh-einvoice`），同时标明 `dsh-finops-suite` 为纯安装型套件（自身零工具面）。
- **必含信息**：四个锁定成员名称与版本号（`dsh-einvoice@0.3.2`、`dsh-bankrec@0.2.2`、`dsh-ap-three-way@0.2.3`、`dsh-travel-recon@0.2.2`）。
- **脱敏要求**：使用合成财务样例，隐藏宿主机用户名与绝对盘符路径。

## 图 2：纯离线 4/4 快速自检输出（Quickstart Self-Check）
- **目标画面**：运行 `node samples/quickstart/run.mjs --check` 的终端/卡片输出，显示 `4/4 resolved` 与零错误码。
- **必含信息**：`cordis.patch.yml` 与 `package.json#dependencies` 双向对账通过状态。

## 图 3：Plugins 页成员列表与第五件扩展脚本（Members & Fin-Close）
- **目标画面**：DSH Plugins 页列出已安装的四件套成员，或展示 `install-fin-close.ps1` 追加 `dsh-fin-statement` 的说明视图。
- **必含信息**：成员独立可卸载说明与 `fin-close.json` 固定 commit 说明。
