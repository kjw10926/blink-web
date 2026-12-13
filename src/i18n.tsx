import { createContext, use, useEffect, useState, type ReactNode } from "react";

export type Lang = "ko" | "en";

export const DOWNLOAD_URL = "https://github.com/kjw10926/blink-releases/releases/download/v0.1.1/Blink-0.1.1.dmg";
export const APP_SETTINGS_URL = "blink://settings";
export const SITE_URL = "https://blinktransai.pages.dev";
export const RELEASES_URL = "https://github.com/kjw10926/blink-releases/releases";
export const ISSUES_URL = "https://github.com/kjw10926/blink-releases/issues";
/** 문의 이메일. 비워 두면 GitHub Issues 링크만 보인다. */
export const CONTACT_EMAIL = "blinktransai@gmail.com";

const ko = {
  nav: { features: "기능 소개", modes: "3가지 모드", privacy: "프라이버시", faq: "FAQ", download: "macOS 무료 다운로드", menu: "메뉴 열기", closeMenu: "메뉴 닫기" },
  hero: {
    headline: ["화면 위 모든 언어를,", "시선 그대로."],
    sub: "Option 키 두 번이면 충분합니다. 맥 화면, 영상, 음성까지 문맥에 맞게 자연스럽게 번역하는 유료급 무료 macOS 앱.",
    cta: "macOS용 Blink 무료 다운로드",
    ctaNote: "Apple Silicon (M1 이상) · macOS 14 이상",
    explore: "기능 살펴보기 ↓",
    notMac: "지금 맥이 아니신가요?",
    copyLink: "링크 복사하기",
    copied: "링크가 복사되었어요",
    keyHint: "키보드의 Option(Alt)을 두 번 톡톡 눌러도 실행돼요",
    tryButton: "Option 두 번 누르기 체험",
    tryAgain: "다시 보기",
    translating: "번역 중",
    done: "번역됨",
    windowTitle: "Release Notes.md",
    tip: "Shift + Option 같은 키 이름은 영문 그대로 남겨 둡니다.",
    demo: [
      { from: "Press Shift + Option to open the panel.", to: ["패널을 열려면 ", "Shift + Option", "을 누르세요."] },
      { from: "設定を開いて、言語を選択してください。", to: ["설정을 열고 언어를 선택하세요.", "", ""] },
      { from: "按两次 Option 键即可开始翻译。", to: ["", "Option", " 키를 두 번 누르면 번역이 시작됩니다."] },
    ],
  },
  features: {
    eyebrow: "What it does",
    headline: "유료 번역 앱의 장점만, 한 곳에 담았습니다.",
    items: [
      { title: "Option ⌥⌥ 더블 탭 & 자유 단축키", body: "Option을 두 번 두드리면 바로 번역됩니다. 원하는 조합으로 단축키를 녹화해 바꿀 수도 있습니다." },
      { title: "문맥을 읽는 자연스러운 번역", body: "단어를 갈아 끼우는 직역이 아니라, 문장이 놓인 맥락을 읽고 우리말답게 옮깁니다." },
      { title: "단축키·전문용어 원문 유지", body: "Shift, Option, Command 같은 키 이름과 고유 용어는 번역하지 않고 그대로 둡니다." },
      { title: "상단 메뉴바에서 한 번에 제어", body: "화면·영상·음성 모드를 메뉴바에서 켜고 끕니다. 독에 자리를 차지하지 않습니다." },
      { title: "양방향 자동 언어 감지", body: "영어·일본어·중국어는 한국어로, 한국어는 영어로. 방향을 고르지 않아도 알아서 맞춥니다." },
      { title: "빠른 온디바이스 OCR", body: "이미지, PDF, 드래그가 안 되는 영역의 글자도 맥 안에서 바로 읽어 냅니다." },
    ],
    ui: {
      record: "단축키 녹화 중",
      literal: "직역",
      literalText: "당신의 변경사항을 커밋하세요.",
      natural: "Blink",
      naturalText: "변경 내용을 커밋해 주세요.",
      keepSource: "원문 유지",
      keepLine: ["복사하려면 ", "Command", " + C, 붙여 넣으려면 ", "Command", " + V"],
      menuRows: ["화면 번역", "영상 자막", "음성 자막"],
      detectA: ["EN · JP · CN", "KR"],
      detectB: ["KR", "EN"],
      autoDetect: "자동 감지",
      ocrLabel: "이미지에서 읽은 글자",
      ocrText: "Quarterly report, p. 12",
    },
  },
  lens: {
    eyebrow: "Glass Lens",
    headline: "원문과 팝업을 오가지 마세요.",
    body: "드래그한 영역이나 전체 화면의 외국어 위에, 반투명 유리처럼 번역문이 제자리에 자연스럽게 겹쳐집니다.",
    off: "원문 보기",
    on: "투명 렌즈 켜기",
    docTitle: "Getting started",
    lines: [
      { from: "Blink lives quietly in your menu bar.", to: "Blink는 메뉴바에 조용히 머뭅니다." },
      { from: "Double-tap Option to translate what you see.", to: "Option을 두 번 두드리면 보이는 것을 번역합니다." },
      { from: "Hold Shift + Option and drag to pick an area.", to: "Shift + Option을 누른 채 드래그해 영역을 고르세요." },
      { from: "Nothing leaves your Mac unless you ask it to.", to: "직접 설정하지 않는 한 어떤 것도 맥 밖으로 나가지 않습니다." },
    ],
  },
  modes: {
    eyebrow: "Three modes",
    headline: "보고 듣는 모든 순간에 맞춰 동작합니다.",
    tabs: ["화면 모드", "영상 모드", "음성 모드"],
    screen: {
      title: "보이는 그대로, 제자리에서",
      body: "Option 두 번으로 전체 화면을 번역하거나, Shift + Option을 누른 채 드래그해 원하는 영역만 번역합니다. 결과는 원문 위에 유리처럼 겹쳐집니다.",
      points: ["전체 화면 자동 번역", "드래그 영역 지정 번역", "원문 위 투명 렌즈 표시"],
      areaLabel: "드래그한 영역",
    },
    video: {
      title: "한 번 켜면, 끌 때까지 자막",
      body: "단축키 한 번으로 켜 두면 영상이 바뀌어도 하단에 실시간 자막 리본이 계속 따라옵니다. 유튜브, 강의 플랫폼, 로컬 영상 모두.",
      points: ["토글 방식 — 끄기 전까지 유지", "화면 하단 반투명 자막 리본", "자막이 없는 영상도 가능"],
      ribbon: ["이번 세션에서는 메모리 관리의 기본을 다룹니다.", "먼저 참조 카운팅이 어떻게 동작하는지 살펴보죠.", "그다음 ARC가 이를 어떻게 자동화하는지 봅니다."],
      live: "실시간",
    },
    audio: {
      title: "들리는 말이 자막으로",
      body: "회의, 강의, 통화의 음성을 실시간으로 받아 적고 번역합니다. 단축키 한 번으로 켜고 끄며, 리본은 어떤 창 위에도 떠 있습니다.",
      points: ["시스템 오디오·마이크 입력", "실시간 받아쓰기 + 번역", "어느 창 위에서도 보이는 리본"],
      ribbon: ["그럼 다음 분기 로드맵부터 이야기해 볼까요?", "출시 일정은 3월 둘째 주로 잡고 있습니다.", "질문 있으시면 지금 말씀해 주세요."],
      listening: "듣는 중",
    },
  },
  promise: {
    eyebrow: "Free & Private",
    headline: "유료급 퀄리티, 하지만 영원히 무료.",
    items: [
      { title: "구독료 없는 진짜 무료 앱", body: "로컬 무료 엔진과 본인 API 키(BYOK)를 자유롭게 선택해 월 구독 부담 없이 사용합니다." },
      { title: "내 화면은 내 맥 안에", body: "화면 OCR과 캡처는 온디바이스로 처리되며, 번역 내용을 별도 서버에 저장하지 않습니다." },
      { title: "가볍고 방해 없는 네이티브 경험", body: "Electron이 아닌 순수 Swift macOS 네이티브 앱으로, 메뉴바에 조용히 머물며 필요할 때만 나타납니다." },
    ],
  },
  cta: {
    headline: "지금 맥에서 바로 써보세요.",
    sub: "macOS 14 Sonoma 이상 · Apple Silicon (M1 이상) · 설치 후 10초 만에 시작",
    button: "Blink 무료 다운로드 (.dmg)",
  },
  footer: { copyright: "© 2026 BlinkTrans AI · blinktransai.pages.dev", releases: "릴리스 노트", issues: "버그 제보 / 문의", email: "이메일 문의", faq: "자주 묻는 질문", privacy: "개인정보 안내", installed: "이미 설치하셨나요?", openApp: "Blink 설정 열기", openAppNote: "앱이 설치되어 있지 않으면 반응하지 않습니다" },
  guide: {
    eyebrow: "Quick start",
    headline: "설치 후 3분이면 준비 끝.",
    body: "처음 한 번만 하면 됩니다. 이후에는 메뉴바에서 Option 두 번이면 바로 번역돼요.",
    minutes: "약 3분",
    steps: [
      { title: "권한 허용", body: "시스템 설정 → 개인정보 보호 및 보안에서 화면 기록과 손쉬운 사용에 Blink를 켜고, 앱을 한 번 다시 실행합니다.", ui: ["화면 기록", "손쉬운 사용"] },
      { title: "엔진 선택 또는 API 키 입력", body: "기본 무료 로컬 엔진을 그대로 쓰거나, 설정 → 엔진에서 본인의 API 키(BAZE, OpenAI, Gemini, Claude)를 붙여 넣습니다.", ui: ["로컬 엔진 (무료)", "BAZE", "OpenAI", "Gemini", "Claude"] },
      { title: "단축키 맞춤설정", body: "기본은 Option 더블 탭입니다. 설정 → 단축키에서 녹화 버튼을 누르고 원하는 조합을 누르면 바뀝니다.", ui: ["⌥", "⌥"] },
      { title: "언어 변경", body: "기본은 영어·일본어·중국어 → 한국어, 한국어 → 영어 자동 감지입니다. 설정 → 언어에서 번역될 언어를 바꿀 수 있습니다.", ui: ["자동 감지", "한국어"] },
    ],
    settingsTitle: "설정",
    done: "준비 완료 — 이제 아무 화면에서나 ⌥⌥",
  },
  faq: {
    eyebrow: "FAQ",
    headline: "설치와 사용, 자주 묻는 질문",
    items: [
      { q: "처음 실행할 때 \"확인되지 않은 개발자\" 경고창이 뜨면 어떻게 하나요?", a: "Finder에서 Blink 아이콘을 우클릭(또는 Control + 클릭) → 열기를 누르면 됩니다. 그래도 안 열리면 시스템 설정 → 개인정보 보호 및 보안으로 내려가 \"그래도 열기\"를 한 번만 눌러 주세요. 이후에는 다시 묻지 않습니다." },
      { q: "번역이 안 될 때 권한은 어떻게 설정하나요?", a: "시스템 설정 → 개인정보 보호 및 보안에서 \"화면 기록\"과 \"손쉬운 사용\" 두 항목에 Blink를 켜 주세요. 화면 기록은 화면의 글자를 읽기 위해, 손쉬운 사용은 Option 더블 탭 같은 단축키를 받기 위해 필요합니다. 켠 뒤에는 Blink를 완전히 종료했다가 다시 실행해 주세요." },
      { q: "정말 무료인가요? AI 번역 엔진은 어떻게 연결하나요?", a: "네, Blink 자체는 구독료가 없습니다. 기본으로 들어 있는 무료 로컬 엔진을 그대로 쓰거나, 더 자연스러운 번역을 원하면 설정창에 본인의 API 키(BAZE, OpenAI, Google Gemini, Anthropic Claude)를 직접 넣어 쓰는 방식입니다. 키는 맥 안에만 저장되고, 비용은 해당 서비스에 쓴 만큼만 냅니다." },
      { q: "내 화면 내용이 외부 서버에 저장되나요?", a: "아니요. 화면 캡처와 OCR은 맥 안에서 온디바이스로 처리됩니다. 외부 AI 엔진을 직접 연결한 경우에만 번역할 문장이 그 서비스로 전송되며, Blink는 화면이나 번역 기록을 별도 서버에 저장하지 않습니다." },
    ],
  },
  modal: {
    title: "다운로드를 시작했어요",
    version: "Blink 0.1.1 · macOS 14 이상 · Apple Silicon (M1 이상)",
    guideTitle: "처음 실행할 때 macOS 보안 창이 뜨면",
    guide: "앱 아이콘을 우클릭 → 열기(또는 시스템 설정 → 개인정보 보호 및 보안 → 그래도 열기)를 한 번만 눌러주세요.",
    steps: ["내려받은 Blink-0.1.1.dmg를 열고 Blink를 응용 프로그램 폴더로 끌어다 놓기", "Blink 아이콘을 우클릭 → 열기", "메뉴바에 눈 모양 아이콘이 뜨면 Option을 두 번 눌러 시작"],
    retry: "다운로드가 시작되지 않았나요?",
    retryLink: "다시 내려받기",
    close: "닫기",
    closeX: "닫기",
  },
};

