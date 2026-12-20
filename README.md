<div align="center">

<picture>
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-finops-suite/main/docs/assets/dsh-finops-suite-tool-card-2026-12-13.png" width="100%" alt="dsh-finops-suite 真实工具结果卡片：DeepSeek Harness Web UI 中套件成员 dsh-travel-recon 的 travel_match 工具调用展开后的输入参数与输出">
</picture>

<sub>真实截图（2026-12-13，DSH <code>dsh-v0.3.0-rc.1</code>）：套件本身没有工具面，Web UI 里能看到的工具结果来自成员包——本图是成员 <code>dsh-travel-recon</code> 的 <code>travel_match</code> 对自带样例做差旅三单匹配后的真实渲染：输入 <code>{}</code>，输出 <code>match=2 exceptions=2</code>。会话由真实工具输出构造成 fixture，再交给宿主读取与渲染，非示意图。</sub>

# dsh-finops-suite

**一条命令装齐财务运营四件套，装完立刻核对四个成员版本是否都能解析。**

面向 DeepSeek Harness 的纯安装型套件：把电子发票（`dsh-einvoice`）、银行对账（`dsh-bankrec`）、三单匹配（`dsh-ap-three-way`）与差旅对账（`dsh-travel-recon`）钉在同一组精确版本上一起装。套件本身没有工具面——不读单据、不联网、不调用模型，输入输出都留在本地。

最近一次核验：DeepSeek Harness `dsh-v0.3.0-rc.4`（2026-12-18）。

