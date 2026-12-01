# 호스팅과 도메인

원칙: **도메인은 정체성, 호스팅은 부품.** 도메인이 바뀌면 그동안 쌓인 링크와 검색 신호가 끊긴다. 호스팅은 정적 파일(`dist/`)을 올리는 곳일 뿐이라 언제든 바꿀 수 있다.

## 지금: GitHub Pages

클라우드 계정이 필요 없고 비용이 0원이다.

1. GitHub에 저장소를 만든다. 무료 플랜에서 Pages를 쓰려면 공개 저장소여야 한다.
   - `<사용자명>.github.io`로 만들면 루트 주소(`https://<사용자명>.github.io/`)로 열린다.
   - 다른 이름이면 `https://<사용자명>.github.io/<저장소>/` 아래로 열리고, 워크플로가 `BASE_PATH`를 자동으로 맞춘다.
2. Settings → Pages → Source를 **GitHub Actions**로 바꾼다.
3. `main`에 push하면 `.github/workflows/deploy.yml`이 검사, 빌드, 배포를 한다.

`drafts/`는 git에서 빠져 있으므로 공개 저장소여도 작성 중인 글은 올라가지 않는다. 대신 백업이 안 되니 초안은 따로 백업한다(비공개 저장소나 클라우드 드라이브).

## 도메인: 회사 계정에서 꺼내기

지금 도메인이 회사 AWS 계정의 Route 53에 있다면, 블로그에 연결하기 전에 소유부터 정리한다. 퇴사하거나 권한이 바뀌면 주소를 잃는다.

1. 누가 비용을 냈고 등록자 연락처가 누구인지 확인한다. 회사 비용이면 회사 자산일 수 있으니 옮겨도 되는지 먼저 확인한다.
2. 옮기는 방법은 둘 중 하나다.
   - **개인 AWS 계정으로 이전**: Route 53 콘솔의 "다른 AWS 계정으로 도메인 이전"(`route53domains transfer-domain-to-another-aws-account`, 받는 쪽은 `accept-domain-transfer-from-another-aws-account`). 등록 기관은 그대로다.
   - **다른 등록 기관으로 이전**: AWS를 계속 쓸지 모를 때 고른다.
3. 호스팅 영역(DNS 레코드)은 도메인과 함께 넘어가지 않는다. 새 계정에 호스팅 영역을 만들고 레코드를 옮긴 뒤 네임서버를 바꾼다.
4. 그동안 블로그는 `github.io` 주소로 먼저 운영해도 된다. 나중에 커스텀 도메인을 붙이면 GitHub Pages가 `github.io` 주소를 새 도메인으로 리다이렉트한다.

## 커스텀 도메인 붙이기 (GitHub Pages)

1. GitHub 계정 설정에서 도메인 소유 확인(verified domain)을 먼저 한다. 남이 같은 도메인을 가져가는 것을 막는다.
2. DNS에 레코드를 추가한다. 값은 GitHub 문서 "Managing a custom domain for your GitHub Pages site"의 최신 값을 따른다.
   - 루트 도메인: GitHub Pages의 A/AAAA 레코드
   - `blog.` 같은 서브도메인: `<사용자명>.github.io`로 CNAME
3. 저장소 Settings → Pages → Custom domain에 입력하고 Enforce HTTPS를 켠다.
4. 저장소 Settings → Variables에 `SITE_URL=https://<도메인>`을 추가한다. canonical, RSS, sitemap 주소가 이 값으로 만들어진다.

## 나중에: AWS로 옮길 때

바뀌는 것은 배포 대상과 DNS뿐이다. 글, URL, 댓글(giscus)은 그대로다.

1. 개인 AWS 계정에 S3(비공개) + CloudFront(OAC) + ACM 인증서를 Terraform으로 만든다.
2. 워크플로의 마지막 단계를 `aws s3 sync dist/ s3://<bucket> --delete` + CloudFront 무효화로 바꾼다. 인증은 GitHub OIDC 역할로 한다.
3. CloudFront가 `/posts/x/` 요청에 `index.html`을 붙이도록 CloudFront Function을 둔다(S3 비공개 버킷은 디렉터리 인덱스를 자동으로 주지 않는다).
4. 검증이 끝나면 DNS를 CloudFront로 바꾼다.
5. CloudFront 정액 요금제(Free 플랜)를 쓸 계획이면, 계정이 대상인지 콘솔에서 먼저 확인한다. AWS 문서끼리 설명이 엇갈린다.

이 이전 과정 자체가 좋은 현업 노트 글감이다.
