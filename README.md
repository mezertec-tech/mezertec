# 메저텍코리아 홈페이지 (www.mezertec.co.kr)

GitHub Pages로 운영하는 (주)메저텍코리아 회사 홈페이지 파일입니다. 한글 페이지는 맨 위 폴더, 영문 페이지는 `en/` 폴더에 같은 파일 이름으로 들어 있고, 모든 페이지의 KOR / ENG 버튼으로 서로 오갑니다.

## 파일 구성

| 파일 | 내용 |
| --- | --- |
| index.html | 메인 페이지 |
| croma.html | CROMA 경제형 3차원 측정기 |
| glory.html | GLORY 준고급형 3차원 측정기 |
| global.html | GLOBAL Touch+ & Scan+ 고급형 3차원 측정기 |
| global-lite.html | GLOBAL Lite 일반형 3차원 측정기 |
| global-gold.html | GLOBAL GOLD 초정밀 3차원 측정기 |
| visius.html | VISIUS 비접촉 측정기 |
| flash.html | FLASH One Click 비접촉 측정기 |
| viewmax-l.html | VIEWMAX L 비접촉 측정기 |
| optiv-classic.html | OPTIV Classic 비접촉 측정기 |
| optiv-ms.html | OPTIV M/S 복합 측정기 |
| pc-dmis.html | PC-DMIS 측정 소프트웨어 |
| rationaldmis.html | RationalDMIS 측정 소프트웨어 |
| pc-dmis-vision.html | PC-DMIS Vision 소프트웨어 |
| metus.html | METUS 측정 소프트웨어 |
| ph10-plus.html | PH10 PLUS 자동 회전 프로브 헤드 |
| mh20i.html | MH20i 수동 회전 프로브 헤드 |
| touch-probe.html | TP20 · TP200 터치 프로브 |
| scanning-probe.html | SP25M 스캐닝 프로브 |
| change-rack.html | 프로브 교환 장치 |
| stylus.html | 스타일러스 |
| rbe-upgrade.html | RBE & Upgrade 서비스 |
| retrofit.html | CMM Retrofit |
| used-cmm.html | 중고 3차원 측정기 판매 · 매입 |
| about.html | 회사소개 |
| en/ | 위 25개 페이지의 영문판 (주소: www.mezertec.co.kr/en/) |
| images/ | 로고, 제품 사진, 지도, 파비콘, 공유용 이미지 |
| files/ | 내려받기 파일 (Renishaw 스타일러스 카탈로그 PDF) |
| 404.html | 없는 주소로 들어왔을 때 보이는 안내 페이지 |
| robots.txt | 검색로봇 수집 허용 + 사이트맵 위치 |
| sitemap.xml | 검색엔진 제출용 페이지 목록 (한글·영문 50개) |
| CNAME | 사용자 지정 도메인 (www.mezertec.co.kr) |
| .nojekyll | GitHub Pages가 파일을 그대로 올리도록 하는 설정 파일 |

## 처음 올리는 순서

1. 회사 GitHub 계정에서 새 저장소를 만들고, 이 폴더의 파일을 **모두 저장소 맨 위(루트)** 에 올립니다. `.nojekyll`과 `CNAME`도 빠뜨리지 마세요.
2. 저장소 **Settings → Pages** 에서 Source를 `Deploy from a branch`, 브랜치 `main`, 폴더 `/ (root)` 로 저장합니다.
3. 계정(또는 조직) **Settings → Pages → Add a domain** 에서 `mezertec.co.kr` 소유 확인(TXT 레코드)을 합니다.
4. 저장소 **Settings → Pages → Custom domain** 에 `www.mezertec.co.kr` 이 들어가 있는지 확인합니다.
5. 도메인 DNS 관리 화면에서 아래 레코드를 추가합니다.

| 유형 | 호스트 | 값 |
| --- | --- | --- |
| CNAME | www | 계정명.github.io |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

6. 반영(최대 24시간) 후 **Settings → Pages → Enforce HTTPS** 를 켭니다.

## 포털 소유 확인

- **네이버 서치어드바이저**: 받은 HTML 파일을 저장소 맨 위에 그대로 올립니다.
- **구글 서치 콘솔**: 도메인 속성 → DNS에 TXT 레코드 추가. (URL 접두어 속성이면 HTML 파일 업로드)
- **다음 웹마스터도구**: 받은 인증 문구를 `robots.txt` 맨 아래에 추가해 다시 올립니다.
- **Bing**: 구글 서치 콘솔에서 가져오기.
- 메타태그 방식을 쓸 때는 `index.html` 의 `<!-- 포털 소유 확인용 메타태그는 이 줄 아래에 붙여 넣으세요 -->` 줄 아래에 붙여 넣습니다.

## 이미 올린 저장소를 바꿀 때

1. 저장소의 기존 파일을 모두 지우고 이 폴더의 파일과 폴더(`en`, `images`, `files` 포함)를 모두 올립니다. 이전 버전에 있던 파일 이름은 이번에도 그대로 쓰므로 주소가 바뀌지 않습니다.
2. 몇 분 뒤 www.mezertec.co.kr 과 www.mezertec.co.kr/en/ 에서 확인합니다.

## 수정할 때

- 내용을 고친 HTML 파일을 저장소에 다시 올리면 몇 분 안에 사이트에 반영됩니다.
- 한글 페이지를 고치면 `en/` 폴더의 같은 이름 영문 페이지도 함께 고쳐 주세요.
- 페이지를 새로 추가하면 `sitemap.xml` 에도 주소를 추가하세요.

## 알아둘 점

- **문의 팝업(Retrofit 상담, 제품 문의, A/S 접수, 중고 문의·매각 문의 등)** 은 방문자의 메일 프로그램으로 master@mezertec.co.kr 메일 창을 여는 방식입니다. Google Forms 등 접수 서비스를 정하면 버튼 주소를 바꿉니다.
- 지도는 Google 지도 삽입 방식이라 별도 API 키가 필요 없습니다.
- 제품 사진과 사양은 Hexagon · Renishaw 브로슈어·데이터시트를 바탕으로 했습니다. 공개 전에 제조사 자료 사용 범위를 확인해 주세요.
- 영문판은 한글 내용을 영어로 옮긴 것입니다. 회사명·주소·담당자 영문 표기는 공개 전에 한 번 확인해 주세요.
