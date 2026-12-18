# 故障排查 — dsh-finops-suite

每条按「症状 / 原因 / 动作」写。报错原文的格式是 `<一句人话>（E_XXX）｜下一步：<一个动作>`；把 `E_XXX` 和那一行一起发到 issue 即可定位。不要把真实发票、流水或客户数据贴进 issue。

## 1. 装完少一个成员（E_SUITE_PATCH_MISMATCH）

- **症状**：`cordis.patch.yml 与 dependencies 不一致（dependencies 有但 patch 没有：dsh-xxx）（E_SUITE_PATCH_MISMATCH）｜下一步：让两处成员列表完全一致后重新打包发布`
- **原因**：升级时只改了 `package.json` 的 `dependencies`，忘了在 `cordis.patch.yml` 增加对应的 `id` / `name` 行；或者删成员时只删了一处。
- **动作**：在本包根目录跑 `node samples/quickstart/run.mjs`，按报错里列出的差异把 `cordis.patch.yml` 与 `dependencies` 对齐，重新打包后再安装。

## 2. 套件清单读不出来（E_SUITE_MANIFEST_MISSING）

- **症状**：`找不到套件清单 package.json（E_SUITE_MANIFEST_MISSING）｜下一步：在套件包根目录运行命令，或重新安装套件`
- **原因**：命令跑在了错误目录；tarball 解压不完整，`cordis.patch.yml` 或 `samples/` 没进包；`package.json` 被手工改坏成非法 JSON。
- **动作**：回到解压后的套件根目录（能看到 `package.json` 和 `cordis.patch.yml`）再跑；仍失败就删掉该 profile 下的套件目录，重新执行 `dsh plugin --profile <profile> add dsh-finops-suite`。

## 3. 成员版本对不上（E_SUITE_VERSION_MISMATCH）

- **症状**：`成员 dsh-einvoice 已安装 0.2.0-alpha.12，套件固定 0.2.0-alpha.11（E_SUITE_VERSION_MISMATCH）｜下一步：删除 node_modules 后重新安装套件，不要单独升级成员包`
- **原因**：在同一个 profile 里单独升级过某个成员，或 `node_modules` 里残留了旧版本；suite 承诺的是固定的一组成员版本。
- **动作**：删除该 profile 下的 `node_modules`，重新安装 suite；如果确实需要新成员版本，等套件发布新的固定版本，不要只升成员。

## 4. 第五件 `dsh-fin-statement` 装不上（`ERR_PNPM_EXOTIC_SUBDEP`）

- **症状**：安装 `dsh-finops-suite` 时 pnpm 报 `Exotic dependency "dsh-fin-statement" (resolved via git-repository) is not allowed in subdependencies when blockExoticSubdeps is enabled`（`ERR_PNPM_EXOTIC_SUBDEP`）。
- **原因**：有人把 `github:PerryLink/dsh-fin-statement#<commit>` 加进了本套件 `package.json` 的 `dependencies`。pnpm 12 默认开启 `blockExoticSubdeps`，拒绝 npm 包子依赖里的 git / tarball / 本地依赖；npm 上 `dsh-fin-statement` 仍为 404。`dsh-finops-suite` 0.2.0 起保持 4 个 npm 成员，不再把第五件放进 `dependencies`。
- **动作**：安装本套件的 4 成员 npm 包，然后**单独**用 `./install-fin-close.sh --profile <profile>`（或 `.ps1`）安装第五件；不要修改 `dependencies` 来“补”第五件。若是在定制套件，请把该 git 依赖移出 `dependencies`（可作为 profile 顶层依赖），或明确关闭 `blockExoticSubdeps` 并自行承担风险。

## 5. fin-close 脚本找不到第五件（commit / GitHub 不可达）

- **症状**：`./install-fin-close.sh --profile <profile>` 的第二条命令失败，报 `dsh-fin-statement` 的 git 依赖无法解析，或找不到 `install-fin-close.sh` / `fin-close.json`。
- **原因**：`fin-close.json` 中固定的 GitHub commit 尚未 push 到 GitHub（或仓库不可达）；或者从错误的目录运行脚本，导致读不到相邻的 `fin-close.json` / `package.json`。
- **动作**：确认 `fin-close.json#addon.spec` 中的 commit 已在 `https://github.com/PerryLink/dsh-fin-statement` 可见，并从套件包根目录（同时能看到 `package.json` 与 `fin-close.json`）运行脚本；脚本不会改 `dependencies`，第一件（4 成员 npm 套件）可独立安装。

## 还不行

```sh
node samples/quickstart/run.mjs --check     # 自带样例必须通过
node --test test/suite.test.mjs             # 14 项测试
```

仍失败时请在 <https://github.com/PerryLink/dsh-finops-suite/issues> 附上：包版本、Node 版本、最小合成输入、完整报错那一行。
