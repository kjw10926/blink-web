
## 이 앱
- Blink(무료 macOS 화면·영상·음성 번역 앱, www.blinktransai.com)의 소개·다운로드 웹사이트. 한 페이지 랜딩.
- 첫 화면 순서: 상단 메뉴(KR/EN 토글) → 히어로(⌥⌥ 체험 목업) → 기능 6개 벤토 → 투명 렌즈 토글 데모 → 화면/영상/음성 탭 → 무료·프라이버시 1·2·3 → 마지막 CTA → 푸터.
- 디자인: 웜 화이트 배경(#FAF9F6), 잉크 블랙 텍스트, 헤어라인 구분선, 액센트는 차분한 인디고(#3F4A78) 하나. 글꼴은 Pretendard 하나(세리프는 "덜 깔끔하다"는 피드백으로 뺐다). 스크롤 등장(reveal), 히어로·렌즈 데모 자동 재생, 카드 호버 등 절제된 모션. 트랜지션은 0.2~0.3초.
- 모든 문구는 src/i18n.tsx 의 ko/en 사전에 있다. 선택한 언어는 브라우저에 기억된다.
- 다운로드 버튼(상단·히어로·하단 CTA)은 GitHub 릴리즈의 Blink-0.1.0.dmg 를 바로 내려받고, 동시에 macOS 보안 창 안내 모달을 띄운다. 링크·버전은 src/i18n.tsx 상단 DOWNLOAD_URL 한 곳에 있다.
- public/version.json 은 앱의 자동 업데이트 확인용(version/download/notes). 새 버전을 낼 때 이 파일과 DOWNLOAD_URL 을 같이 바꾼다.
- 푸터 주소는 blinktransai.pages.dev, 설치한 사용자용 blink://settings 딥링크가 있다.
- 출시 알림 이메일(launch_signup 표, /api/signups)은 출시 전 쓰던 것으로 지금은 화면에서 쓰지 않는다. 스타터의 문의(inquiry)·/admin 화면도 그대로 두었다.
