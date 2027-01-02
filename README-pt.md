# dsh-finops-suite

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Pacote somente de instalação de operações financeiras para DeepSeek Harness (DSH). Instala e fixa versões de `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way` e `dsh-travel-recon` em um único comando, com scripts opcionais para adicionar `dsh-fin-statement` a partir de um commit fixado no GitHub.

![dsh-finops-suite tool card](docs/assets/dsh-finops-suite-tool-card-2026-12-13.png)

## Visão geral

`dsh-finops-suite` fixa quatro plugins financeiros centrais em `package.json#dependencies` e insere todas as quatro linhas no seu perfil DSH via `cordis.patch.yml`. Como pacote somente de instalação, a suíte expõe zero ferramentas, comandos, slots de UI ou chaves de configuração — sem ler documentos, fazer chamadas de rede ou invocar modelos; todo trabalho operacional roda nos plugins membros.

## Início rápido

1. Instale o pacote de 4 plugins no seu perfil DSH:

```bash
dsh plugin --profile <profile> add dsh-finops-suite
```

2. Verifique o registro no perfil e execute a autoverificação offline de resolução 4/4 dos membros:

```bash
dsh --profile <profile> --dump-config | grep dsh-finops-suite
# Windows PowerShell
dsh --profile <profile> --dump-config | Select-String dsh-finops-suite
node samples/quickstart/run.mjs --check
```

3. Opcionalmente instale o 5º componente (`dsh-fin-statement`, fixado em `fin-close.json`):

```bash
./install-fin-close.sh --profile <profile>
# Windows PowerShell
./install-fin-close.ps1 -Profile <profile>
```

![dsh-finops-suite quickstart output](docs/assets/quickstart.png)

## Recursos principais

- **Instalação em um comando**: Instala `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way` e `dsh-travel-recon` juntos.
- **Fixação exata de versão**: Trava todos os quatro membros em `package.json#dependencies` e falha explicitamente com `E_SUITE_VERSION_MISMATCH` em caso de desvio.
- **Checagem cruzada de manifesto e patch**: Verifica alinhamento 1 para 1 entre linhas de `cordis.patch.yml` e `dependencies` (`E_SUITE_PATCH_MISMATCH` em divergências ou duplicatas).
- **Autoverificação offline de início rápido**: `node samples/quickstart/run.mjs` lê apenas os sintéticos `profile.json`, `package.json` e `cordis.patch.yml` para verificar resolução 4/4 com `--json` e comparação padrão `--check`.
- **Ciclo de vida independente dos membros**: Desinstalar a suíte remove apenas a entrada do pacote mantendo os plugins membros intactos.

## Como funciona

![dsh-finops-suite workflow diagram](docs/assets/dsh-finops-suite-flow-v5-light.svg)

Durante a instalação, o DSH resolve as quatro dependências fixadas e aplica `cordis.patch.yml`. A autoverificação offline valida legibilidade do manifesto (`E_SUITE_MANIFEST_MISSING`), paridade patch-dependência (`E_SUITE_PATCH_MISMATCH`) e versões exatas (`E_SUITE_VERSION_MISMATCH`), confirmando 4/4 membros resolvidos com zero rede, zero gravação em disco e zero ferramentas em nível de suíte.

## Comandos, ferramentas e interface

A suíte em si **não** registra ferramentas, comandos ou Web UI (a captura acima mostra saída real do membro `dsh-travel-recon`). Membros fixados do pacote:

| Plugin membro | Versão fixada | Papel |
| --- | --- | --- |
| `dsh-einvoice` | `0.3.2` | Ingestão, análise e arquivamento offline de faturas eletrônicas `.ofd` / `.xml` |
| `dsh-bankrec` | `0.2.2` | Conciliação entre extrato bancário e razão geral |
| `dsh-ap-three-way` | `0.2.3` | Conciliação tripla de pedido de compra, recebimento e fatura |
| `dsh-travel-recon` | `0.2.2` | Conciliação de solicitação de viagem, itinerário e reembolso |

Veja [docs/configuration.md](docs/configuration.md) para o `cordis.patch.yml` completo, scripts do 5º componente opcional e códigos de erro.

## Configuração

Este pacote não define chaves Schemastery `Config` nem variáveis de ambiente de runtime. Configure cada plugin membro conforme seu próprio README; veja [docs/configuration.md](docs/configuration.md) para detalhes de montagem do pacote.

## Limites de segurança, permissões e limitações conhecidas

- **Superfície zero de ferramentas e autoverificação offline**: Não lê documentos de clientes, grava zero arquivos e faz zero chamadas de rede ou a modelos.
- **Atualização como conjunto travado**: Atualizar um único membro separadamente dispara `E_SUITE_VERSION_MISMATCH`; aguarde uma nova versão fixada da suíte para atualizar os membros juntos.
- **5º componente opcional**: `dsh-fin-statement` é instalado por scripts separados a partir de um commit fixado no GitHub em vez de `dependencies` npm (evitando `ERR_PNPM_EXOTIC_SUBDEP` no pnpm 12); `DIAGNOSTIC.md` é apenas um modelo piloto sem dados de clientes.

## Compatibilidade

<!-- automd:compat -->
Node >=24.9.0 <25 | DSH >=0.4.0-rc.1 <0.5.0-0 | License: Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **5,534** (2026-10-31 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-finops-suite); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

ESM puro sem etapa de build; depende dos quatro pacotes membros com versão exata listados acima.

## Extensões e uso avançado

- **Pilha de fechamento mensal de 5 plugins**: Execute `install-fin-close.sh` / `install-fin-close.ps1` para adicionar `dsh-fin-statement`, e combine com `dsh-finclose-workbench` e `dsh-fin-sources`.
- **Múltiplos canais de instalação**: Suporta npm, GitHub (`github:PerryLink/dsh-finops-suite`), tarball local (`pnpm pack`) e `dsh1024`.

## Perguntas frequentes

**Desinstalar `dsh-finops-suite` remove os quatro plugins membros?**
Não. Remover a suíte remove apenas a entrada da suíte; desinstale cada pacote membro separadamente se não precisar mais dele.

**Por que `dsh-fin-statement` não está em `dependencies`?**
O pnpm 12 habilita `blockExoticSubdeps` por padrão, bloqueando subdependências git dentro de pacotes npm (`ERR_PNPM_EXOTIC_SUBDEP`). Scripts de instalação independentes mantêm o pacote npm instalável sem erros.

**A suíte pode processar diretamente minhas faturas ou extratos bancários?**
Não. A suíte apenas instala e fixa os pacotes membros; use as ferramentas de cada plugin membro para a conciliação real.

## Ecossistema e interoperabilidade

`dsh-finops-suite` é o pacote de distribuição em um comando da suíte de operações financeiras DSH da PerryLink, trabalhando junto com `dsh-fin-statement`, `dsh-finclose-workbench`, `dsh-fin-sources` e `dsh-deliverables`. Veja [docs/family.md](docs/family.md) para o catálogo completo.

## Desenvolvimento e licença

```bash
npm test
npm run check
```

Distribuído sob a licença [Apache-2.0](LICENSE). Pacote comunitário, não afiliado à DeepSeek.

<!-- automd:footer -->
