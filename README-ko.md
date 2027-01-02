# dsh-finops-suite

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DeepSeek Harness(DSH)용 설치 전용 재무 운영 4종 번들입니다. 한 줄 명령으로 `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way`, `dsh-travel-recon`을 정확한 고정 버전으로 함께 설치하며, 선택적으로 5번째 `dsh-fin-statement` 설치 스크립트를 제공합니다.

![dsh-finops-suite 도구 카드](docs/assets/dsh-finops-suite-tool-card-2026-12-13.png)

## 개요

`dsh-finops-suite`는 `package.json#dependencies`에 4개의 핵심 재무 플러그인 버전을 고정하고 `cordis.patch.yml`을 통해 한 번에 프로파일에 등록합니다. 번들 자체는 도구, 명령, UI 슬롯, 설정 키를 등록하지 않으며 문서 읽기·네트워크 호출·모델 호출을 수행하지 않습니다.

## 빠른 시작

1. DSH 프로파일에 4종 번들 설치:

```bash
dsh plugin --profile <profile> add dsh-finops-suite
```

2. 오프라인 4/4 멤버 해석 자가 점검 실행:

```bash
node samples/quickstart/run.mjs --check
```

3. 선택적으로 5번째 `dsh-fin-statement`(`fin-close.json` 고정 커밋) 추가 설치:

```bash
./install-fin-close.sh --profile <profile>
# Windows PowerShell
./install-fin-close.ps1 -Profile <profile>
```

![dsh-finops-suite 빠른 시작 출력](docs/assets/quickstart.png)

## 핵심 기능

- **원커맨드 4종 설치**: `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way`, `dsh-travel-recon` 일괄 설치.
- **정확한 버전 고정**: 버전 드리프트 감지 시 `E_SUITE_VERSION_MISMATCH` 발생.
- **매니페스트·패치 양방향 대조**: `cordis.patch.yml`과 `dependencies` 불일치 시 `E_SUITE_PATCH_MISMATCH` 보고.
- **완전 오프라인 자가 점검**: `node samples/quickstart/run.mjs`로 로컬 파일만으로 4/4 해석 검증.
- **독립적인 멤버 수명 주기**: 스위트 제거 시 번들 행만 제거되며 설치된 멤버 플러그인은 유지됩니다.

## 동작 방식

![dsh-finops-suite 워크플로 다이어그램](docs/assets/dsh-finops-suite-flow-v5-light.svg)

설치 시 DSH가 고정된 4개 의존성을 해석하고 `cordis.patch.yml`을 적용합니다. 자가 점검 스크립트는 매니페스트 가독성(`E_SUITE_MANIFEST_MISSING`), 패치-의존성 일치(`E_SUITE_PATCH_MISMATCH`), 버전 고정(`E_SUITE_VERSION_MISMATCH`)을 순서대로 검증합니다.

## 명령, 도구 및 UI

번들 자체는 도구, 명령, Web UI를 등록하지 않습니다. 고정된 멤버 목록:

| 멤버 플러그인 | 고정 버전 | 핵심 역할 |
| --- | --- | --- |
| `dsh-einvoice` | `0.3.2` | 오프라인 `.ofd` / `.xml` 전자세금계산서 수집·파싱·아카이빙 |
| `dsh-bankrec` | `0.2.2` | 은행 거래내역과 총계정원장 대사 |
| `dsh-ap-three-way` | `0.2.3` | 발주서·입고서·송장 3자 대사 |
| `dsh-travel-recon` | `0.2.2` | 출장 신청·일정·정산 3자 대사 |

자세한 조립 정보는 [docs/configuration.md](docs/configuration.md)를 참조하세요.

## 설정

본 번들은 Schemastery `Config` 키나 런타임 환경 변수를 정의하지 않습니다. 각 멤버 플러그인 README 및 [docs/configuration.md](docs/configuration.md)를 참조하세요.

## 보안 경계, 권한 및 알려진 제한

- **제로 도구 표면 및 오프라인 자가 점검**: 업무 문서를 읽지 않으며 파일 쓰기·네트워크·모델 호출이 전혀 없습니다.
- **세트 단위 업그레이드**: 개별 멤버만 업그레이드하면 `E_SUITE_VERSION_MISMATCH`가 발생합니다.
- **5번째 구성요소 분리 설치**: pnpm 12의 `blockExoticSubdeps` 차단을 피하기 위해 `dsh-fin-statement`는 별도 스크립트로 설치합니다.

## 호환성

Node `^24.22.3 || >=26.13.1` | DSH `>=0.4.0-rc.1 <0.5.0-0` | License: Apache-2.0 (순수 ESM, 빌드 불필요, 상세: [docs/compatibility.md](docs/compatibility.md)).

## 확장 및 고급 활용

- `install-fin-close.sh` / `install-fin-close.ps1`로 `dsh-fin-statement`를 추가하고 `dsh-finclose-workbench`, `dsh-fin-sources`와 함께 구성할 수 있습니다.
- npm, GitHub, 로컬 tarball(`pnpm pack`) 설치 채널을 지원합니다.

## FAQ

- **`dsh-finops-suite`를 제거하면 4개 멤버도 삭제되나요?** 아니요, 번들 항목만 제거됩니다.
- **왜 `dsh-fin-statement`를 `dependencies`에 넣지 않나요?** pnpm 12의 `blockExoticSubdeps`가 npm 패키지 내 git 하위 의존성을 차단하기 때문입니다.
- **스위트 자체가 송장이나 은행 명세서를 처리할 수 있나요?** 아니요, 각 멤버 플러그인의 도구를 사용하세요.

## 생태계 및 상호운용성

PerryLink DSH 재무 운영 플러그인의 원커맨드 배포 번들입니다. 전체 플러그인 목록은 [docs/family.md](docs/family.md)를 참조하세요.

## 개발 및 라이선스

```bash
npm test
npm run check
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다. 커뮤니티 번들이며 DeepSeek 공식과 무관합니다.
