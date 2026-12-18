# Fin-close 第五件（可选）— 5 件套 = 4 npm + 1 GitHub

`dsh-finops-suite` 的 npm 包**仍然只包含 4 个成员**：`dsh-einvoice`、`dsh-bankrec`、`dsh-ap-three-way`、`dsh-travel-recon`。  
**“财务月结/审计底稿”第五件 `dsh-fin-statement` 不在 npm 套件的 `dependencies` 里，也不会被套件自动安装**；它由本仓库附带的安装脚本或手动命令，以固定 **GitHub commit** 作为 profile 的独立顶层依赖安装。

> **不是 npm 5 成员套件。** 版本表固定为：

| 件 | 包 | 来源 | 固定版本 |
|---|---|---|---:|
| 1 | `dsh-einvoice` | npm（套件 `dependencies`） | `0.3.2` |
| 2 | `dsh-bankrec` | npm（套件 `dependencies`） | `0.2.2` |
| 3 | `dsh-ap-three-way` | npm（套件 `dependencies`） | `0.2.3` |
| 4 | `dsh-travel-recon` | npm（套件 `dependencies`） | `0.2.2` |
| 5 | `dsh-fin-statement` | **GitHub 固定 commit**（`fin-close.json`） | `0.2.1` |

第五件的 pin 只存在于 [`fin-close.json`](fin-close.json)：

```text
github:PerryLink/dsh-fin-statement#5c66312beef9dedf93814a0402f6e2c1a450effa
```

## 为什么第五件不是 npm 依赖？

两条事实：

1. `dsh-fin-statement` 目前在 npm 上仍返回 404，不能作为 `dsh-finops-suite` 的 npm 依赖发布。
2. 即使改成 GitHub spec 作为套件的 `dependencies`，DSH 临时 profile 实测会失败：pnpm 12 默认启用 `blockExoticSubdeps`，拒绝 npm 包子依赖中的 git 依赖，报 `ERR_PNPM_EXOTIC_SUBDEP`（详见 `TROUBLESHOOTING.md`）。因此把 Git 依赖塞进 npm 套件会做出一个**装不上的套件**。

作为对照，直接安装 `github:PerryLink/dsh-fin-statement#<commit>` 作为 **profile 顶层依赖** 是可行的：用 DSH `0.3.0-rc.3` 的临时 profile 实测安装成功。所以第五件采用“先装 4 成员 npm 套件，再顶层安装 GitHub 固定 commit”的两步路径。

## 一键安装（推荐）

在包含本文件的套件包根目录（或克隆的仓库）执行：

```sh
./install-fin-close.sh --profile <profile>
```

Windows PowerShell 5.1+ / PowerShell 7：

```powershell
./install-fin-close.ps1 -Profile <profile>
```

脚本会严格按顺序执行两条命令：

```sh
dsh plugin --profile <profile> add dsh-finops-suite@0.2.1
dsh plugin --profile <profile> add github:PerryLink/dsh-fin-statement#5c66312beef9dedf93814a0402f6e2c1a450effa
```

常用选项：

- `--dry-run` / `-DryRun`：只打印命令，不执行。
- `DSH_BIN` 环境变量：覆盖 `dsh` 可执行文件路径（默认 `dsh`）。
- 脚本需要 `node`（读取 pin）、`dsh`、`git`，并且 npm/GitHub 网络可达；不读取或写入任何凭据。
- 脚本不直接编辑 `~/.dsh`；profile 写入由 `dsh plugin` 完成。

> 安装前请确认 `fin-close.json` 中的 commit 已在 GitHub 可见。若该 commit 尚不存在，涉及第五件的那一步会失败；套件本身的 4 成员安装不受影响。

## 手动安装

```sh
dsh plugin --profile <profile> add dsh-finops-suite@0.2.1
dsh plugin --profile <profile> add github:PerryLink/dsh-fin-statement#5c66312beef9dedf93814a0402f6e2c1a450effa
```

两条命令都成功后，profile 中应同时出现 4 个 npm 成员和 `dsh-fin-statement` 行：

```sh
dsh --profile <profile> --dump-config | grep -E 'dsh-finops-suite|dsh-fin-statement'
```

## 第五件提供什么

`dsh-fin-statement@0.2.1`（三表勾稽与工作底稿）：

- 模型工具：`fin_statement_check`，对资产负债表、利润表、现金流量表做纯算术勾稽并生成 Markdown 工作底稿。
- 独立 CLI：`dsh-fin-statement check --file statements.json --out workpaper.md --evidence-out evidence.json --at <ISO-8601>`。
- 证据清单：记录输入与底稿的 SHA-256、工具版本、时间与边界声明；不调用模型/网络，不写输入文件。它是独立 JSON，可随审计记录归档，**不是**审计意见、鉴证、税务结论、可信时间戳或数字签名。

详细说明见 [dsh-fin-statement README](https://github.com/PerryLink/dsh-fin-statement)。

## 升级与卸载

- 升级四件套：安装新的 `dsh-finops-suite` 版本；不要单独升级 4 个 npm 成员。
- 升级第五件：修改 `fin-close.json` 的 `addon.version` 与 `addon.spec`（新 commit），发布新的套件版本；不要把它改成 `dependencies`。
- 卸载第五件：`dsh plugin --profile <profile> remove dsh-fin-statement`。
- 卸载四件套：`dsh plugin --profile <profile> remove dsh-finops-suite`。两者互不清除对方。

## 验证边界

- 4 成员 npm 套件的安装/卸载、套件 gate 与测试：见 README / `SUITE.md` / `ACCEPTANCE.csv`。
- 第五件的安装路径：GitHub spec 顶层安装已在临时 DSH profile 实测；`install-fin-close` 脚本的 dry-run 与真实安装见交付报告。
- **未验证**：真实客户数据、真实账套、审计意见/鉴证、npm 发布后的安装、安装时 GitHub commit 必须已 push 的发布顺序、真实 GUI 中的工具调用、Windows PowerShell 运行时（除非另有记录）。
