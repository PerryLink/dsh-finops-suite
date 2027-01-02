# dsh-finops-suite

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Установочный пакет финансовых операций для DeepSeek Harness (DSH). Одной командой устанавливает и фиксирует версии `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way` и `dsh-travel-recon`, а также включает опциональные скрипты для добавления `dsh-fin-statement`.

![Карточка инструмента dsh-finops-suite](docs/assets/dsh-finops-suite-tool-card-2026-12-13.png)

## Обзор

`dsh-finops-suite` фиксирует четыре ключевых финансовых плагина в `package.json#dependencies` и добавляет их строки в профиль DSH через `cordis.patch.yml`. Как чисто установочный пакет, он не регистрирует собственных инструментов, команд, UI-слотов или ключей конфигурации, не читает документы и не выполняет сетевых или модельных вызовов.

## Быстрый старт

1. Установите пакет из 4 плагинов в профиль DSH:

```bash
dsh plugin --profile <profile> add dsh-finops-suite
```

2. Выполните офлайн-самопроверку разрешения 4/4 участников:

```bash
node samples/quickstart/run.mjs --check
```

3. При необходимости добавьте 5-й компонент (`dsh-fin-statement` из `fin-close.json`):

```bash
./install-fin-close.sh --profile <profile>
# Windows PowerShell
./install-fin-close.ps1 -Profile <profile>
```

![Вывод quickstart для dsh-finops-suite](docs/assets/quickstart.png)

## Основные возможности

- **Установка одной командой**: совместная установка `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way` и `dsh-travel-recon`.
- **Точная фиксация версий**: при расхождении версий выдаётся `E_SUITE_VERSION_MISMATCH`.
- **Двусторонняя сверка манифеста и патча**: проверяет соответствие 1-к-1 между `cordis.patch.yml` и `dependencies` (`E_SUITE_PATCH_MISMATCH`).
- **Офлайн-самопроверка**: `node samples/quickstart/run.mjs` проверяет 4/4 без сети и записи на диск.
- **Независимый жизненный цикл**: удаление пакета удаляет лишь строку пакета, оставляя 4 плагина-участника.

## Как это работает

![Схема работы dsh-finops-suite](docs/assets/dsh-finops-suite-flow-v5-light.svg)

При установке DSH разрешает четыре зафиксированные зависимости и применяет `cordis.patch.yml`. Самопроверка последовательно валидирует манифест (`E_SUITE_MANIFEST_MISSING`), соответствие патча (`E_SUITE_PATCH_MISMATCH`) и версии (`E_SUITE_VERSION_MISMATCH`).

## Команды, инструменты и интерфейс

Сам пакет не регистрирует инструментов, команд и Web UI. Зафиксированные участники:

| Плагин-участник | Версия | Назначение |
| --- | --- | --- |
| `dsh-einvoice` | `0.3.2` | Офлайн-разбор и архивация электронных счетов `.ofd` / `.xml` |
| `dsh-bankrec` | `0.2.2` | Сверка банковских выписок и главной книги |
| `dsh-ap-three-way` | `0.2.3` | Трёхсторонняя сверка заказа, приёмки и счёта |
| `dsh-travel-recon` | `0.2.2` | Сверка командировочных заказов, чеков и карт |

Подробности сборки см. в [docs/configuration.md](docs/configuration.md).

## Конфигурация

Пакет не определяет ключей Schemastery `Config` и переменных окружения. Настройки каждого участника приведены в их README и в [docs/configuration.md](docs/configuration.md).

## Границы безопасности, права и ограничения

- **Нулевая поверхность инструментов и офлайн-проверка**: не читает клиентские документы, не пишет на диск, не обращается к сети и моделям.
- **Обновление комплектом**: отдельное обновление одного участника вызовет `E_SUITE_VERSION_MISMATCH`.
- **5-й компонент вне npm `dependencies`**: устанавливается отдельным скриптом во избежание блокировки pnpm 12 `blockExoticSubdeps`.

## Совместимость

Node `^24.22.3 || >=26.13.1` | DSH `>=0.4.0-rc.1 <0.5.0-0` | Лицензия: Apache-2.0. Чистый ESM без этапа сборки; см. [docs/compatibility.md](docs/compatibility.md).

## Расширения и дополнительные возможности

- Добавьте `dsh-fin-statement` через `install-fin-close.sh` / `install-fin-close.ps1` и сочетайте с `dsh-finclose-workbench` и `dsh-fin-sources`.
- Поддерживаются npm, GitHub и локальные архивы (`pnpm pack`).

## FAQ

- **Удалит ли удаление `dsh-finops-suite` четыре плагина-участника?** Нет, удаляется только запись самого пакета.
- **Почему `dsh-fin-statement` не указан в `dependencies`?** pnpm 12 по умолчанию блокирует git-подзависимости внутри npm-пакетов (`ERR_PNPM_EXOTIC_SUBDEP`).
- **Может ли сам пакет обрабатывать счета или выписки?** Нет, используйте инструменты плагинов-участников.

## Экосистема и совместимость

Единая точка установки финансовых плагинов PerryLink для DSH — полный каталог см. в [docs/family.md](docs/family.md).

## Разработка и лицензия

```bash
npm test
npm run check
```

Выпущено под лицензией [Apache-2.0](LICENSE). Пакет сообщества, не аффилирован с DeepSeek.
