import { useEffect, useState } from "react";
import { DOWNLOAD_URL, useLang } from "../../i18n";
import { Wordmark } from "./ui";

export default function Nav({ onDownload }: { onDownload: () => void }) {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const link = "nav-link text-[0.9rem] text-ink-2 transition-colors duration-200 hover:text-ink";
  const items = [
    ["#features", t.nav.features],
    ["#modes", t.nav.modes],
    ["#privacy", t.nav.privacy],
    ["#faq", t.nav.faq],
  ] as const;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ground/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-gutter">
        <a href="#top" className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring" aria-label="Blink">
          <Wordmark />
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="main">
          {items.map(([href, label]) => <a key={href} href={href} className={link}>{label}</a>)}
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
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.menu}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors duration-200 hover:bg-ground-2 focus-visible:outline-2 focus-visible:outline-ring md:hidden"
          >
            <span className="relative block h-3.5 w-[18px]" aria-hidden>
              <span className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-250 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[7px] h-px w-full bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 bottom-0 h-px w-full bg-current transition-transform duration-250 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-line/70 transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${open ? "grid-rows-[1fr] border-t opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        aria-hidden={!open}
      >
        <nav className="min-h-0" aria-label="mobile">
          <ul className="px-gutter py-3">
            {items.map(([href, label]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="flex min-h-12 items-center border-b border-line/70 text-[1rem] text-ink last:border-b-0">{label}</a>
              </li>
            ))}
            <li className="pt-3 sm:hidden">
              <a href={DOWNLOAD_URL} download onClick={() => { setOpen(false); onDownload(); }} tabIndex={open ? 0 : -1} className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-ink text-[0.92rem] font-medium text-white">{t.nav.download}</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
