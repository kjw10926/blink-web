import { DOWNLOAD_URL, useLang } from "../../i18n";
import { Wordmark } from "./ui";

export default function Nav({ onDownload }: { onDownload: () => void }) {
  const { t, lang, setLang } = useLang();
  const link = "nav-link text-[0.9rem] text-ink-2 transition-colors duration-200 hover:text-ink";
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ground/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-gutter">
        <a href="#top" className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring" aria-label="Blink">
          <Wordmark />
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="main">
          <a href="#features" className={link}>{t.nav.features}</a>
          <a href="#modes" className={link}>{t.nav.modes}</a>
          <a href="#privacy" className={link}>{t.nav.privacy}</a>
        </nav>
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="flex items-center rounded-full border border-line p-0.5 text-[0.78rem]" role="group" aria-label="Language">
            {(["ko", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
                className={`rounded-full px-2.5 py-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-ring ${lang === l ? "bg-ink text-white" : "text-ink-2 hover:text-ink"}`}
              >
                {l === "ko" ? "KR" : "EN"}
              </button>
            ))}
          </div>
          <a
            href={DOWNLOAD_URL}
            download
            onClick={onDownload}
            className="hidden min-h-9 items-center rounded-full bg-ink px-4 text-[0.85rem] font-medium text-white transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:inline-flex"
          >
            {t.nav.download}
          </a>
        </div>
      </div>
    </header>
  );
}
