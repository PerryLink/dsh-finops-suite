# 财务运营套件（`dsh-finops-suite`）

**一条命令装齐并版本锁定财务运营四件套（电子发票、银行对账、应付三单匹配、差旅对账），并附可选第五件三表勾稽安装脚本。**

## 解决什么问题

- **财务插件逐个装配繁琐、版本易漂移**：通过 `package.json#dependencies` 与 `cordis.patch.yml` 将 `dsh-einvoice`、`dsh-bankrec`、`dsh-ap-three-way` 与 `dsh-travel-recon` 锁定在一组经验证的兼容版本，检测到漂移即报 `E_SUITE_VERSION_MISMATCH`。
- **装配清单缺少离线核对**：随包提供纯离线快速自检（`node samples/quickstart/run.mjs --check`），双向核对 `cordis.patch.yml` 与 `dependencies` 4/4 解析状态。
- **成员独立可维护**：卸载套件仅移除套件行，已安装的 4 个成员插件保持独立可用，按需逐个保留或移除。

## 锁定成员与可选扩展

- `dsh-einvoice`（`0.3.2`）：离线 `.ofd` / `.xml` 电子发票入库、查重与归档校验。
- `dsh-bankrec`（`0.2.2`）：银行流水与总账 1:1 对账匹配。
- `dsh-ap-three-way`（`0.2.3`）：采购单、收货单与应付发票三单匹配。
- `dsh-travel-recon`（`0.2.2`）：差旅订单、发票与企业卡流水三单核对。
- 可选第五件：`install-fin-close.sh` / `install-fin-close.ps1` 从 `fin-close.json` 固定 GitHub commit 追加 `dsh-fin-statement`（三表勾稽）。

## 快速安装

```sh
dsh plugin --profile <profile> add dsh-finops-suite
```

安装后可执行离线自检：

```sh
node samples/quickstart/run.mjs --check
```

## 安全边界与已知限制

- **纯安装型套件（零工具面）**：套件本身不注册工具、命令、UI 或配置键，不读业务单据、不写磁盘、不联网也不调用模型；实际财务核对由 4 个成员插件的本地工具执行。
- **成组升级约束**：单独升级某个成员包会触发 `E_SUITE_VERSION_MISMATCH`，升级请等待套件发布新的锁定版本。
- **第五件非 npm 依赖**：`dsh-fin-statement` 通过独立脚本安装，不写入 `dependencies`（避免 pnpm 12 `blockExoticSubdeps` 阻断）。
