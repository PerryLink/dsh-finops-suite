# dsh-finops-suite 配置、成员锁版本与错误码参考

## 插件配置项

本套件为纯安装型 bundle（install-only bundle），不定义 Schemastery `Config` 配置项，不注册工具、命令、UI 插槽或 HTTP 路由。各成员插件自身的配置键与环境变量请分别参阅对应成员仓库的文档。

## 成员装配与版本锁定

`package.json#dependencies` 与 `cordis.patch.yml` 双向对齐以下 4 个核心成员：

| 成员插件 | 锁定版本（`package.json`） | 职责 |
| --- | --- | --- |
| `dsh-einvoice` | `0.3.2` | 电子发票（`.ofd` / `.xml`）归档与解析 |
| `dsh-bankrec` | `0.2.2` | 银行流水与总账对账 |
| `dsh-ap-three-way` | `0.2.3` | 应付采购单 / 收货单 / 发票三单匹配 |
| `dsh-travel-recon` | `0.2.2` | 差旅申请、行程单与报销三单核对 |

`cordis.patch.yml` 装配内容：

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

## 可选第五件（`dsh-fin-statement`）

第五件三表勾稽插件 `dsh-fin-statement` 记录于 `fin-close.json`（固定 GitHub commit），**不**包含在 `package.json#dependencies` 中（避免 pnpm 12 `blockExoticSubdeps` 拒绝 git 子依赖）。如需 5 件套，运行随包脚本：

```bash
./install-fin-close.sh --profile <profile>
# Windows PowerShell
./install-fin-close.ps1 -Profile <profile>
```

## 离线自检与错误码

```bash
node samples/quickstart/run.mjs          # 人类可读成员解析输出
node samples/quickstart/run.mjs --json   # 机器可读 JSON
node samples/quickstart/run.mjs --check  # 与 samples/quickstart/expected/result.json 金标比对
```

| 错误码 | 触发原因 | 处理建议 |
| --- | --- | --- |
| `E_SUITE_MANIFEST_MISSING` | `package.json` 或 `cordis.patch.yml` 缺失/非法 JSON | 在包根目录重新执行或重装套件 |
| `E_SUITE_PATCH_MISMATCH` | `cordis.patch.yml` 插入行与 `dependencies` 数量、名称不一致或存在重复 `id` | 对齐两处成员清单后重装 |
| `E_SUITE_VERSION_MISMATCH` | `node_modules` 或 profile 中成员版本与套件锁定版本不一致 | 清理 profile 的 `node_modules` 后重装套件，勿单独升级成员 |
