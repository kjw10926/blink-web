
## 이 앱
- Blink(무료 macOS 화면·영상·음성 번역 앱, www.blinktransai.com)의 소개·다운로드 웹사이트. 한 페이지 랜딩.
- 첫 화면 순서: 상단 메뉴(KR/EN 토글, 모바일 햄버거 메뉴) → 히어로(⌥⌥ 체험 목업, 실제 Option 키 두 번도 동작, 맥이 아닌 기기엔 링크 복사 버튼) → 기능 6개 벤토 → 투명 렌즈 토글 데모 → 화면/영상/음성 탭 → 무료·프라이버시 1·2·3 → 3분 시작 가이드 4단계(권한·엔진/API 키·단축키·언어) → FAQ 아코디언 4개 → 마지막 CTA → 푸터.
- 주소는 하나뿐(/). 없는 주소는 /로 보낸다. 스타터의 /admin·owner 화면은 지웠다.
- 디자인: 웜 화이트 배경(#FAF9F6), 잉크 블랙 텍스트, 헤어라인 구분선, 액센트는 차분한 인디고(#3F4A78) 하나. 글꼴은 Pretendard 하나(세리프는 "덜 깔끔하다"는 피드백으로 뺐다). 스크롤 등장(reveal), 히어로·렌즈 데모 자동 재생, 카드 호버 등 절제된 모션. 트랜지션은 0.2~0.3초.
- 모든 문구는 src/i18n.tsx 의 ko/en 사전에 있다. 선택한 언어는 브라우저에 기억된다.
- 다운로드 버튼(상단·히어로·하단 CTA)은 GitHub 릴리즈의 Blink-0.1.1.dmg 를 바로 내려받고, 동시에 macOS 보안 창 안내 모달을 띄운다. 링크·버전은 src/i18n.tsx 상단 DOWNLOAD_URL 한 곳에 있다.
- public/version.json 은 앱의 자동 업데이트 확인용(version/download/notes). 새 버전을 낼 때 이 파일과 DOWNLOAD_URL 을 같이 바꾼다.
- 푸터: 릴리스 노트·버그 제보(GitHub, 새 탭)·FAQ·개인정보 안내 링크. 문의 이메일은 src/i18n.tsx 의 CONTACT_EMAIL 에 넣으면 메일 링크가 나타난다(지금은 비어 있어 GitHub Issues만). blink://settings 딥링크는 데스크톱에서만 보인다.
- 지원 기종 표기는 "Apple Silicon (M1 이상)"으로 통일했다(사용자가 빈칸으로 두어 그렇게 가정). 유니버설 빌드가 되면 i18n 의 ctaNote·modal.version·cta.sub 세 곳을 바꾼다.
- SEO: public/favicon.svg, apple-touch-icon.png, og-image.png(1200×630), og/twitter 메타는 index.html 에 있다.
- 출시 알림 이메일(launch_signup 표, /api/signups)과 inquiry 표는 서버에만 남아 있고 화면에서는 쓰지 않는다.
