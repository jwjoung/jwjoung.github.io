# 발행 체크리스트

`drafts/`의 글을 `src/content/posts/`로 옮기기 전에 확인한다. `drafts/`는 git에 올라가지 않으므로, 옮기는 순간이 공개 직전이다.

## 1. 회사 정보 (현업 노트, AX 글은 필수)

- [ ] 고객사 이름, 회사 내부 시스템·제품 이름, 담당자 이름을 지웠다
- [ ] 계정 ID, ARN, IP, 내부 호스트명, 티켓 번호, 버킷·클러스터 이름을 지웠거나 예시 값으로 바꿨다
- [ ] 매출, 고객 수, 계약 조건처럼 회사가 공개하지 않은 숫자는 비율이나 범위로 바꿨다
- [ ] 로그·스크린샷 원본에 위 정보가 남아 있지 않다
- [ ] 회사 대외 활동·보안 규정을 확인했고, 필요하면 승인을 받았다
- [ ] `.sensitive-words`에 회사와 고객사 이름을 등록해 두었다 (한 줄에 하나, git에 안 올라감)

## 2. 내용

- [ ] 제목과 첫 세 문장만 읽어도 누가 무엇을 얻는지 알 수 있다
- [ ] `description`을 채웠다 (목록, 검색 결과, RSS에 그대로 나온다)
- [ ] 명령과 설정은 직접 실행했고, `env`에 버전과 날짜를 적었다
- [ ] 숫자에는 측정 방법과 기간이 붙어 있다
- [ ] 앞 글을 읽었다고 가정하지 않는다
- [ ] 그림이 한 장 이상 있다 (심층 글)

## 3. AI 사용

- [ ] 본문 문장은 내가 썼다
- [ ] `ai` 칸에 이 글에서 AI를 어디에 썼는지 적었다 (안 썼으면 줄을 지운다)

## 4. 발행

```bash
mv drafts/<slug>.md src/content/posts/
# frontmatter의 draft: true를 지우고 pubDate를 발행일로 바꾼다
npm run check:sensitive   # 가이드 주석, 계정 ID, 키, 이메일이 남아 있으면 실패
npm run build
git add src/content/posts/<slug>.md && git commit -m "post: <slug>" && git push
```

`main`에 push하면 GitHub Actions가 같은 검사를 다시 돌린 뒤 배포한다.

## 5. slug 규칙

- slug는 영어 소문자와 `-`만 쓴다. 발행 후에는 바꾸지 않는다.
- 꼭 바꿔야 하면 `astro.config.mjs`의 `redirects`에 옛 주소를 남긴다.
