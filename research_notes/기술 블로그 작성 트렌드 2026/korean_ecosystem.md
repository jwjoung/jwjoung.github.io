# 한국 기술 블로그 생태계 (2025–2026): 플랫폼, 커뮤니티, 기업 블로그, 글쓰기 문화, 검색

> 조사 기준일: 2026-11-30. 범위는 한국에 한정한다(글로벌 플랫폼, 글로벌 AI 검색/SEO는 다른 리서처가 맡음).
> 2025년 이전 자료는 **[배경]**으로 표시했다. 출처 대부분이 2차 기사, 커뮤니티 위키, 개인 블로그라서 신뢰도를 항목마다 적었다.

---

## 1. 개인 블로그 플랫폼 현황 (velog, Tistory, Naver Blog, Brunch, 자체 호스팅, Medium/Substack)

### Takeaway
개발자들이 가장 흔히 밟는 경로는 여전히 "velog로 시작해서 GitHub Pages나 자체 도메인(Gatsby/Astro/Next.js)으로 옮기는" 것이다. Tistory는 2025–2026년에 수익화 제한, 다음(Daum) 법인 이관, 동영상 기능 폐지가 겹치며 장기 거점으로서 안정성이 떨어졌다. Naver Blog는 일반 사용자 쪽에서 오히려 커졌고 AI 브리핑 인용에서 압도적으로 유리하지만, 개발자 독자층과의 연결은 약하다(근거 수준: 추론).

### Cited Findings

