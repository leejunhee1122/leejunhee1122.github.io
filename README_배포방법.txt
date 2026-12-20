[피지컬 AI 로봇 홍보 사이트 — 배포 방법]

1) GitHub Pages로 올리기 (무료, 추천)
 - github.com 가입 → New repository → 이름: physical-ai-robot (Public)
 - "uploading an existing file" 클릭 → 이 폴더 안의 파일·폴더 전체(index.html, img, js, video, robots.txt, sitemap.xml)를 끌어다 놓기 → Commit
 - Settings → Pages → Branch: main / (root) → Save
 - 1~2분 뒤 주소: https://아이디.github.io/physical-ai-robot/

2) 주소가 생기면 모든 .html 파일, robots.txt, sitemap.xml 안의 SITE_URL 을
   실제 주소(예: 아이디.github.io/physical-ai-robot)로 모두 바꾸기
   (GitHub에서 파일 열고 연필 아이콘으로 수정 가능)

3) 네이버 서치어드바이저 (searchadvisor.naver.com)
 - 웹마스터 도구 → 사이트 등록 → 주소 입력
 - 소유확인: "HTML 태그" 선택 → content="..." 안의 코드를 복사해
   모든 .html 파일(6개)의 NAVER_CODE_HERE 자리에 (최소한 index.html) 붙여넣기 → 커밋 → 소유확인
 - 요청 → 사이트맵 제출: https://주소/sitemap.xml
 - 요청 → 웹 페이지 수집: 메인 주소 입력
 - 검증 → robots.txt 확인

4) 구글 서치콘솔 (search.google.com/search-console)
 - 속성 추가 → "URL 접두어" → 주소 입력
 - 소유확인: "HTML 태그" → 코드를 GOOGLE_CODE_HERE 자리에 → 확인
 - Sitemaps(사이트맵) → sitemap.xml 제출
 - URL 검사 → 메인 주소 → "색인 생성 요청"

※ 실제 검색 노출은 며칠~몇 주 걸립니다. 발표에는 등록 완료 화면을 캡처해서 넣으세요.
※ 사이트 맨 아래 QR코드는 접속한 주소로 자동 생성됩니다 (배포 후 그대로 캡처해서 사용 가능).