export type Dict = typeof ko;

const en: Dict = {
  nav: { features: "Features", modes: "Three modes", privacy: "Privacy", faq: "FAQ", download: "Free for macOS", menu: "Open menu", closeMenu: "Close menu" },
  hero: {
    headline: ["Every language on your screen,", "quietly translated."],
    sub: "Two taps of Option is all it takes. A free macOS app that translates your screen, video and audio in context, with paid-app polish.",
    cta: "Download Blink for macOS",
    ctaNote: "Apple Silicon (M1 or later) · macOS 14 or later",
    explore: "See what it does ↓",
    notMac: "Not on a Mac right now?",
    copyLink: "Copy the link",
    copied: "Link copied",
    keyHint: "Or double-tap Option (Alt) on your keyboard",
    tryButton: "Try double-tapping Option",
    tryAgain: "Play again",
    translating: "Translating",
    done: "Translated",
    windowTitle: "Release Notes.md",
    tip: "Key names like Shift + Option stay exactly as written.",
    demo: [
      { from: "패널을 열려면 Shift + Option을 누르세요.", to: ["Press ", "Shift + Option", " to open the panel."] },
      { from: "設定を開いて、言語を選択してください。", to: ["Open Settings and choose a language.", "", ""] },
      { from: "按两次 Option 键即可开始翻译。", to: ["Tap ", "Option", " twice to start translating."] },
    ],
  },
  features: {
    eyebrow: "What it does",
    headline: "The best of paid translators, in one quiet app.",
    items: [
      { title: "Option ⌥⌥ double tap & custom shortcuts", body: "Tap Option twice and it translates. Record any combination you like to make it your own." },
      { title: "Translation that reads the context", body: "Not word-for-word substitution: it reads the sentence in place and writes what a native speaker would say." },
      { title: "Shortcuts and terms stay in the original", body: "Key names like Shift, Option and Command, and domain terms, are left untouched." },
      { title: "Everything from the menu bar", body: "Toggle screen, video and audio modes from the menu bar. No Dock icon, no extra window." },
      { title: "Two-way language detection", body: "English, Japanese and Chinese go to Korean; Korean goes to English. No direction to pick." },
      { title: "Fast on-device OCR", body: "Reads text in images, PDFs and areas you can't select, right on your Mac." },
    ],
    ui: {
      record: "Recording shortcut",
      literal: "Literal",
      literalText: "Commit your changes you have.",
      natural: "Blink",
      naturalText: "Commit your changes.",
      keepSource: "Kept as is",
      keepLine: ["Press ", "Command", " + C to copy and ", "Command", " + V to paste"],
      menuRows: ["Screen translation", "Video subtitles", "Audio subtitles"],
      detectA: ["EN · JP · CN", "KR"],
      detectB: ["KR", "EN"],
      autoDetect: "Auto-detect",
      ocrLabel: "Text read from image",
      ocrText: "Quarterly report, p. 12",
    },
  },
  lens: {
    eyebrow: "Glass Lens",
    headline: "Stop bouncing between the text and a popup.",
    body: "Over a dragged area or the whole screen, the translation settles in place like a pane of frosted glass.",
    off: "Original",
    on: "Glass lens on",
    docTitle: "시작하기",
    lines: [
      { from: "Blink는 메뉴바에 조용히 머뭅니다.", to: "Blink lives quietly in your menu bar." },
      { from: "Option을 두 번 두드리면 보이는 것을 번역합니다.", to: "Double-tap Option to translate what you see." },
      { from: "Shift + Option을 누른 채 드래그해 영역을 고르세요.", to: "Hold Shift + Option and drag to pick an area." },
      { from: "직접 설정하지 않는 한 어떤 것도 맥 밖으로 나가지 않습니다.", to: "Nothing leaves your Mac unless you ask it to." },
    ],
  },
  modes: {
    eyebrow: "Three modes",
    headline: "Built for every moment you see or hear.",
    tabs: ["Screen", "Video", "Audio"],
    screen: {
      title: "In place, exactly where you look",
      body: "Double-tap Option to translate the whole screen, or hold Shift + Option and drag to pick an area. The result sits over the original like glass.",
      points: ["Whole-screen translation", "Drag to pick an area", "Glass lens over the original"],
      areaLabel: "Dragged area",
    },
    video: {
      title: "Switch it on once, subtitles until you switch it off",
      body: "One shortcut turns it on and a live subtitle ribbon follows along the bottom of the screen, even as the video changes. YouTube, lecture platforms, local files.",
      points: ["Toggle: stays on until you turn it off", "Translucent ribbon along the bottom", "Works on videos with no captions"],
      ribbon: ["In this session we cover the basics of memory management.", "First, let's look at how reference counting works.", "Then we'll see how ARC automates it."],
      live: "Live",
    },
    audio: {
      title: "What you hear, as subtitles",
      body: "Transcribes and translates meetings, lectures and calls as they happen. One shortcut on or off, and the ribbon floats above any window.",
      points: ["System audio or microphone", "Live transcription + translation", "Ribbon visible over any window"],
      ribbon: ["Shall we start with next quarter's roadmap?", "We're aiming for the second week of March.", "If you have questions, now is the time."],
      listening: "Listening",
    },
  },
  promise: {
    eyebrow: "Free & Private",
    headline: "Paid-app quality. Free, for good.",
    items: [
      { title: "Genuinely free, no subscription", body: "Choose the free local engine or bring your own API key. Nothing billed monthly." },
      { title: "Your screen stays on your Mac", body: "OCR and capture run on-device. Translations are never stored on a server of ours." },
      { title: "Light, native, out of the way", body: "Pure Swift, not Electron. It sits in the menu bar and appears only when you call it." },
    ],
  },
  cta: {
    headline: "Try it on your Mac today.",
    sub: "macOS 14 Sonoma or later · Apple Silicon (M1 or later) · running in 10 seconds",
    button: "Download Blink (.dmg)",
  },
  footer: { copyright: "© 2026 BlinkTrans AI · blinktransai.pages.dev", releases: "Release notes", issues: "Report a bug / Contact", email: "Email", faq: "FAQ", privacy: "Privacy", installed: "Already installed?", openApp: "Open Blink settings", openAppNote: "Nothing happens if the app isn't installed" },
  guide: {
    eyebrow: "Quick start",
    headline: "Ready in three minutes after install.",
    body: "You only do this once. After that, two taps of Option from the menu bar is all it takes.",
    minutes: "About 3 min",
    steps: [
      { title: "Allow permissions", body: "In System Settings → Privacy & Security, turn Blink on under Screen Recording and Accessibility, then open the app again.", ui: ["Screen Recording", "Accessibility"] },
      { title: "Pick an engine or paste an API key", body: "Keep the free local engine, or go to Settings → Engine and paste your own key (BAZE, OpenAI, Gemini, Claude).", ui: ["Local engine (free)", "BAZE", "OpenAI", "Gemini", "Claude"] },
      { title: "Customize the shortcut", body: "The default is an Option double tap. In Settings → Shortcut, press Record and type the combination you want.", ui: ["⌥", "⌥"] },
      { title: "Change languages", body: "By default English, Japanese and Chinese go to Korean, and Korean goes to English. Change the target in Settings → Language.", ui: ["Auto-detect", "English"] },
    ],
    settingsTitle: "Settings",
    done: "All set — ⌥⌥ on any screen",
  },
  faq: {
    eyebrow: "FAQ",
    headline: "Installing and using Blink",
    items: [
      { q: "macOS says the developer can't be verified on first launch. What do I do?", a: "In Finder, right-click (or Control-click) the Blink icon and choose Open. If it still won't open, go to System Settings → Privacy & Security, scroll down and click \"Open Anyway\" once. macOS won't ask again." },
      { q: "Translation isn't working. Which permissions do I need?", a: "In System Settings → Privacy & Security, turn Blink on under both \"Screen Recording\" and \"Accessibility\". Screen Recording lets Blink read the text on screen; Accessibility lets it receive shortcuts like the Option double tap. Then quit Blink fully and open it again." },
      { q: "Is it really free? How do I connect an AI engine?", a: "Yes, Blink itself has no subscription. Use the built-in free local engine as is, or for more natural results paste your own API key (BAZE, OpenAI, Google Gemini, Anthropic Claude) into Settings. The key stays on your Mac, and you pay only that provider for what you use." },
      { q: "Is my screen content stored on a server?", a: "No. Screen capture and OCR run on-device, on your Mac. Only when you connect an external AI engine yourself is the text to translate sent to that service, and Blink never stores your screen or translation history on a server of its own." },
    ],
  },
  modal: {
    title: "Your download has started",
    version: "Blink 0.1.1 · macOS 14 or later · Apple Silicon (M1 or later)",
    guideTitle: "If macOS shows a security warning on first launch",
    guide: "Right-click the app icon → Open (or System Settings → Privacy & Security → Open Anyway). You only need to do this once.",
    steps: ["Open Blink-0.1.1.dmg and drag Blink into Applications", "Right-click the Blink icon → Open", "When the eye icon appears in the menu bar, double-tap Option"],
    retry: "Download didn't start?",
    retryLink: "Download again",
    close: "Close",
    closeX: "Close",
  },
};

const dicts: Record<Lang, Dict> = { ko, en };

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Dict }>({ lang: "ko", setLang: () => {}, t: ko });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try { return (localStorage.getItem("blink.lang") as Lang) || "ko"; } catch { return "ko"; }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("blink.lang", lang); } catch { /* ignore */ }
  }, [lang]);
  return <LangContext value={{ lang, setLang, t: dicts[lang] }}>{children}</LangContext>;
}

export const useLang = () => use(LangContext);
