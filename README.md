# one-day-apologetics

하루 한 질문으로 개혁주의 기초를 쌓고 변증을 연습하는 PWA입니다.

- 기초 31일(웨스트민스터 소요리문답 중심)과 변증 15일, 모두 46일 과정
- 날마다 후속 질문 3개(누르면 답이 열림), 탭은 좌우로 밀어 이동
- 내 답을 먼저 쓰고 해설을 본 뒤, 3일, 10일, 이후 30일마다 복습
- 기록은 기기 안(localStorage)에만 저장. 기록 화면에서 백업과 옮기기
- 인터넷 없이도 열림

## 구조

`public/`이 그대로 배포됩니다. `main`에 올리면 `.github/workflows/pages.yml`이 https://chopinkaka.github.io/one-day-apologetics/ 로 올립니다. 빌드 과정은 없습니다. 내용은 `public/index.html` 안의 `A`(변증), `F`(기초), `Q`(후속 질문)에 있습니다. 기록이 순서에 묶여 있으므로 새 질문은 배열 끝에 추가하세요.

로컬에서 보기: `python3 -m http.server -d public`

## 복음 카드

`public/cards/01.png`–`11.png`는 “우리를 찾아오신 하나님” 카드입니다. 과정 화면 맨 위에서 열고(`#gospel`), 글과 함께 읽을 책은 `index.html`의 `G`에 있습니다. 카드 이미지를 바꾸면 `public/sw.js`의 캐시 이름(`haru-v5`)도 올려야 합니다.
