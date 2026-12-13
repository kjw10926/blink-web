import { useEffect, useRef, useState } from "react";
import { DOWNLOAD_URL, SITE_URL, useLang } from "../../i18n";
import { Kbd, MacWindow, MenuBar, PrimaryButton } from "./ui";

type Phase = "idle" | "tap1" | "tap2" | "translating" | "done";

export default function Hero({ onDownload }: { onDownload: () => void }) {
  const { t, lang } = useLang();
  const [phase, setPhase] = useState<Phase>("idle");
  const timers = useRef<number[]>([]);

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => () => clear(), []);
  useEffect(() => { clear(); setPhase("idle"); }, [lang]);

  function play() {
    clear();
    setPhase("tap1");
    const at = (ms: number, p: Phase) => timers.current.push(window.setTimeout(() => setPhase(p), ms));
    at(180, "idle");
    at(330, "tap2");
    at(510, "translating");
    at(1150, "done");
  }

  const mock = useRef<HTMLDivElement>(null);
  const played = useRef(false);
  useEffect(() => {
    const el = mock.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || played.current) return;
      played.current = true;
      io.disconnect();
      timers.current.push(window.setTimeout(play, 900));
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Real keyboard: two Option (Alt) taps within 400 ms run the demo.
  useEffect(() => {
    let last = 0;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Alt" || e.repeat) return;
      const now = performance.now();
      if (now - last < 400) { last = 0; play(); } else last = now;
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [isMac, setIsMac] = useState(true);
  useEffect(() => {
    const ua = navigator.userAgent;
    const macLike = /Mac/.test(navigator.platform) || /Macintosh/.test(ua);
    const iDevice = /iPhone|iPad|iPod/.test(ua) || navigator.maxTouchPoints > 1;
    setIsMac(macLike && !iDevice);
  }, []);
  const [copied, setCopied] = useState(false);
  async function copyLink() {
    try { await navigator.clipboard.writeText(SITE_URL); } catch {
      const ta = document.createElement("textarea"); ta.value = SITE_URL; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    setCopied(true);
    timers.current.push(window.setTimeout(() => setCopied(false), 2200));
  }

  const pressed = phase === "tap1" || phase === "tap2";
  const lensOn = phase === "done";
  const busy = phase === "translating";

  return (
    <section id="top" className="mx-auto max-w-[1200px] px-gutter pt-16 pb-12 md:pt-24 md:pb-20">
      <div className="max-w-[46rem]">
        <h1 className={`rise text-ink ${lang === "en" ? "text-[clamp(2.4rem,1.3rem+4.6vw,4.6rem)] font-semibold leading-[1.08] tracking-[-0.035em]" : "text-[clamp(2.3rem,1.2rem+4.4vw,4.4rem)] font-semibold leading-[1.15] tracking-[-0.035em]"}`}>
          {t.hero.headline[0]}
          <br />
          {t.hero.headline[1]}
        </h1>
        <p className="rise mt-7 max-w-[34rem] text-step-1 leading-[1.7] text-ink-2" style={{ "--i": 1 } as React.CSSProperties}>{t.hero.sub}</p>
        <div className="rise mt-10 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ "--i": 2 } as React.CSSProperties}>
          <PrimaryButton href={DOWNLOAD_URL} onClick={onDownload} note={t.hero.ctaNote}>{t.hero.cta}</PrimaryButton>
          <a href="#features" className="text-[0.95rem] text-ink-2 underline-offset-4 transition-colors duration-200 hover:text-ink hover:underline">{t.hero.explore}</a>
        </div>
        {!isMac && (
          <div className="rise mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.88rem] text-ink-2" style={{ "--i": 3 } as React.CSSProperties}>
            <span>{t.hero.notMac}</span>
            <button type="button" onClick={copyLink} className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 font-medium text-ink transition-colors duration-200 hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.3" /><path d="M10.5 5.5v-2a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2" stroke="currentColor" strokeWidth="1.3" /></svg>
              {t.hero.copyLink}
            </button>
            <span role="status" aria-live="polite" className={`text-accent transition-opacity duration-200 ${copied ? "opacity-100" : "opacity-0"}`}>{t.hero.copied}</span>
          </div>
        )}
      </div>

      <div ref={mock} className="rise relative mt-16 md:mt-24" style={{ "--i": 3 } as React.CSSProperties}>
        <div className="overflow-hidden rounded-[14px] border border-line bg-[linear-gradient(160deg,#EFEDE7_0%,#E4E1D9_55%,#D9D6CE_100%)] shadow-1">
          <MenuBar active={lensOn || busy} />
          <div className="px-4 pt-6 pb-10 sm:px-10 sm:pt-8 sm:pb-12">
            <MacWindow title={t.hero.windowTitle} className="mx-auto max-w-[720px]">
              <div className="grid gap-px bg-line sm:grid-cols-3">
                {t.hero.demo.map((d, i) => (
                  <div key={i} className="relative bg-surface p-5 sm:min-h-[132px]">
                    <p className={`text-[0.95rem] leading-[1.65] text-ink transition-opacity duration-300 ${lensOn ? "opacity-0" : busy ? "opacity-40" : "opacity-100"}`}>{d.from}</p>
                    <div
                      className={`glass absolute inset-2 flex items-center rounded-lg p-4 transition-all duration-300 ease-out ${lensOn ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
                      aria-hidden={!lensOn}
                    >
                      <p className="text-[0.95rem] leading-[1.65] text-ink">
                        {d.to[0]}
                        {d.to[1] && <span className="rounded bg-accent/10 px-1 py-0.5 font-medium text-accent">{d.to[1]}</span>}
                        {d.to[2]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </MacWindow>

            <div className="mx-auto mt-6 flex max-w-[720px] flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-[1.05rem]"><Kbd pressed={pressed}>⌥</Kbd><Kbd pressed={phase === "tap2"}>⌥</Kbd></span>
                <span className="min-w-[4.5rem] text-[0.8rem] text-ink-2" aria-live="polite">
                  {busy && <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />{t.hero.translating}</span>}
                  {lensOn && t.hero.done}
                </span>
              </div>
              <button
                type="button"
                onClick={play}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-[0.88rem] font-medium text-ink transition-colors duration-200 hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {lensOn ? t.hero.tryAgain : t.hero.tryButton}
              </button>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-[0.82rem] text-ink-3">{lensOn ? t.hero.tip : <span className="hidden md:inline">{t.hero.keyHint}</span>}</p>
      </div>
    </section>
  );
}
