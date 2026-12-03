# (주)메저텍코리아 홈페이지

www.mezertec.co.kr 홈페이지 파일입니다. GitHub Pages로 운영합니다.

## 구성

- `index.html` : 메인 페이지
- 한글 하위 페이지 29개
  - 분류 페이지: `cmm-touch.html`, `cmm-vision.html`, `cmm-software.html`, `probe-heads.html`, `probes.html`
  - 제품 · 서비스 페이지: `croma.html`, `ph10-plus.html`, `used-cmm.html`, `retrofit.html`, `about.html` 등
- `en/` : 영문 페이지
- `assets/` : 한글 페이지 이미지와 페이지 동작 스크립트(`dc.js`, `preact.module.js`)
- `images/` : 영문 페이지 · 404 페이지 · 공유 썸네일 이미지
- `files/` : Renishaw 스타일러스 카탈로그 PDF
- `CNAME`, `sitemap.xml`, `robots.txt`, 구글 확인 파일 : 도메인 · 검색 등록용

## 내용을 고친 뒤 올리는 방법

1. 저장소에서 **Add file → Upload files** 를 누릅니다.
2. 새로 받은 파일과 `assets` 폴더를 끌어다 놓습니다. 이름이 같은 파일은 새 파일로 바뀝니다.
3. **Commit changes** 를 누르면 1~2분 뒤 홈페이지에 반영됩니다.

## 도메인(마이넷) DNS 설정

| 호스트 | 종류 | 값 |
|---|---|---|
| www | CNAME | mezertec-tech.github.io |
| @ (mezertec.co.kr) | A | 185.199.108.153 |
| @ | A | 185.199.109.153 |
| @ | A | 185.199.110.153 |
| @ | A | 185.199.111.153 |

회사 메일(나눔인터넷)의 MX 레코드는 건드리지 마세요.

## 검색 등록

- 구글: Google Search Console 에서 `sitemap.xml` 을 제출합니다.
- 네이버: 네이버 서치어드바이저에 사이트를 등록하고 `sitemap.xml` 을 제출합니다. 소유 확인용 메타태그는 `index.html` 의 "포털 소유 확인용" 안내 줄 아래에 붙여 넣습니다.
