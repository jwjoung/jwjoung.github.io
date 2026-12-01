# blog

개인 기술 블로그. 현업 노트(MSP, 클라우드 운영 플랫폼), AX, AI 기초 CS.

## 쓰기

```bash
npm install
npm run new -- <template> <slug>   # drafts/<slug>.md 생성
npm run dev                         # http://localhost:4321, drafts/ 포함 미리보기
```

템플릿(`templates/`): `lesson` 배운 점, `incident-retro` 장애 회고, `case-study` 마이그레이션·비용 사례, `ax-experiment` AX 도입기, `concept` AI 기초 CS, `til`.

발행 전에 [docs/publishing.md](docs/publishing.md)를 확인하고 `drafts/`에서 `src/content/posts/`로 옮긴다.

## 구조

| 경로 | 내용 |
|---|---|
| `src/content/posts/` | 공개 글 (git에 올라감) |
| `drafts/` | 작성 중인 글 (git에서 빠짐, `npm run dev`에서만 보임) |
| `templates/` | 글 유형별 템플릿 |
| `src/site.config.ts` | 블로그 이름, 소개, 주제, giscus 설정 |
| `scripts/check-sensitive.mjs` | 계정 ID, 키, 이메일, 회사·고객사 이름 검사 |
| `docs/` | [콘텐츠 로드맵](docs/content-roadmap.md), [발행 체크리스트](docs/publishing.md), [호스팅과 도메인](docs/hosting.md) |
| `reports/`, `research_notes/` | 기술 블로그 트렌드 리서치 (2026-11) |

## 배포

`main`에 push하면 GitHub Pages로 배포한다. 호스팅을 바꿀 때는 `SITE_URL`, `BASE_PATH` 환경 변수와 배포 단계만 바꾼다. 자세한 내용은 [docs/hosting.md](docs/hosting.md).

## 글 머리에 쓰는 값

```yaml
title: ''
description: ''        # 누가 읽으면 좋고 무엇을 얻는지
pubDate: 2026-12-01
pillar: field-notes    # field-notes | ax | ai-cs | til
tags: []
series: ''             # 선택
seriesOrder: 1         # 선택
env: ''                # 검증 환경과 날짜
ai: ''                 # 이 글에서 AI를 쓴 곳
draft: true
```

수식은 `$$...$$`로 감싼다. `$` 하나는 셸 변수로 남는다.