[安装](#三步上手) · [配置](#配置) · [FAQ](#faq) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%3E%3D0.2.5--rc.3%20%3C0.4.0--0%20%7C%7C%20%3E%3D0.2.5--0%20%3C0.4.0--0-4B67B4?style=flat-square&labelColor=2B3245)](#兼容性)
[![npm](https://img.shields.io/npm/v/dsh-finops-suite?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-finops-suite)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-finops-suite/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-finops-suite/actions/workflows/ci.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9.0%20%3C25-339933?style=flat-square&labelColor=2B3245)](#兼容性)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-finops-suite?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-finops-suite/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-finops-suite?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-finops-suite)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-finops-suite?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-finops-suite?ref=badge)
[![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)
[![Gitee](https://img.shields.io/badge/Gitee-aggregate-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugins)

```sh
dsh plugin --profile <profile> add dsh-finops-suite
```

</div>

<sub>社区套件，与 DeepSeek 官方无关。唯一官方仓库：<https://github.com/PerryLink/dsh-finops-suite>（Apache-2.0）。</sub>

## 它是什么

`dsh-finops-suite` 一次装齐财务运营四件套：电子发票（`dsh-einvoice`）、银行对账（`dsh-bankrec`）、三单匹配（`dsh-ap-three-way`）与差旅对账（`dsh-travel-recon`）。`package.json#dependencies` 把四个成员钉在精确版本上，`cordis.patch.yml` 在 profile 里插入四行成员；装完跑一遍自带离线样例，终端逐行给出成员、固定版本与解析来源——4/4 resolved 才算装全。套件是 **install-only bundle**：没有工具面、没有配置键，不读单据、不调用模型、不联网、不写文件；真正的发票、流水、三单与差旅行程，由四个成员各自的工具处理。可选的 fin-close 第五件 `dsh-fin-statement`（三表勾稽与工作底稿）由单独脚本从固定 GitHub commit 安装，**不是**本 npm 套件的依赖；详见下文「fin-close 第五件」。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-finops-suite/main/docs/assets/dsh-finops-suite-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-finops-suite/main/docs/assets/dsh-finops-suite-flow-v5-light.svg" width="100%" alt="dsh-finops-suite 结构图（阶梯）：左上是唯一入口——一条安装命令和它只读的三个文件（package.json、cordis.patch.yml、profile.json）；三级台阶自左下向右上：① 清单可读（package.json → dsh.bundle.patch、patch 四行 id/name），失败码 E_SUITE_MANIFEST_MISSING；② 行与钉对得上（patch 四行 == deps 四钉、id == name、无重复 id），失败码 E_SUITE_PATCH_MISMATCH；③ 版本锁住（installed == pin 或清单钉、profile 行同名同版本），失败码 E_SUITE_VERSION_MISMATCH；右侧判决台给出 4/4 resolved、四个成员的精确版本与 network: false、writes: 0、tools: 0、config keys: 0">
</picture>

## 适合与不适合

- **适合**：在一个 DSH profile 里同时装电子发票、银行对账、三单匹配与差旅对账；需要把四个成员锁在同一组版本；装完先确认成员行一个不少。
- **不适合**：只想装其中一件（直接装对应成员包更轻）；想让 suite 自己处理发票或流水（suite 没有工具面，处理由成员包完成）；需要 OCR、联网抓流水或对接 ERP。

## 输入与输出

**输入**

- 安装动作本身不读业务单据。
- 自带样例只读 `samples/quickstart/input/profile.json`（合成 profile dump，< 1 KB）、本包 `package.json` 与 `cordis.patch.yml`；不读其他目录、不读客户数据。
- 成员包各自的输入（发票、银行流水、三单、差旅单）见成员仓库 README；本 suite 不改变它们的输入输出。

**输出**

- 终端给出成员清单、固定版本、解析来源；退出码 `0` 表示 4/4 可解析。
- `node samples/quickstart/run.mjs --json` 输出金标 JSON，文件在 `samples/quickstart/expected/result.json`；`--check` 与金标逐字段比对。
- 不写任何文件、不调用模型、不联网、不上传；不改动原文件。

## 三步上手

1. **安装**（四选一）：

   ```sh
   # npm 通道（推荐，已发布版本）
   dsh plugin --profile <profile> add dsh-finops-suite
   # git 通道（最新 main）
   dsh plugin --profile <profile> add github:PerryLink/dsh-finops-suite
   # tarball 通道：本仓库 pnpm pack 后
   dsh plugin --profile <profile> add ./dsh-finops-suite-<version>.tgz
   # 1024 商店通道
   npm i -g dsh1024 && dsh1024 plugin --profile <profile> add dsh-finops-suite
   ```

   无构建步骤——纯 ESM，`src/` 与 `samples/` 即发布内容。

2. **装配**（默认即完成）：bundle 自动应用 `cordis.patch.yml`，四行成员进入 profile：

   ```yaml
   - insert:
       - id: dsh-einvoice
         name: dsh-einvoice
       - id: dsh-bankrec
         name: dsh-bankrec
       - id: dsh-ap-three-way
         name: dsh-ap-three-way
       - id: dsh-travel-recon
         name: dsh-travel-recon
   ```

   套件没有配置键；成员各自的配置见成员仓库 README。

3. **验证已生效**：

   ```sh
   dsh --profile <profile> --dump-config | grep dsh-finops-suite
   node samples/quickstart/run.mjs
   ```

   真实输出（2026-12-13 实跑，成员解析段）：

   ```text
   dsh-finops-suite quickstart (offline)
   suite:    dsh-finops-suite 0.2.5
   profile:  finops-demo (synthetic, 4/4 rows enabled)
   members:  4/4 resolved
     dsh-einvoice         0.3.2   [manifest pin]    profile=enabled
     dsh-bankrec          0.2.5   [manifest pin]    profile=enabled
     dsh-ap-three-way     0.2.5   [manifest pin]    profile=enabled
     dsh-travel-recon     0.2.5   [manifest pin]    profile=enabled
   network:  false (no fetch, no registry call)
   ```

   金标由当前发布重新生成，`--check` 与金标逐字段一致；成员解析为 4/4。

**卸载**：`dsh plugin --profile <profile> remove dsh-finops-suite`（或从 profile patch 删掉该行）。卸载只移除 suite 行，成员包仍保持安装；不需要时再逐个卸载。见 [SUITE.md](SUITE.md)。

## 核心能力

- **一键装齐** —— 一条 `dsh plugin add` 同时装上四个成员，不需要分别记四个包名与版本。
- **版本共锁** —— 成员版本在 `package.json#dependencies` 里精确固定；`node_modules` 里成员版本一旦漂移就报 `E_SUITE_VERSION_MISMATCH`，绝不静默混装。升级成员要等新套件版本，不要单独升级。
- **成员行对账** —— `cordis.patch.yml` 与 `dependencies` 双向核对：少一行、多一行、重复 id、`id` 与 `name` 不匹配都会报 `E_SUITE_PATCH_MISMATCH`；清单缺失或非法 JSON 报 `E_SUITE_MANIFEST_MISSING`。
- **离线自检** —— `samples/quickstart/run.mjs` 只读三个文件，打印成员、固定版本与解析来源；`--json` 给机器可读结果，`--check` 与金标比对。零网络、零写入。
- **零工具面** —— 不注册工具、命令、slot、HTTP 路由或服务键，只插入四行成员；成员保持独立，可单独安装、单独卸载。
- **证据可复现** —— `ACCEPTANCE.csv` 记录公开验收行（`counted` 标明是否计入），`screenshots.json` 记录截图命令、时间与 SHA-256，`node scripts/acceptance.mjs` 可重建验收行。

## 成员与版本

套件只负责安装这些成员，本身没有工具面；版本由 `dependencies` 固定。

| 成员 | 固定版本 |
|---|---:|
| `dsh-einvoice` | `0.3.2` |
| `dsh-bankrec` | `0.2.5` |
| `dsh-ap-three-way` | `0.2.5` |
| `dsh-travel-recon` | `0.2.5` |

套件当前版本：`0.2.5`（与 `package.json` 一致）。

## fin-close 第五件（可选：5 件套 = 4 npm + 1 GitHub）

本 npm 套件仍只包含上表 4 个成员。第五件 `dsh-fin-statement`（三表勾稽与工作底稿，固定版本 `0.2.5`）**不在** `package.json#dependencies` 里，也不会被套件自动安装；它由随包脚本安装到同一个 profile，来源是固定的 GitHub commit：

```sh
./install-fin-close.sh --profile <profile>
./install-fin-close.ps1 -Profile <profile>   # Windows PowerShell
```

脚本先执行 `dsh plugin --profile <profile> add dsh-finops-suite@0.2.5`，再执行 `dsh plugin --profile <profile> add github:PerryLink/dsh-fin-statement#5c66312beef9dedf93814a0402f6e2c1a450effa`。第五件的 pin 只记录在 `fin-close.json`（版本 `0.2.5` + 上述 commit）。**不要**把它加进 `dependencies`：pnpm 12 默认的 `blockExoticSubdeps` 会拒绝 npm 包子依赖中的 git 依赖（`ERR_PNPM_EXOTIC_SUBDEP`），那样会做出一个装不上的套件。安装前请确认该 commit 已在 GitHub 可见。**这不是 npm 5 成员套件。** 详见 [FIN-CLOSE.md](FIN-CLOSE.md)。

## 财务月结/审计底稿付费诊断（模板）

本仓库附带 [`DIAGNOSTIC.md`](DIAGNOSTIC.md)：面向 50–500 人制造/贸易财务共享、代账、内审的 90 天付费诊断试点模板（3 家访谈 → 2 家脱敏 XLSX 体检 → 1 家付费）。范围是三表勾稽工作底稿、可选 fin-statement 证据清单与银行/三单/发票对账摘要；**不做记账、申报、审计意见/鉴证或税务结论**。**当前只是模板：未获客户、未访谈、未付费、未收到客户数据。**

## 示例

把这句话粘进 DSH：

> 帮我装好财务运营四件套（电子发票、银行对账、三单匹配、差旅对账），确认四个成员包都能解析，并列出各自版本。

装好后在包目录跑自带样例（离线，不装依赖也能跑）：

```sh
node samples/quickstart/run.mjs
```

真实输出见上方「三步上手」第 3 步。截图是 2026-11-02 捕获的同一条命令的历史终端输出（当时 suite 版本为 `0.1.0-alpha.9`，成员为旧版本）；当前输出以 `node samples/quickstart/run.mjs` 为准：

![dsh-finops-suite quickstart 真实运行输出](https://raw.githubusercontent.com/PerryLink/dsh-finops-suite/main/docs/assets/quickstart.png)

![dsh-finops-suite quickstart 真实运行输出](https://raw.githubusercontent.com/PerryLink/dsh-finops-suite/main/docs/assets/dsh-finops-suite-demo.gif)

*示意动图（Illustrative mockup）：由本仓库真实命令输出渲染的示意帧，不是真实截图。*

截图记录（命令、时间、输出 SHA-256）见 `screenshots.json`。

## 配置

套件是 install-only bundle，**没有 Config schema，也没有运行时可调键**。可调的只有装配面与安装目标：

| 可调项 | 位置 | 当前值 | 说明 |
|---|---|---|---|
| 成员集合 | `cordis.patch.yml` | `dsh-einvoice`、`dsh-bankrec`、`dsh-ap-three-way`、`dsh-travel-recon` | 每个成员一行 `id` + `name`；必须与 `dependencies` 完全一致 |
| 成员版本 | `package.json#dependencies` | `0.3.2`、`0.2.5`、`0.2.5`、`0.2.5` | 精确版本；单独升级成员会触发 `E_SUITE_VERSION_MISMATCH` |
| 安装目标 | `dsh plugin --profile <profile>` | 由你指定 | 套件只装进指定 profile |
| 演示元数据 | `package.json#dsh.demo` | `sample` / `prompt` / `expect` / `screenshot` | 声明离线样例、提示语与证据路径 |

成员各自的配置（发票、流水、三单、差旅单）在成员仓库 README；本套件不读取、不改写，也不会覆盖成员的配置行。

<details>
<summary>完整装配文件（cordis.patch.yml）</summary>

```yaml
- insert:
    - id: dsh-einvoice
      name: dsh-einvoice
    - id: dsh-bankrec
      name: dsh-bankrec
    - id: dsh-ap-three-way
      name: dsh-ap-three-way
    - id: dsh-travel-recon
      name: dsh-travel-recon
```

</details>

<details>
<summary>安装通道对比</summary>

| 通道 | 命令 | 适用 |
|---|---|---|
| npm（推荐） | `dsh plugin --profile <profile> add dsh-finops-suite` | 常规安装，取已发布版本 |
| git | `dsh plugin --profile <profile> add github:PerryLink/dsh-finops-suite` | 跟踪最新 main |
| tarball | `pnpm pack` 后 `dsh plugin --profile <profile> add ./dsh-finops-suite-<version>.tgz` | 离线、固定产物 |
| 1024 商店 | `npm i -g dsh1024` 后 `dsh1024 plugin --profile <profile> add dsh-finops-suite` | 经 1024 渠道安装 |

</details>

## FAQ

<details>
<summary>装不上，或装完少一个成员怎么办？</summary>

先跑 `node samples/quickstart/run.mjs`。如果两处成员列表不一致，会报 `E_SUITE_PATCH_MISMATCH`；按 [TROUBLESHOOTING.md](TROUBLESHOOTING.md) 把 `cordis.patch.yml` 与 `dependencies` 对齐后重装。如果是清单缺失或 tarball 不完整，会报 `E_SUITE_MANIFEST_MISSING`，在包根目录重跑或重新安装即可。

</details>

<details>
<summary>版本和套件声明的不一样怎么办？</summary>

套件固定成员版本，承诺的是一组固定版本。单独升级某个成员、或 `node_modules` 里残留旧版本，都会报 `E_SUITE_VERSION_MISMATCH`。删掉该 profile 下的 `node_modules` 后重装 suite；确实需要新成员版本时，等套件发布新的固定版本，不要只升成员。

</details>

<details>
<summary>suite 能直接处理我的发票或流水吗？</summary>

不能。suite 只负责一次装齐成员，本身没有工具面；发票、银行对账、三单匹配、差旅对账各自用成员包的工具。自带样例只用合成 profile，不读真实单据、不产生业务结论。

</details>

<details>
<summary>卸载 suite 会把成员也删掉吗？</summary>

不会。卸载只移除 suite 行，成员包保留；不需要时再逐个卸载。成员是独立的 Cordis 行，也可以完全不装 suite、单独安装。

</details>

<details>
<summary>数据存哪？会联网或上传吗？</summary>

安装本身不读业务单据；自带样例只读 `samples/quickstart/input/profile.json`、`cordis.patch.yml` 与 `package.json` 三个文件。不写文件、不联网、不上传、不调用模型。唯一会联网的是开发侧的 `scripts/check.mjs`（查 registry 确认成员版本存在），它不在安装与运行时执行。

</details>

## 权限与数据

- 读：`samples/quickstart/input/profile.json`、`cordis.patch.yml`、`package.json`；不读其他目录
- 写：无（R0，只打印到终端；不写 `$DSH_HOME`、不改原文件）
- 联网：否
- 外部系统：无
- 仓库内只有公开/合成 fixture（`samples/quickstart/`）；`ACCEPTANCE.csv` 记录公开检查行，`counted` 列标明是否计入（当前仅 quickstart 金标一项为 `true`）。
- 公开/合成 fixture only；不含客户数据，也不含客户证据。
- alpha/partial；not counted，不作 GA 或生产可用声明。

## 安全边界

- **只安装，不处理内容。** 套件没有工具面、没有命令、不注册 slot 或 HTTP 路由；发票、流水、三单与差旅行程始终留在成员包与你的本地环境。
- **公开/合成样例。** 仓库内只有公开或合成的 fixture；不含客户数据、客户单据或客户证据，也不作生产可用声明。
- **失败关闭。** 清单缺失、patch 与依赖不一致、成员版本漂移都在加载/自检期以明确的 `E_` 错误码失败，不静默降级、不混装。
- **不改成员配置。** 组合包 patch 只 `insert` 自己的四行，不覆写内置行或成员行的 `config`。
- **权限最小化。** 安装不写 `$DSH_HOME`、不改原文件；成员工具各自的权限与数据边界见成员仓库与各自 `ACCEPTANCE`。

## 已知限制

- **install-only。** 套件本身没有工具面，不能处理发票、流水、三单或差旅单，也不做 OCR、银行直连或 ERP 对接；这些能力（如果有）属于成员包。
- **alpha / partial / not counted。** 不作 GA 或生产可用声明；公开验收行里 `counted=false` 的项不计入正式验收。
- **版本由套件发布决定。** 成员版本钉死后，单独升级成员会失败；要换成员版本必须等新套件发布。
- **样例金标与当前发布同步。** `samples/quickstart/expected/result.json` 已按当前 `package.json` 与 `run.mjs --json` 重新生成；`node samples/quickstart/run.mjs --check` 与依赖它的测试一致通过。
- **无配置键。** 成员的可调项在各自 README；套件不提供额外开关。

## 与其他 DSH 插件的互操作性

- **无共享服务/端口/存储域。** 套件与成员不占用共享 service、端口或 storage domain；成员是独立 Cordis 行。
- **无工具/命令/slot/路由注册。** 套件不注册任何工具、命令、客户端 slot 或 `webServer` 前缀，因此不存在重名与座位争抢。
- **只增不改。** 组合包 patch 只 `insert` 成员行，不覆写内置行或成员行的 `config`。
- **可单独安装。** 成员可以脱离套件单独装、单独卸；卸载 suite 不会带走成员。
- **渠道无关。** npm、git、tarball、1024 商店装出来的是同一组成员与版本。

## 兼容性

| 维度 | 状态 |
|---|---|
| Harness | `dsh >=0.2.5-rc.3 <0.4.0-0 \|\| >=0.2.5-0 <0.4.0-0` |
| Node | `>=24.9.0 <25` |
| 平台 | 所有 DSH 可运行平台；只读本地文件 |
| 数据 | 不联网、不调用模型、不上传 |

## 生态与质量

- [领域索引](https://perrylink.github.io/dsh-plugins/)（包目录与安装入口）
- [Checker 家族](https://perrylink.github.io/zh/checkers/)（检查器插件一览）
- [主线家族](https://github.com/PerryLink/dsh-kit)（安装 spec 与家族清单）
- [场景文章](https://perrylink.github.io/dsh-plugins/articles/finops-suite.html)（财务运营套件说明）
- [Gitee 聚合镜像](https://gitee.com/perrylink/dsh-plugins)（以 GitHub 为准）
- [dshfind 插件页](https://dshfind.com/plugins/PerryLink/dsh-finops-suite)（安装量与排名）
- [DSH Market](https://dsh.market/)（已上架）
- **1024 商店渠道**：先 `npm i -g dsh1024`，再 `dsh1024 plugin --profile <profile> add dsh-finops-suite`（计入 [deepseek1024.com](https://deepseek1024.com) 安装排行）
- **证据文件**：[`ACCEPTANCE.csv`](ACCEPTANCE.csv) · [`screenshots.json`](screenshots.json) · [`samples/quickstart/expected/result.json`](samples/quickstart/expected/result.json)

## 开发

```sh
pnpm quickstart        # node samples/quickstart/run.mjs
pnpm test              # node --test test/suite.test.mjs
pnpm gate              # node scripts/gate.mjs（离线发布门禁）
pnpm check             # node scripts/check.mjs（查 registry，CI 用）
```

无构建步骤：发布物就是 `src/` + `samples/` + `cordis.patch.yml`。

| 路径 | 作用 |
|---|---|
| `src/members.mjs` | 唯一运行时代码：读 `package.json` + `cordis.patch.yml`，校验成员并解析版本 |
| `samples/quickstart/` | 离线样例：`input/profile.json`、`expected/result.json`、`run.mjs` |
| `test/suite.test.mjs` | `node --test`：清单、样例、金标、错误分支 |
| `scripts/gate.mjs` | 发布门禁：清单、样例、文档块、证据、金标、测试 |
| `scripts/check.mjs` | registry 安装冒烟（CI 用，唯一联网脚本） |
| `scripts/acceptance.mjs` | 由真实本地检查重建 `ACCEPTANCE.csv` |
| `scripts/gen-readme-assets.py` | 生成 README 配图（Python + Pillow） |
| `docs/assets/` | 配图（hero 与结构图）与 quickstart 截图 |
| `cordis.patch.yml` | 成员装配面（四行 `insert`） |

配图分两类：**五语 README 的 hero 已换成真实工具结果卡片截图** `docs/assets/dsh-finops-suite-tool-card-2026-12-13.png`——套件本身没有工具面（install-only），图中是成员 `dsh-travel-recon` 的 `travel_match` 在自带样例上做差旅三单匹配的真实结果（`match=2 exceptions=2`），由 `00-live/fleet-2026-12-13/assets/toolview-capture/` 的管线在隔离 `DSH_HOME` 中构造会话、再经 DSH v0.3.0-rc.1 Web UI 渲染并 Playwright 截图；其余程序生成的横幅与结构图仍由 [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py) 产出：`python scripts/gen-readme-assets.py` 会输出 `docs/assets/dsh-finops-suite-hero-{zh,en}-{light,dark}.webp`（1440×576 横幅，四张）与 `docs/assets/dsh-finops-suite-flow-v5-{light,dark}.svg`（1100×660 结构图，矢量，五语共用），旧版单图 `dsh-finops-suite-flow.svg` 保留不动，脚本可重复执行。

五语 README：`README.md` 是中文源，`README-en.md` / `README-es.md` / `README-pt.md` / `README-hi.md` 同步。

当前版本：`0.2.5`（与 `package.json` 一致）。2026-12-18 本地验证：`node --test test/suite.test.mjs` 14 项通过，`node scripts/gate.mjs` 12 项检查通过，quickstart 金标与当前版本一致；fin-close 第五件 pin/脚本见 [FIN-CLOSE.md](FIN-CLOSE.md)。历史本地验证（2026-11-02）：当时 8 项测试通过；2026-12-13 已按当前依赖重新生成金标，检查恢复通过。

Topics：`dsh`, `dsh-plugin`, `deepseek-harness`, `deepseek`, `cordis`, `dsh-bundle`, `perrylink`, `suite`, `finance`

## 家族与致谢

本项目是 [PerryLink](https://github.com/PerryLink) 维护的 DeepSeek Harness 插件家族成员（全部 Apache-2.0）。如果这个套件帮到了你，**给个 star**——它不解锁任何功能，但会让下一个人更容易找到它。

- [dsh-einvoice](https://github.com/PerryLink/dsh-einvoice) —— 电子发票成员。
- [dsh-bankrec](https://github.com/PerryLink/dsh-bankrec) —— 银行对账成员。
- [dsh-ap-three-way](https://github.com/PerryLink/dsh-ap-three-way) —— 三单匹配成员。
- [dsh-travel-recon](https://github.com/PerryLink/dsh-travel-recon) —— 差旅对账成员。
- [@PerryLink](https://github.com/PerryLink) —— 创建者与维护者：套件契约、版本钉死、离线 quickstart、验收行与五语文档。

<details>
<summary>DSH 领域插件家族（15 个包 + 2 个 suite）</summary>

| Package | npm |
|---|---|
| **[dsh-einvoice](https://github.com/PerryLink/dsh-einvoice)** | [npm](https://www.npmjs.com/package/dsh-einvoice) |
| **[dsh-docx-redline](https://github.com/PerryLink/dsh-docx-redline)** | [npm](https://www.npmjs.com/package/dsh-docx-redline) |
| **[dsh-policy-ledger](https://github.com/PerryLink/dsh-policy-ledger)** | [npm](https://www.npmjs.com/package/dsh-policy-ledger) |
| **[dsh-ghg](https://github.com/PerryLink/dsh-ghg)** | [npm](https://www.npmjs.com/package/dsh-ghg) |
| **[dsh-bankrec](https://github.com/PerryLink/dsh-bankrec)** | [npm](https://www.npmjs.com/package/dsh-bankrec) |
| **[dsh-ap-three-way](https://github.com/PerryLink/dsh-ap-three-way)** | [npm](https://www.npmjs.com/package/dsh-ap-three-way) |
| **[dsh-ifc-qto](https://github.com/PerryLink/dsh-ifc-qto)** | [npm](https://www.npmjs.com/package/dsh-ifc-qto) |
| **[dsh-qms-capa](https://github.com/PerryLink/dsh-qms-capa)** | [npm](https://www.npmjs.com/package/dsh-qms-capa) |
| **[dsh-legal-intake](https://github.com/PerryLink/dsh-legal-intake)** | [npm](https://www.npmjs.com/package/dsh-legal-intake) |
| **[dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause)** | [npm](https://www.npmjs.com/package/dsh-legal-clause) |
| **[dsh-freight-audit](https://github.com/PerryLink/dsh-freight-audit)** | [npm](https://www.npmjs.com/package/dsh-freight-audit) |
| **[dsh-hs-candidate](https://github.com/PerryLink/dsh-hs-candidate)** | [npm](https://www.npmjs.com/package/dsh-hs-candidate) |
| **[dsh-travel-recon](https://github.com/PerryLink/dsh-travel-recon)** | [npm](https://www.npmjs.com/package/dsh-travel-recon) |
| **[dsh-pim-lint](https://github.com/PerryLink/dsh-pim-lint)** | [npm](https://www.npmjs.com/package/dsh-pim-lint) |
| **[dsh-eval-pack](https://github.com/PerryLink/dsh-eval-pack)** | [npm](https://www.npmjs.com/package/dsh-eval-pack) |
| **[dsh-finops-suite](https://github.com/PerryLink/dsh-finops-suite)** | [npm](https://www.npmjs.com/package/dsh-finops-suite) |
| **[dsh-contract-suite](https://github.com/PerryLink/dsh-contract-suite)** | [npm](https://www.npmjs.com/package/dsh-contract-suite) |

</details>

<details>
<summary>主线家族 — 87 个当前安装 spec</summary>

| Package | npm |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** | [npm](https://www.npmjs.com/package/dsh-aqua-input-check) |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** | [npm](https://www.npmjs.com/package/dsh-archive-check) |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** | [npm](https://www.npmjs.com/package/dsh-bid-ca-precheck) |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** | [npm](https://www.npmjs.com/package/dsh-bid-qual-check) |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** | [npm](https://www.npmjs.com/package/dsh-contract-stance) |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** | [npm](https://www.npmjs.com/package/dsh-customs-doc-check) |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** | [npm](https://www.npmjs.com/package/dsh-demurrage-ledger) |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** | [npm](https://www.npmjs.com/package/dsh-drill-script-check) |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** | [npm](https://www.npmjs.com/package/dsh-eia-guide-check) |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** | [npm](https://www.npmjs.com/package/dsh-emergency-plan) |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** | [npm](https://www.npmjs.com/package/dsh-essay-rubric-check) |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** | [npm](https://www.npmjs.com/package/dsh-evidence-check) |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** | [npm](https://www.npmjs.com/package/dsh-export-ctl-check) |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** | [npm](https://www.npmjs.com/package/dsh-fmea-table-check) |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** | [npm](https://www.npmjs.com/package/dsh-forecast-penalty) |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** | [npm](https://www.npmjs.com/package/dsh-gongwen-flow-check) |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** | [npm](https://www.npmjs.com/package/dsh-gongwen-word-check) |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** | [npm](https://www.npmjs.com/package/dsh-guard-plan-qc) |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** | [npm](https://www.npmjs.com/package/dsh-hazchem-check) |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** | [npm](https://www.npmjs.com/package/dsh-hazplan-check) |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** | [npm](https://www.npmjs.com/package/dsh-hidden-risk-map) |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** | [npm](https://www.npmjs.com/package/dsh-hs-classify) |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** | [npm](https://www.npmjs.com/package/dsh-icd-rule-check) |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** | [npm](https://www.npmjs.com/package/dsh-lawcite-adapter) |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** | [npm](https://www.npmjs.com/package/dsh-lc-doc-check) |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** | [npm](https://www.npmjs.com/package/dsh-learning-gap-check) |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** | [npm](https://www.npmjs.com/package/dsh-medrec-qc) |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** | [npm](https://www.npmjs.com/package/dsh-nsfc-form-check) |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** | [npm](https://www.npmjs.com/package/dsh-nurse-record-check) |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** | [npm](https://www.npmjs.com/package/dsh-origin-rvc-check) |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** | [npm](https://www.npmjs.com/package/dsh-ota-review-check) |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** | [npm](https://www.npmjs.com/package/dsh-paper-doc-adapter) |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** | [npm](https://www.npmjs.com/package/dsh-permit-report-check) |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** | [npm](https://www.npmjs.com/package/dsh-pipeline-check) |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** | [npm](https://www.npmjs.com/package/dsh-pleading-draft) |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** | [npm](https://www.npmjs.com/package/dsh-policy-brief-draft) |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** | [npm](https://www.npmjs.com/package/dsh-power-loss-split) |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** | [npm](https://www.npmjs.com/package/dsh-power-ticket-check) |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** | [npm](https://www.npmjs.com/package/dsh-ppap-check) |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** | [npm](https://www.npmjs.com/package/dsh-protest-deadline) |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** | [npm](https://www.npmjs.com/package/dsh-railway-window) |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** | [npm](https://www.npmjs.com/package/dsh-repair-order-qc) |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** | [npm](https://www.npmjs.com/package/dsh-review-reply-check) |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** | [npm](https://www.npmjs.com/package/dsh-rulefile-check) |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** | [npm](https://www.npmjs.com/package/dsh-safety-brief-check) |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** | [npm](https://www.npmjs.com/package/dsh-site-log-check) |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** | [npm](https://www.npmjs.com/package/dsh-soe-decision-check) |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** | [npm](https://www.npmjs.com/package/dsh-soilwater-check) |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** | [npm](https://www.npmjs.com/package/dsh-sop-sync-check) |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** | [npm](https://www.npmjs.com/package/dsh-spc-gbt-adapter) |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** | [npm](https://www.npmjs.com/package/dsh-tender-extract) |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** | [npm](https://www.npmjs.com/package/dsh-tender-matrix) |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** | [npm](https://www.npmjs.com/package/dsh-warranty-calc) |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** | [npm](https://www.npmjs.com/package/dsh-auto-review) |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | [npm](https://www.npmjs.com/package/dsh-autotier) |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | [npm](https://www.npmjs.com/package/dsh-budget) |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | [npm](https://www.npmjs.com/package/dsh-cert-mcp) |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** | [npm](https://www.npmjs.com/package/dsh-checkpoint-rewind) |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | [npm](https://www.npmjs.com/package/dsh-claude-move) |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** | [npm](https://www.npmjs.com/package/dsh-click) |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** | [npm](https://www.npmjs.com/package/dsh-composer-history) |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | [npm](https://www.npmjs.com/package/dsh-data-quality) |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | [npm](https://www.npmjs.com/package/dsh-defend) |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** | [npm](https://www.npmjs.com/package/dsh-doublecheck) |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | [npm](https://www.npmjs.com/package/dsh-draw) |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** | [npm](https://www.npmjs.com/package/dsh-fast) |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** | [npm](https://www.npmjs.com/package/dsh-fund-research) |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** | [npm](https://www.npmjs.com/package/dsh-industry-research) |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** | [npm](https://www.npmjs.com/package/dsh-laya) |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** | [npm](https://www.npmjs.com/package/dsh-library) |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** | [npm](https://www.npmjs.com/package/dsh-local-ai) |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** | [npm](https://www.npmjs.com/package/dsh-lsp-actions) |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** | [npm](https://www.npmjs.com/package/dsh-mask) |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** | [npm](https://www.npmjs.com/package/dsh-mcp-panel) |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | [npm](https://www.npmjs.com/package/dsh-memento) |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** | [npm](https://www.npmjs.com/package/dsh-observe) |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** | [npm](https://www.npmjs.com/package/dsh-output-styles) |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** | [npm](https://www.npmjs.com/package/dsh-permission-rules) |
| **[dsh-plugin-guide](https://github.com/PerryLink/dsh-plugin-guide)** | [npm](https://www.npmjs.com/package/dsh-plugin-guide) |
| **[dsh-plugin-upgrade](https://github.com/PerryLink/dsh-plugin-upgrade)** | [npm](https://www.npmjs.com/package/dsh-plugin-upgrade) |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | [npm](https://www.npmjs.com/package/dsh-reach) |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** | [npm](https://www.npmjs.com/package/dsh-research-report) |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | [npm](https://www.npmjs.com/package/dsh-score) |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** | [npm](https://www.npmjs.com/package/dsh-session-sync) |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** | [npm](https://www.npmjs.com/package/dsh-talk) |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** | [npm](https://www.npmjs.com/package/dsh-test-drive) |
| **[dsh-translate](https://github.com/PerryLink/dsh-translate)** | [npm](https://www.npmjs.com/package/dsh-translate) |

</details>

## License

[LICENSE](LICENSE)（Apache License 2.0）© 2026 dsh-finops-suite contributors

<p align="center"><sub>Apache-2.0 · 社区套件，与 DeepSeek 无关。</sub></p>