**Tistory (카카오 → 주식회사 다음)**
- 2025-04-30 수익화 운영정책 공지가 나왔다. UX를 이유로 앵커 광고와 오퍼월 광고를 금지했고, 2025-06-01부터는 이를 계속 쓰는 블로그에 접근 제한 같은 제재를 건다. 블로거 수익 감소라는 비판이 나왔다 — [나무위키 티스토리 (2026-06-20 수정본)](https://namu.moe/w/%ED%8B%B0%EC%8A%A4%ED%86%A0%EB%A6%AC)
- 다수의 애드센스 가이드 블로그도 2025-06-01 앵커·오퍼월 광고 제한을 같은 내용으로 안내한다. 해제 조건은 광고 OFF, HTML 코드 제거, 고객센터 요청이다 — [adsensefarm.kr](https://adsensefarm.kr/?p=81247), [foxcg.com](https://foxcg.com/tistory-adsense-tips/)
- 2025-05-28 '응원하기'(후원) 기능이 종료됐다. 2025-08-18에는 휴면 정책이 바뀌어, 미로그인 계정 삭제 기준이 5년에서 3년으로 줄었다 — [나무위키 티스토리](https://namu.moe/w/%ED%8B%B0%EC%8A%A4%ED%86%A0%EB%A6%AC)
- 2025-06 다음의 카카오 분사 계획이 발표됐고, 사용자 사이에서 "버려지는 것 아니냐"는 우려가 나왔다. 2025-12에는 티스토리가 주식회사 다음으로 이관됐다 — [나무위키 티스토리](https://namu.moe/w/%ED%8B%B0%EC%8A%A4%ED%86%A0%EB%A6%AC)
- 2026-01-20 동영상 업로드 기능 삭제가 공지됐다. 신규 업로드는 2026-02-23에 막혔고, 기존 영상 삭제일은 3/23에서 5/31로 연기됐다. 2026-06-01에는 재생이 차단됐고, 영상을 호스팅하던 카카오TV는 2026-06-30에 종료됐다. 티스토리는 영상을 쓴 글이 전체의 약 1%라고 밝혔다. 일괄 다운로드가 불가능하다는 비판이 있었다 — [나무위키 티스토리](https://namu.moe/w/%ED%8B%B0%EC%8A%A4%ED%86%A0%EB%A6%AC)
- 2025년에는 편집 중에도 캡차가 자주 떴고, 2026년부터는 로그인할 때도 캡차가 나온다. ChatGPT·Gemini로 만든 AI 생성 글도 2025년에 급증했다(위키 서술) — [나무위키 티스토리](https://namu.moe/w/%ED%8B%B0%EC%8A%A4%ED%86%A0%EB%A6%AC)
- **[배경]** 2023-01-03 약관이 바뀌어, 회사가 서비스 내 광고의 형태·위치·수익을 결정할 수 있게 됐다(애드센스 의존 블로거 반발). 2023-12-15에는 "게시물을 회사·계열사의 서비스 개선과 연구개발에 이용"할 수 있다는 조항이 시행됐고, AI 학습 우려가 나왔다. 2024-11-07에는 '작심삼주 오블완' 매일 쓰기 챌린지가 있었다 — [나무위키 티스토리](https://namu.moe/w/%ED%8B%B0%EC%8A%A4%ED%86%A0%EB%A6%AC); [디지털데일리 2024-11-03 "대세 된 블로그 '챌린지'…네이버 이어 카카오도 도전장"](https://www.ddaily.co.kr/page/view/2024110314344474717)
- 티스토리가 자체 AI 글쓰기 기능을 내놨다는 공식 자료는 찾지 못했다(위키에도 없음) — [나무위키 티스토리](https://namu.moe/w/%ED%8B%B0%EC%8A%A4%ED%86%A0%EB%A6%AC)

**velog**
- velopert가 1인 프로젝트로 개발했다. v1은 2018-09-26, v2는 2020-02-10에 나왔다. 백엔드·프론트엔드 모두 GitHub에 오픈소스로 공개돼 있다 — [나무위키 velog (2025-06-04 수정본)](https://namu.moe/w/velog)
- 2021년부터 광고가 붙었는데 광고 수익은 전액 velog가 갖고 작성자에게는 배분하지 않는다. 로그인한 사용자에게는 광고가 보이지 않는다. 작성자 통계는 글별 조회수 정도로 빈약하다. 특정 단어가 들어간 글은 자동 비공개되는데 필터 단어 목록은 공개하지 않는다. 구독은 팔로우와 RSS뿐이고 불편하다는 평이다 — [나무위키 velog](https://namu.moe/w/velog)
- 통계가 빈약해서 서드파티 도구가 생겼다. 개인 개발자가 만든 'Velog Dashboard v2'는 정식 릴리즈 약 2.5개월 만에 "120만 개"(수집 데이터 규모)를 모았다고 2025-05에 회고했다. 2025-08에는 "트렌드 글 메일로 받아보세요" 기능을 추가했다 — [velog @qlgks1 회고](https://velog.io/@qlgks1/velog-dashboard-v2-retrospective), [velog @qlgks1 trend](https://velog.io/@qlgks1/velog-dashboard-v2-trend)
- 요즘IT 프로덕트 밸리는 velog를 "마크다운·코드 하이라이팅으로 기술 글을 공유하는 개발자 블로그 플랫폼"으로 소개한다 — [요즘IT 프로덕트 밸리 velog](https://yozm.wishket.com/magazine/product-valley/products/velog/)
- 우아한테크코스 뉴스레터 5호(2025-06-05)는 velog를 "진입 장벽이 가장 낮은 플랫폼"으로 보고, 첫 글은 velog에서 쓰고 나중에 Tistory나 GitHub Pages로 옮기라고 권한다. GitHub 블로그는 "Git에 익숙하고 블로그를 하나의 프로젝트처럼 관리하고 싶은 사람"에게 맞는다고 평가했다 — [우테코 뉴스레터 5호 (maily)](https://maily.so/wooteco.newsletter/posts/xyowm832z28)
- velog 운영 주체의 2025–2026 공식 공지(기능 개편, 운영사 변경 등)는 찾지 못했다(아래 Gaps).

**이탈·이전 사례 (자체 호스팅으로 이동)**
- 2025-12: velog를 떠나 Gatsby 기반 개인 블로그(GitHub 저장소 운영)로 이전 — [velog @k_gu_wae123 "new blog"](https://velog.io/@k_gu_wae123/new-blog)
- 2025-01: Tistory를 접고 GitHub Pages로 이사한 이유를 정리 — [hogumachu.github.io "블로그를 이사하는 이유"](https://hogumachu.github.io/article/why-im-relocating-my-blog)
- velog의 장점으로 심플한 디자인과 마크다운을, 단점으로 방문 통계와 수익화 기능 부재를 꼽은 입문자 글 — [velog @dev_jinyoung98](https://velog.io/@dev_jinyoung98/Velog-Start)
- 2025년 연간 회고를 GitHub Pages 개인 블로그에 올린 사례(자체 호스팅 회고 글의 예) — [hoonably.github.io/blog/2025](https://hoonably.github.io/blog/2025), [ds2man.github.io "MyOpinion 2025 1Q"](https://ds2man.github.io/posts/MyOpinion-2025-1Q)

**Naver Blog**
- '2025 블로그 리포트'(2025-12-19 공개): 2025년 게시물 약 3억 3천만 건으로 역대 최대(분당 약 600건), 순방문자 4,500만 명 이상, 이웃 관계 약 1.4억, 하루 신규 이웃 약 40만, 글감 태그 게시물 약 7천만 건(전년 대비 +77%). '왓츠인마이블로그' 챌린지 참여자의 80%가 10~30대였다. 2025-09에는 AI 개인화 추천을 넣은 '블로그 홈'이 개편됐다 — [다음뉴스 2025-12-22 (네이버 2025 블로그 리포트)](https://v.daum.net/v/20251222105605977)
- 같은 리포트 기사에 IT·기술 주제 통계는 없었다 — [다음뉴스 2025-12-22](https://v.daum.net/v/20251222105605977)
- AI 브리핑은 2025-03에 출시됐다. 네이버는 2026-06 기준 창작자 지원 규모(애드포스트, 브랜드커넥트, 네이버 메이트 합산)가 AI 브리핑 도입 전인 2025-02 대비 약 2배라고 밝혔다. 애드포스트만 보면 +14%다. 2026-06 출시된 '네이버 메이트'는 매달 약 3,000명을 선정하는데, 기준에 **AI 브리핑 인용 수**, 주제 전문성, 활동성이 들어간다. 연간 약 200억 원 규모다. 네이버 콘텐츠서비스부문장은 "AI 시대에는 창작자의 직접 경험과 전문성이 담긴 콘텐츠가 더 중요한 경쟁력"이라고 말했다 — [바이라인네트워크 2026-08-07](https://byline.network/2026/08/07_naver_2/)
- 블로거들은 유입 급감을 체감한다는 글이 많다. AI 브리핑이 블로그 노출 지면을 아래로 밀어냈다는 분석, 이용 시간이 유튜브·인스타·AI 도구로 분산됐다는 분석이 있다. 다만 대부분 마케팅 매체와 개인 글이라 정량 근거는 약하다 — [i-boss](https://www.i-boss.co.kr/ab-74668-5949), [브런치 "블로그시대의 종말?"](https://brunch.co.kr/@hitchwill/10246), [maily.so/tiyou](https://maily.so/tiyou/posts/10z30w56zlw)
- 네이버 발표(지원금 2배)와 블로거 체감(유입 감소)은 서로 다른 지표다. 지원금은 트래픽 수치가 아니다 — [inews24](https://www.inews24.com/view/1992914); [바이라인네트워크](https://byline.network/2026/08/07_naver_2/)

**Brunch Story / Medium / Substack / 뉴스레터 플랫폼**
- Brunch: 다음 분사 시기에 카카오가 Brunch를 밀고 있다는 위키 서술 정도만 있었다. 개발자 사용 추세 데이터는 없다 — [나무위키 티스토리](https://namu.moe/w/%ED%8B%B0%EC%8A%A4%ED%86%A0%EB%A6%AC)
- Medium: 당근 기술 블로그는 2025년에도 Medium에서 운영됐다(2025-04, 2025-07-31 "바닥부터 시작하는 웹앱 에디터 개발기" 등). 자체 도메인 이전 공지는 확인하지 못했다 — [Medium 당근 글 예](https://medium.com/p/d4e61f6ba32f), [Medium 당근 글 예2](https://medium.com/p/e896c6cabfad)
- Substack은 한국어 개인 뉴스레터 사례 정도만 확인했다(예: GeekNews를 다룬 한국어 Substack 글) — [seoulalien.substack.com #68 "사랑해요, GeekNews"](https://seoulalien.substack.com/p/68)
- 한국 개발자 개인 뉴스레터·회고는 **maily.so(메일리)**에서 자주 보인다. 예로 2025년 회고 뉴스레터, 개발자 트렌드 뉴스레터, 우테코 뉴스레터가 있다 — [maily.so/wormwlrm 2025 회고](https://maily.so/wormwlrm/posts/d5ryje74r1w), [maily.so/developerh](https://maily.so/developerh/posts/2nzn7n14rp5), [maily.so/wooteco.newsletter](https://maily.so/wooteco.newsletter/posts/xyowm832z28)

### Inferences
- **하락세: Tistory.** 이유는 세 가지다. (1) 2025년 광고 형식 제한과 후원 기능 종료로 수익화 동기가 약해졌다. (2) 다음 법인 이관과 동영상 기능 폐지로 "언제든 기능이 사라질 수 있다"는 플랫폼 리스크가 드러났다. (3) 캡차와 AI 생성 글 범람으로 작성 경험과 신뢰도가 함께 떨어졌다. 개발자 입장에서 Tistory의 장점은 애드센스와 커스텀 스킨인데, 그 장점이 줄었다.
- **velog는 입문 및 커뮤니티 노출용으로 건재하다.** 다만 통계·수익·도메인 소유권이 없어서 "졸업"하는 흐름이 꾸준하다. 2025년 이전 사례도 같은 패턴이라 새 현상은 아니다.
- **자체 호스팅(GitHub Pages, Gatsby, Astro, Next.js)은 경력자 사이에서 상승세로 보인다.** 다만 정량 데이터는 없고 이전 후기가 많다는 정성적 신호에 근거한다.
- **Naver Blog는 일반 사용자 플랫폼으로서는 성장 중이다.** 2025년 게시물 수가 역대 최대였다. 개발자 독자를 모으는 채널로서의 증거는 찾지 못했다. 그러나 AI 브리핑 인용과 네이버 메이트 보상 구조가 Naver Blog에 강하게 유리하므로(질문 5 참조), 비개발자·고객을 겨냥한 글이라면 고려할 만하다.
- **권장(클라우드/인프라 엔지니어 신규 블로그).** 본진은 **자체 도메인 + 정적 사이트**(GitHub Pages나 Cloudflare Pages 등, Astro나 Next.js)로 두고 RSS를 반드시 켠다. 노출용으로는 velog에 요약 또는 전문을 cross-post하고 원문 링크를 단다. Tistory는 신규 본진으로 권하지 않는다. Naver Blog는 한국 고객사, 비개발자 대상 콘텐츠(예: 클라우드 비용 개념 설명)를 따로 쓸 때만 보조 채널로 쓴다.

### Gaps
- velog 운영 주체의 2025–2026 공식 공지(기능, 트렌딩 알고리즘, AI·스팸 글 정책, 운영사)는 찾지 못했다.
- 플랫폼별 개발자 블로그 점유율이나 이동 통계(예: "개발자 블로그 중 velog n%")는 신뢰할 만한 출처가 없다.
- 2025-09-03 티스토리 모바일 전면광고 제재 시행설은 일부 수익화 블로그에만 나온다. notice.tistory.com 원문으로 검증하지 못했다.
- Brunch Story의 개발자 이용 추세, 한국 개발자의 Medium·Substack 이용 규모를 보여주는 데이터는 없다.
- 2026-05 youngju.dev의 플랫폼 비교 글은 접속에 실패해 내용을 확인하지 못했다.

---

## 2. 트래픽을 만드는 애그리게이터와 커뮤니티 (GeekNews, 요즘IT, 기술블로그 모음, 커리어리, LinkedIn, Threads, 뉴스레터)

### Takeaway
한국 개발자 글의 1차 확산 허브는 **GeekNews**(투표형 큐레이션, Show GN, 주간 뉴스레터)와 **요즘IT**(매거진, 인기글이 AI 주제에 편중)다. 기업 블로그는 velopers나 techblogposts 같은 RSS 애그리게이터로 소비된다. 인프라·클라우드 글은 GeekNews와 LinkedIn이 가장 실효적이라고 판단된다(근거 수준: 추론). LinkedIn·Threads 효과는 일화 수준의 근거만 있다.

### Cited Findings

**GeekNews (news.hada.io)**
- "개발·기술·제품·오픈소스·스타트업 이야기"를 함께 읽고 공유하는 뉴스 서비스다. 좋은 링크와 댓글이 투표로 위로 올라간다 — [GeekNews About](https://news.hada.io/about)
- 정치·종교·사건사고·스포츠는 다루지 않는다 — [GeekNews 이용법](https://news.hada.io/guidelines)
- 주간 뉴스레터(GN#)가 계속 발행된다. 2025년 주제 예: GN#303 "Vibe 코딩 이후, 우리가 생각해야 할 것들", GN#318 "GPT-5, Opus 4.1, Genie 3", GN#325 "개발 문화가 죽어가고 있다: 호기심 많은 개발자는 정말 사라졌을까?" — [GN#303](https://news.hada.io/weekly/202517), [GN#318](https://news.hada.io/weekly/202532), [GN#325](https://news.hada.io/weekly/202539)
- 'Show GN'은 한국 개발자가 만든 도구를 공개하는 런치패드로 쓰인다. 예로 velopers(2025-03-26), Endigest(글로벌 테크 블로그 AI 한국어 요약), Engineering.fyi(엔지니어링 블로그 필터·검색)가 있다 — [GeekNews velopers](https://news.hada.io/topic?id=19973), [GeekNews Endigest](https://news.hada.io/topic?id=27363), [GeekNews Engineering.fyi](https://news.hada.io/topic?id=22452)
- 글또 운영 회고(2025-03-30)도 GeekNews에 올라왔다. 커뮤니티 운영 노하우 글의 확산 채널이기도 하다 — [GeekNews 글또 7년 회고](https://news.hada.io/topic?id=20040)
- **[배경]** 2주년 회고(2021)에서 월 방문자 2배, 일 방문자 약 3.5배 증가를 밝혔고, 3주년 무렵 뉴스레터 구독자는 4,901명이었다. 현재 사용자 수는 공개되지 않았다 — [GeekNews 2주년 회고](https://news.hada.io/blog/geeknews_2year), [GeekNews 3주년 회고](https://news.hada.io/blog/geeknews_3year)

**요즘IT (yozm.wishket.com)**
- '2025 요즘IT 인기글 TOP10(봄·여름)'(집계 2025-03-01~08-24, 조회수 기준, 발행 2025-08-25)의 목록은 다음과 같다. 1 "코드 에디터의 종말? Claude Code의 등장", 2 "다시는 챗GPT를 사용하지 않겠다", 3 "Cursor vs Windsurf", 4 "퍼플렉시티 잘 쓰는 법", 5 "MCP 모르면 얼마나 손해", 6 "개발자의 물경력은 어떻게 만들어지는가", 10 "'바이브 코딩'이 신입 개발자의 핵심 역량이 된 이유". 10개 중 다수가 AI 도구와 에이전트 주제이고, 나머지는 커리어 불안을 다룬다 — [요즘IT 2025 인기글 TOP10](https://yozm.wishket.com/magazine/detail/3306/)
- 요즘IT는 기술 블로그 작성 가이드성 글도 꾸준히 싣는다. "기술 블로그는 이력서보다 효과적인 자기 PR", "공식 문서 반복보다 실무 문제 해결 과정이 가치 있다", "잘 쓰기보다 꾸준히" 같은 내용이다 — [요즘IT 2134](https://yozm.wishket.com/magazine/detail/2134/), [요즘IT 2899](https://yozm.wishket.com/magazine/detail/2899/)

**기업 기술 블로그 애그리게이터 / RSS 모음**
- velopers(velopers.kr)는 한국 IT 기업 기술 블로그 RSS를 크롤링해 AI로 카테고리를 분류하고 태그를 추출하며 요약한다. 회사·태그 필터와 카테고리별 인기글을 제공한다(2025-03-26 공개) — [GeekNews Show GN](https://news.hada.io/topic?id=19973)
- 같은 글 댓글에서 언급된 대안: techblogposts(techblogposts.com/ko, "기능은 적지만 개수가 더 많다"), 커리어리/벨트 트렌드, 서핏(Surfit), velog — [GeekNews 댓글](https://news.hada.io/topic?id=19973)
- 국내 기업 기술 블로그 주소 목록 GitHub 저장소(카카오, 토스, 우아한형제들, 네이버 D2, 당근 등 포함) — [github.com/12bme/techblog](https://github.com/12bme/techblog)
- iOS 앱 '기술 블로그 모음', 'Dev-Feed'(회사별 블로그 RSS 구독) — [App Store 기술 블로그 모음](https://apps.apple.com/kr/app/%EA%B8%B0%EC%88%A0-%EB%B8%94%EB%A1%9C%EA%B7%B8-%EB%AA%A8%EC%9D%8C/id6670539014?l=ko), [App Store Dev-Feed](https://apps.apple.com/kr/app/dev-feed/id6737579223)
- techblogposts 한국판 최신 10개(2026-11-30 조회 시점, 상대시간 표기)를 보면 **베스핀글로벌 글이 6개**였다. 모두 "AI로 SQL 작성·검토 보조", "AI로 데이터 품질 규칙 초안" 같은 AI 업무 활용 글로, 몇 시간 안에 연속 발행됐다. 나머지는 당근 KarrotAnalytics Web SDK 개발기, LINE MinHash·k-NN 유사 텍스트 필터, 삼성전자 SOTC AX 스토리였다 — [techblogposts.com/ko](https://www.techblogposts.com/ko)

**커리어리, 디스콰이엇, OKKY**
- 커리어리는 "요즘 개발자 커뮤니티"로 앱을 운영 중이다. "10만+ 개발자 활동"은 자체 홍보 문구다 — [App Store 커리어리](https://apps.apple.com/kr/app/%EC%BB%A4%EB%A6%AC%EC%96%B4%EB%A6%AC-%EC%8A%A4%ED%83%80%ED%8A%B8%EC%97%85-%ED%98%84%EC%A7%81%EC%9E%90%EB%93%A4%EC%9D%98-%EC%BB%A4%EB%AE%A4%EB%8B%88%ED%8B%B0/id1474321863)
- 디지털투데이는 국내외 개발자 커뮤니티(커리어리 포함)가 "개발자 이직엔 필수"로 주목받는다고 보도했다 — [디지털투데이](https://ditoday.com/?p=68952)

**LinkedIn / Threads**
- 한 마케터 뉴스레터(2025-11-27)에 따르면 Threads는 같은 콘텐츠도 LinkedIn보다 노출이 압도적으로 많았다. 가볍고 한 번에 읽히는 인사이트가 잘 퍼졌다. LinkedIn은 "소수지만 비즈니스 관계 가능성이 높은 사람과 깊게 교류하는" 메인 채널로, Threads는 노출용으로 역할을 나눴다. LinkedIn에서 반응이 좋던 글이 Threads에서는 실패한 사례도 있어, 채널별로 글을 다시 써야 한다 — [maily.so/goodjob](https://maily.so/goodjob/posts/32z84k5prn4)

### Inferences
- **인프라·클라우드 주제에서 가장 중요한 채널은 GeekNews다.** 투표형이라 깊이 있는 실무 글(마이그레이션, 비용 절감, 장애 분석)이 올라가기 쉽고, 주간 뉴스레터로 2차 노출도 생긴다. 다음은 **LinkedIn**으로, 국내 인프라·SRE·클라우드 실무자와 채용 담당자가 모여 있다(정량 근거 없음, 업계 관행에 근거한 추론). 그 뒤로 velog 트렌딩(입문·중급 독자)과 요즘IT 기고(편집자 선정, 대중성)가 온다.
- **요즘IT 인기글이 AI 도구에 강하게 편중돼 있다.** 2025년 기준이다. 순수 인프라 글보다 "인프라 × AI 에이전트·MCP" 교차 주제가 대중적 노출에 유리하다.
- **기업 블로그 애그리게이터 피드가 대량 AI 활용 글로 덮일 수 있다.** techblogposts 스냅샷에서 베스핀글로벌 글이 6/10이었다. 시간순 피드에서는 개인 글이 묻히기 쉽다. 애그리게이터가 개인 블로그를 받는지는 확인하지 못했다.
- **권장.** RSS는 필수다. 새 글은 GeekNews에 직접 제출(가능하면 Show GN, 또는 요약 댓글)하고, LinkedIn에는 3~5줄 요약과 다이어그램 1장을 붙여 원문 링크를 올리고, velog에는 cross-post한다. Threads는 짧은 팁 위주로 재가공한다. 깊이 있는 시리즈가 쌓이면 요즘IT 기고를 노린다.

### Gaps
- GeekNews, 요즘IT, 커리어리의 2025–2026 MAU나 트래픽 공식 수치는 찾지 못했다.
- **디스콰이엇(Disquiet), OKKY**의 2025–2026 동향(활성도, 서비스 변화)은 신뢰할 만한 자료가 없다.
- 한국 엔지니어의 LinkedIn·Threads 이용률 통계는 없다. 인용한 근거는 마케터 1인의 경험담이다.
- techblogposts, velopers가 개인 블로그 등록을 받는지, 등록 기준이 무엇인지는 확인하지 못했다.
- 스티비 기반 개발자 뉴스레터의 구독자 규모 데이터는 없다(메일리 사례만 확인).

---

## 3. 한국 기업 기술 블로그의 콘텐츠 유형과 트렌드 (2025–2026)

### Takeaway
2026년 하반기 한국 대형 IT 기업 블로그의 주류는 **"AI/LLM을 실제 업무와 플랫폼에 넣은 이야기"**다. AI 거버넌스 플랫폼, 망분리 환경 에이전트 플랫폼, AI 활용 마이그레이션, ML 자동화 같은 글이다. 여기에 비용 절감(Redis 직렬화·압축), 성능 개선(웹뷰 30%), 조직문화 글이 섞인다. 장애 포스트모템, Kubernetes, 관측성 글은 최근 목록에서 비중이 낮았다.

### Cited Findings

**우아한형제들 (techblog.woowahan.com) — 2026-10~11 최근 10개**
- 11/27 "월 천만 명 방문 페이지, AI와 알잘딱하게 마이그레이션하기(인터뷰)", 11/24 "직렬화와 압축 기술 선택으로 Redis 비용 낮추기", 11/20 "CLAYDesign이 디자인시스템으로 화면을 생성하는 방법", 11/17 주니어 성장 대화법, 11/13 "옆자리 동료에게 AI를 알려주지 않기로 했다", 11/12 QA, 11/10 "SSE로 만든 실시간 기상악화 알림", 11/06 "우아한형제들의 AI 거버넌스, 플랫폼에 담다", 11/03 "아이폰 카메라로 B마트 상품을 찾는다고?", 10/21 "critical-script, 배민 웹뷰 로딩 성능 30% 개선". 10개 중 5개가 AI/LLM 관련이고, 비용·성능·문화 글이 섞여 있다. 최근 10개에 장애 회고, Kubernetes, 관측성 글은 없다 — [우아한형제들 기술블로그](https://techblog.woowahan.com/)

**토스 (toss.tech)**
- 최근 노출 글: "금융 도메인에 멀티태스크 학습 적용하기", "토스 타겟팅 모델 개발 자동화", "New20 Timeline Hub 만들기(지표 뒤 맥락)", 디자인 시스템 글 2편, 인기글 "같은 모델, 다른 예측". 대표 이미지로 "망분리 환경의 Agent Platform 설계기"가 노출됐다. 시리즈로는 "AI 시대에 직무를 새로 그리다"(8편, 테크니컬 라이터 지식 인프라), "접근성 업무일지"(4편), "토스 피플"(10편)이 있다. 페이지에 날짜는 없다 — [toss.tech](https://toss.tech/)
- **[배경]** 토스 개발자 컨퍼런스 SLASH는 2021~2023년 온라인, 2024년 오프라인으로 열렸다. SLASH24는 지원자 1만 1천 명 이상, 엔지니어 연사 45명, 메인 세션 29개, 스페셜 세션 3개였다 — [토스피드 SLASH24](https://toss.im/tossfeed/article/slash24), [토스피드 SLASH 4년](https://toss.im/tossfeed/article/slash-four-year-journey)

**카카오 (tech.kakao.com)**
- 블로그 페이지가 JS 렌더링이라 글 목록은 확인하지 못했다. 노출 태그로 ai, AI Native, kanana/카나나(자사 모델), frontend, recruitment, career, ifkakao, techmeet, opensource가 있다 — [tech.kakao.com/blog](https://tech.kakao.com/blog)

**당근, LINE, 삼성전자, 베스핀글로벌 (애그리게이터 스냅샷, 2026-11 말)**
- 당근: "KarrotAnalytics Web SDK 개발기"(한·영 동시 발행). LINE: "MinHash 기반 검색부터 k-NN 분류까지" 유사 텍스트 필터. 삼성전자: "SOTC 7기의 AX 스토리: AI가 정리한 회의록, 어디까지 믿을 수 있을까?". 베스핀글로벌(클라우드 MSP): AI 업무 활용 글 6개 연속, "Databricks Gen AI Engineer 자격 대비 학습 로드맵" 포함 — [techblogposts.com/ko](https://www.techblogposts.com/ko)

**인프라·클라우드 사례 채널: AWS 한국 기술 블로그의 고객 사례**
- 딜라이트룸은 운영 중이던 EKS 클러스터 5개를 단계적으로 EKS Auto Mode로 전환했다. 클러스터별 Karpenter 버전이 달라 업그레이드 비용이 컸기 때문에, Karpenter를 일시 제거한 뒤 Auto Mode를 켜는 우회 방식을 택했다. 노드 레이블 접두사 차이(karpenter.k8s.aws/ vs eks.amazonaws.com/) 때문에 생기는 스케줄링 실패를 개발 환경에서 먼저 잡았다 — [AWS 기술 블로그 딜라이트룸 EKS Auto Mode](https://aws.amazon.com/ko/blogs/tech/delightroom-eks-auto-mode-with-efficiency-operation/)
- 같은 블로그의 Karpenter consolidation 비용 최적화 글은 구 Provisioner API 기반이다. 현행 NodePool API와 다를 수 있다 — [AWS 기술 블로그 Karpenter consolidation](https://aws.amazon.com/ko/blogs/tech/optimizing-your-kubernetes-compute-costs-with-karpenter-consolidation)

**AI 트렌드 맥락(기업 발신 인사이트)**
- 카카오클라우드 블로그는 2025 AI 트렌드로 MCP 기반 에이전트 협업, 온디바이스 AI, 멀티모달을 꼽았다. SK AX는 추론형 LLM, 사내 배포형 sLLM, 멀티 에이전트 확산을 꼽았다 — [카카오클라우드 블로그](https://blog.kakaocloud.com/239), [SK AX 인사이트](https://www.skax.co.kr/insight/trend/3614)

### Inferences
- **2025→2026 주제 이동.** 2025년의 "AI 도구 써보기"(요즘IT 인기글)에서, 2026년 하반기에는 기업 블로그 기준으로 **"AI를 조직·플랫폼에 정착시키기"**로 옮겨 갔다. 거버넌스, 망분리, 에이전트 플랫폼, AI 활용 마이그레이션, 사람의 검토 흐름 같은 글이다. 금융권(토스)의 **망분리 환경 에이전트 플랫폼**과 배민의 **AI 거버넌스 플랫폼**은 인프라·플랫폼 엔지니어가 쓸 수 있는 영역과 정확히 겹친다.
- **FinOps·비용 절감 글은 여전히 수요가 있다.** 형태는 "특정 컴포넌트(Redis 등) 비용을 기술 선택으로 X% 낮춤"처럼 구체적이다. 범용 FinOps 개론은 보이지 않았다.
- **장애 포스트모템이 대형사 최근 목록에서 드물다.** 개인 엔지니어가 쓴 **익명화된 장애 회고나 마이그레이션 실패담**은 희소성이 있다(추론. 단 사내 보안 규정 확인이 필요하다).
- **클라우드 MSP의 블로그는 AI 업무 활용 글을 대량 발행하는 쪽으로 가고 있다(베스핀글로벌 사례).** 같은 업계 개인 블로그는 양보다 **현장 실측과 구체적 수치**로 차별화하는 것이 합리적이다.
- **권장 주제(예시, 근거는 위 사례).** (1) EKS Auto Mode나 Karpenter 전환기(레이블·NodePool 함정 포함), (2) 망분리·폐쇄망에서 LLM 에이전트, MCP 서버 운영, (3) 특정 서비스 비용 절감 실측, (4) AI로 IaC 리뷰나 런북 작성을 보조하고 사람이 검증하는 흐름, (5) 익명화한 장애 대응기.

### Gaps
- 기업 블로그별 독자 수·조회수(월간 방문자 등) 공개 자료는 찾지 못했다("얼마나 널리 읽히는가"는 정량으로 답할 수 없음).
- 2025–2026년에 국내 기업이 공개한 장애 포스트모템 구체 사례는 검색으로 찾지 못했다(각사 블로그 내부 검색이 필요).
- 네이버 D2, LY Corp(LINE) 한국어 블로그, 쿠팡, 무신사, 컬리, 하이퍼커넥트, 쏘카 블로그의 2025–2026 글 목록은 직접 확인하지 못했다(시간·도구 제약). medium.com/daangn은 403으로 차단됐다.
- 국내 기업 기술 블로그 전체를 크롤링해 키워드 빈도를 분석한 공개 자료는 없었다.

---

## 4. 한국 개발자 글쓰기 문화 (회고, TIL, 이력서용 블로그, 글또, 깊이 논쟁, AI 생성 글 우려)

### Takeaway
한국 개발자 글쓰기는 **커뮤니티 기반의 꾸준한 쓰기**(글또: 2주 1편, 예치금), **연말·분기 회고**, **TIL/학습 기록**, **취업·이직용 포트폴리오**라는 네 축이 강하다. 2025–2026년의 새 쟁점은 AI 생성 글 범람("AI 슬롭", "LLM 스멜")이다. 그래서 "직접 경험과 과정이 드러나는 글"의 가치가 플랫폼(네이버)과 커뮤니티 양쪽에서 더 강조되고 있다.

### Cited Findings

**글또(geultto)와 유사 커뮤니티**
- 2018-01에 13명으로 시작해 **2025년 10기에는 639명**이 활동했다. 누적은 약 1,300명이다(원문 "13,00명" 오기로 보임). 예치금을 내고 2주에 한 번 글을 쓰는 것이 기본 규칙이다. 세미나, 커피챗, 오프라인 모임을 운영하고, Slack에 글 제출·포인트 집계·**LLM 피드백** 등 봇 6개 이상을 둔다 — [GeekNews 글또 7년 회고 (2025-03-30)](https://news.hada.io/topic?id=20040)
- 글또 컨퍼런스 '글또콘' 참가 후기 페이지가 있다. 1회는 역삼 컬리 오피스에서 열린 것으로 보인다(참가자 후기, 1차 출처는 미확인) — [geultto concert 후기](https://xrabcde.github.io/geultto-concert)
- 글또 직군별 '반상회'(프론트엔드·모바일 발표회)에 참여한 후기 — [velog @byungsker](https://velog.io/@byungsker/%EA%B8%80%EB%98%90-%ED%94%84%EB%A1%A0%ED%8A%B8%EC%97%94%EB%93%9C-%EB%AA%A8%EB%B0%94%EC%9D%BC-%EB%B0%98%EC%83%81%ED%9A%8C-%EB%B0%9C%ED%91%9C-%ED%9B%84%EA%B8%B0)
- 유사 모임 예: 인프런 '사각사각 글쓰기 스터디' 3기·4기(컨퍼런스까지 연계) — [인프런 사각사각 4기](https://www.inflearn.com/studies/1565487/사각사각-글쓰기-스터디-4기-모집), [인프런 사각사각 3기](https://www.inflearn.com/studies/1476213/사각사각-글쓰기-스터디-3기-모집-컨퍼런스까지-같이-열어봐요)
- 위키독스 책 『글 잘 쓰고 싶은 개발자』 — [wikidocs](https://wikidocs.net/book/20224)

**회고 / TIL / 깊이 논쟁**
- 연말 회고를 뉴스레터로 발행한 예(2025년 회고 "다섯 마리의 토끼를 쫓았던 2025년") — [maily.so/wormwlrm](https://maily.so/wormwlrm/posts/d5ryje74r1w)
- TIL에 대한 회의적 고민: "가볍게 쓰려고 TIL을 쓰는데, 그러면 TIL 역시 의미 없는 기록이 되는 것 아닌가" — [velog @cookncoding TIL 소개](https://velog.io/@cookncoding/TIL-소개)
- 개발 일지(작업 흐름)와 TIL(재사용 가능한 지식 정리)을 구분하고, "의미 있는 것을 배운 날에만 쓰면 된다"고 주장하는 글 — [wikidocs 357952](https://wikidocs.net/357952)
- 채용 관점: 결과물보다 **과정**(걸린 시간, 막힌 지점, 해결 방법)을 보여주는 글이 면접에서 가치 있다 — [요즘IT 1535](https://yozm.wishket.com/magazine/detail/1535)
- 블로그를 이력서보다 효과적인 자기 PR로 보는 시각. 공식 문서 사용법 반복보다 실무 문제 해결 과정이 가치 있다는 시각 — [요즘IT 2134](https://yozm.wishket.com/magazine/detail/2134/)
- 블로그에 올리기 애매한 내용은 GitHub TIL 저장소로 분리하는 관행 — [github.com/myungseokang/TIL](https://github.com/myungseokang/TIL)
- GeekNews 주간 GN#325(2025-09) "개발 문화가 죽어가고 있다: 호기심 많은 개발자는 정말 사라졌을까?"는 AI 시대 개발 문화 쇠퇴 논쟁을 다뤘다 — [GN#325](https://news.hada.io/weekly/202539)
- 요즘IT 2025 인기글 6위가 "개발자의 물경력은 어떻게 만들어지는가"였다. 커리어 불안과 성장 증명 수요를 보여준다 — [요즘IT 3306](https://yozm.wishket.com/magazine/detail/3306/)

**AI 생성 글 우려**
- 티스토리에서 2025년 ChatGPT·Gemini 생성 글이 급증했고 부정확한 정보가 많다는 서술(커뮤니티 위키) — [나무위키 티스토리](https://namu.moe/w/%ED%8B%B0%EC%8A%A4%ED%86%A0%EB%A6%AC)
- "AI 슬롭이 온라인 커뮤니티를 죽이고 있다"는 글은 "AI로 만든 것"과 "AI와 함께 만든 것"을 구분해야 한다고 주장한다. "AI가 쓴 글에서 나는 냄새, LLM 스멜"이라는 글도 있다(한국어 위키독스 블로그) — [wikidocs @jaehong 13059](https://wikidocs.net/blog/@jaehong/13059/), [wikidocs @jaehong 15577](https://wikidocs.net/blog/@jaehong/15577/)
- 클리앙 토론에서는 검증 없이 AI 출력을 올리는 행위와 장황한 AI 문체에 대한 피로가 지적됐고, "글의 주체가 누구인가"가 핵심이라는 의견이 나왔다 — [클리앙](https://www.clien.net/service/board/park/19137448)
- 반대 방향으로, AI를 초안 다듬기에 쓰는 velog 작성 워크플로 글도 있다 — [velog @8578](https://velog.io/@8578/How-I-Use-MultiModel-AI-Chat-to-Write-Better-Dev-Posts-on-velog)
- 채용 맥락: 2025년 제출된 자기소개서의 64.4%가 생성형 AI로 작성된 것으로 추정되고, 응답자의 90.5%가 2026년 채용에서 AI의 역할 확대를 전망했다(리포트 인용 보도) — [전자신문 2026-01-09](https://www.etnews.com/20260109000170)
- 네이버도 "AI 시대에는 창작자의 직접 경험과 전문성이 담긴 콘텐츠"가 경쟁력이라고 공식 발언했다 — [바이라인네트워크 2026-08-07](https://byline.network/2026/08/07_naver_2/)

### Inferences
- **"학습 기록 vs 깊이 있는 글" 논쟁은 이분법보다 분리 운영으로 수렴하는 분위기다.** TIL은 GitHub 저장소나 짧은 노트로 두고, 블로그는 문제 해결 과정 중심의 정리 글로 쓴다(여러 개인 글의 공통 패턴. 합의된 업계 입장은 아니다).
- **AI 생성 글이 범람하면서 차별화 축이 "정보"에서 "경험·맥락·실측"으로 옮겨 가고 있다.** 자소서의 AI 작성률이 높으니 채용 담당자가 블로그 글에서도 "직접 겪은 흔적"을 더 찾을 가능성이 높다(추론).
- **글또의 2주 1편 + 예치금 구조는 꾸준함 문제에 대한 검증된 해법이다(10기 639명).** 새 블로그를 시작하는 엔지니어에게는 첫 6개월 쓰기 습관 장치로 유용하다. 11기 이후 모집 여부는 확인이 필요하다.
- **권장.** (1) 글마다 "환경·버전·날짜·실측값"을 명시해 AI 요약과 차별화한다. (2) AI를 썼다면 어디에 썼는지(초안, 번역, 다이어그램)를 짧게 밝힌다. (3) 연 1회 회고, 분기 1회 시리즈 정리 글로 "성장 궤적"을 보여 포트폴리오 가치를 키운다.

### Gaps
- 글또 11기(2025 하반기~2026) 모집 여부, 규모, 일정은 찾지 못했다.
- 한국 개발자 커뮤니티(velog, GeekNews 등)의 AI 생성 글 공식 정책(금지, 표시 의무)은 확인하지 못했다.
- 프로그래머스·원티드·점핏의 2025–2026 개발자 설문 중 "블로그 운영 비율", "정보 습득 채널" 항목은 찾지 못했다. 원티드 2025 개발자 리포트는 존재만 확인했다 — [원티드 2025devreport](https://www.wanted.co.kr/events/2025devreport)
- 채용 담당자가 기술 블로그를 평가에 쓰는 비율 같은 정량 자료는 없다.

---

## 5. 한국 검색·발견 환경 (Naver vs Google, Naver AI 브리핑, Google AI 개요·AI 모드, 어디에 발행할까)

### Takeaway
웹 검색 쿼리 기준(인터넷트렌드)으로 네이버 점유율은 2025년 62.86%, 2026년 상반기 64.28%로 오히려 올랐다. 반면 브라우저 트래킹 기준(StatCounter)으로는 2025-09 이후 구글이 1위다. "주 이용 검색 서비스" 설문에서는 네이버가 38.8%까지 내려갔고 Gemini와 ChatGPT가 빠르게 올라왔다. AI 답변이 인용하는 출처는 엔진마다 크게 다르다. 네이버 AI 브리핑은 Naver Blog를 46.5% 인용했고, ChatGPT와 Gemini는 Naver Blog를 0% 인용했다. 결국 **개발자 대상 글은 Google·생성형 AI에서 발견되기 쉬운 오픈 웹(자체 도메인)**이 유리하고, Naver 노출은 Naver Blog에서만 사실상 가능하다는 구조다.

### Cited Findings

**검색 점유율 (측정 방식별로 결과가 다름)**
- 인터넷트렌드 2025 연간: 네이버 62.86%(전년 58.14%), 구글 29.55%, 빙 3.12%, 다음 2.94% — [테크42 2026-01-05](https://www.tech42.co.kr/네이버-2025년-국내-검색-점유율-62-86-3년-만에-60-재돌파/)
- 같은 데이터를 CEO스코어데일리는 네이버 62.9%(2024년 58.1%), 구글 29.6%(2024년 33.0%)로 반올림해 보도했다 — [CEO스코어데일리 2026-01-20](https://www.ceoscoredaily.com/page/view/2026012012203407918)
- 인터넷트렌드 2026 상반기(1/1~6/30): 네이버 64.28%(2025 하반기 61.82%), 구글 28.37%(30.69%), 빙 3.84%, 다음 2.90%. 네이버의 대화형 'AI탭'은 2026-06-26에 출시됐다(측정 종료 4일 전이라 점유율 기여는 판단하기 어렵다) — [디지털데일리 2026-07-12](https://www.ddaily.co.kr/page/view/2026071214223169501)
- **상충되는 지표**: StatCounter 2025-12 기준으로는 구글 47.93%, 네이버 42.5%였고, 2025-09부터 구글이 1위다. StatCounter는 사이트에 설치된 트래킹 코드 기반이라 측정 방식이 다르다 — [테크42 2026-01-05](https://www.tech42.co.kr/네이버-2025년-국내-검색-점유율-62-86-3년-만에-60-재돌파/); [다음뉴스 2026-01-01 "국내 검색 시장 점유율 엎치락 뒤치락"](https://v.daum.net/v/20260101134154601)
- 오픈서베이 'AI 검색 트렌드 리포트 2026(하반기)': 주 이용 검색 서비스 1순위는 네이버 38.8%(2025-12 대비 -7.2%p), 구글 16.6%, 유튜브 3위(수치 미보도), Gemini 9.1%(+6.5%p), ChatGPT 8.7%였다. 최근 3개월 이용률은 Gemini 52.2%(2025-12의 28.9%에서 상승), ChatGPT 58.1%다. 뉴스·이슈를 찾을 때 먼저 네이버를 쓰는 비율은 60.5%, 생성형 AI는 합산 3.5%였다 — [뉴시스 2026-07-14](https://www.newsis.com/view/NISX20260713_0003707523)
- 개발자 설문: 앞으로도 계속 쓸 도구로 ChatGPT를 꼽은 비율이 75%였다(2025-01 보도. 검색엔진이 아니라 개발 도구 설문) — [바이라인네트워크 2025-01](https://byline.network/2025/01/7-281/)

**Naver AI 브리핑 / AI탭**
- AI 브리핑은 2025-03에 정식 출시됐다. 네이버가 밝힌 플레이스 AI 브리핑 효과는 체류시간 +10.4%, 클릭률 +27.4%, 예약·주문 약 +8%다 — [CEO스코어데일리 2026-01-20](https://www.ceoscoredaily.com/page/view/2026012012203407918)
- 2025년 하반기에 AI 브리핑을 확대했고, 건강·공공·증권 같은 신뢰 민감 영역을 우선했다 — [테크42 2026-01-05](https://www.tech42.co.kr/네이버-2025년-국내-검색-점유율-62-86-3년-만에-60-재돌파/)
- 네이버는 공공기관, 교육기관, 공익단체, 상급병원 등 **공식 블로그**에 'AI 출처 정보' 표시를 우선 적용하고 대상을 확대할 예정이다. 개인 블로그·카페 글보다 신뢰도 높은 문서를 우선 제시하는 방향이다 — [다음뉴스 2026-05-13 "검색 신뢰도 집중하는 네이버"](https://v.daum.net/v/20260513060234380)
- 네이버 메이트는 선정 기준에 AI 브리핑 인용 수를 넣었다(연 200억 원 규모) — [바이라인네트워크 2026-08-07](https://byline.network/2026/08/07_naver_2/)

**AI 답변별 인용 출처 차이 (2026 하반기 GEO 조사)**
- 적정마케팅연구소(GEO 솔루션 '브레인드') 조사. 기간 2026-08-26~09-24, 브랜드명 없는 질의 635개, AI 답변 21,225개, 인용 출처 85,392개:
  - 네이버 AI 브리핑: Naver Blog 인용 **46.5%**. 같은 시점 검색 1페이지 결과와 겹치는 비율 50.2%, 직전 답변과 같은 출처를 유지하는 비율 74.5%
  - Google AI 개요: Naver Blog 7.7%, 유튜브·SNS 29.4%
  - Gemini: Naver Blog 0%, 네이버 외 블로그 13.1%
  - ChatGPT: Naver Blog 0%, 기관·단체 18.0%. 검색 1페이지와 겹치는 비율 4.2%, 출처 유지 16.0%
  - 티스토리 인용률은 보도되지 않았다 — [디지털투데이 2026-10-15](https://ditoday.com/?p=154900)
- 주의: 26개 브랜드 모니터링용 마케팅 질의 기반이다. 개발·기술 질의에서도 같은 분포라는 보장은 없다 — [디지털투데이 2026-10-15](https://ditoday.com/?p=154900)

**Google AI 개요 / AI 모드 (한국)**
- **[배경]** Google AI 개요는 2024-12-05부터 한국어로 제공된다 — [Google 코리아 블로그 2024-12-05](https://blog.google/intl/ko-kr/products/explore-get-answers/aio_kr/)
- AI 모드는 2025-09-08~09에 한국어 지원을 시작했다. Gemini 2.5 기반이고 별도 신청 없이 무료이며, 음성·사진 멀티모달 질의를 지원한다. 신뢰도가 낮으면 기존 웹 결과를 보여준다 — [Google 코리아 블로그 AI 모드](https://blog.google/intl/ko-kr/products/explore-get-answers/ai-mode-in-korean), [바이라인네트워크 2025-09-09](https://byline.network/2025/09/09_google/), [아주경제 2025-09-08](https://www.ajunews.com/view/20250908155104007)
- 2026년 이후 I/O 2026 검색 업데이트로 기능이 계속 확장 중이다(여행 기능 일부는 한국 포함 지역에 제공) — [Google 코리아 블로그 I/O 2026](https://blog.google/intl/ko-kr/company-news/technology/search-io-2026/), [위키독스 블로그](https://wikidocs.net/blog/@openwiki/29916/)

### Inferences
- **개발자의 검색 행태는 전체 평균과 다를 가능성이 크다.** 인터넷트렌드의 네이버 62~64%는 전 국민 평균이다. 개발 질의(에러 메시지, AWS·Kubernetes 문서)는 구글과 생성형 AI 비중이 훨씬 높을 것으로 추정된다(개발자 한정 데이터는 없다. StatCounter의 구글 우위와 개발자 ChatGPT 선호가 정황 증거다).
- **발행 위치별 발견 경로가 갈린다.**
  - 자체 도메인, velog, Tistory 같은 오픈 웹은 Google 검색, Google AI 개요·AI 모드, Gemini, ChatGPT 인용 대상이 된다. ChatGPT·Gemini의 Naver Blog 인용은 0%였다.
  - Naver Blog는 네이버 AI 브리핑 인용의 절반을 차지하지만, ChatGPT·Gemini에서는 거의 잡히지 않는다.
  - 네이버 검색에서 외부 웹문서(자체 도메인)를 노출하려면 네이버 서치어드바이저 등록이 필요하다. 다만 AI 브리핑 인용에서 외부 사이트의 비중은 확인하지 못했다.
- **권장(클라우드/인프라 엔지니어).** 독자가 개발자·채용 담당자라면 **자체 도메인을 정본(canonical)으로** 두고 Google Search Console과 네이버 서치어드바이저를 둘 다 등록한다. 구조화된 제목·요약·명확한 버전과 날짜를 써서 AI 답변이 인용하기 좋은 형태로 만든다. Naver Blog는 비개발자 대상 설명형 콘텐츠를 노릴 때만 별도로 운영한다(같은 글 중복 게시는 정본 문제가 있으니 피한다).
- **네이버의 신뢰 출처 우대 방향은 개인 기술 블로그에 유리하지 않다.** 공식·기관 블로그를 우선하기 때문이다. 대신 "직접 경험·전문성" 신호(실명, 경력, 실측, 반복 주제)를 쌓는 것이 양쪽 생태계 모두에서 유효하다(추론).

### Gaps
- **개발자 한정** 네이버·구글·AI 검색 이용 비율 데이터는 찾지 못했다(프로그래머스, 원티드, 점핏 설문에서도 확인 실패).
- AI 브리핑 커버리지(전체 쿼리 중 비율)의 공식 수치는 검증하지 못했다. "2025-12 20% 돌파"라는 보도 요약이 있었지만, 원문 기사(테크42, CEO스코어데일리)에서는 확인되지 않았다.
- 네이버 AI 브리핑이 티스토리, velog, 자체 도메인 같은 외부 웹문서를 인용하는 비율은 보도된 적이 없다.
- 개발·기술 질의에 한정한 AI 답변 인용 출처 분석은 없다(인용한 GEO 조사는 브랜드·마케팅 질의 기반).
- AI 브리핑 도입 후 블로그 유입 감소의 정량 데이터(표본, 기간)는 공신력 있는 출처에서 찾지 못했다. 블로거 체감과 마케팅 매체 분석 수준이다.
- 오픈서베이 2026 하반기 리포트의 조사 기간과 표본 수는 보도 기사에 없었다.
