# AI 전력지도 · 가상 자료 시험판

휴대폰에서 카카오맵·GPS·화면을 시험하기 위한 **가상 자료** 빌드 결과입니다. 실제 시설·고객번호는 들어 있지 않습니다.
소스 코드는 비공개 저장소에 있으며, 이 저장소에는 `npm run build:test` 결과(`dist-test/pwa/`)만 올립니다.

- 주소: https://koreanzun.github.io/power-gridatlas-test/
- 노선 선형 일부는 가상이라 카카오맵 위의 실제 도로와 맞지 않습니다.
- 도로 자료 © OpenStreetMap 기여자(ODbL)

## 로그인 판 (`/login/`)

- 주소: https://koreanzun.github.io/power-gridatlas-test/login/
- `npm run build:cloud` 결과(`dist-cloud/pwa/`). 앱 파일에는 시설 자료가 없고, 로그인해서 승인된 사람에게만 Firebase가 자기 지사 자료를 줍니다(보안 규칙).
