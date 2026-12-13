import { useEffect, useRef, useState } from "react";
import { useLang } from "../../i18n";
import { MacWindow, SectionHead, Switch } from "./ui";

export default function GlassLens() {
  const { t } = useLang();
  const [on, setOn] = useState(false);
  const demo = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = demo.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      timer = window.setTimeout(() => setOn(true), 700);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);
  return (
    <section className="border-y border-line bg-surface">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-gutter py-section lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <SectionHead eyebrow={t.lens.eyebrow} headline={t.lens.headline} body={t.lens.body} />
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-line bg-ground px-4 py-2.5">
            <span className={`text-[0.88rem] transition-colors duration-200 ${on ? "text-ink-3" : "text-ink"}`}>{t.lens.off}</span>
            <Switch on={on} label={t.lens.on} onToggle={() => setOn((v) => !v)} />
            <span className={`text-[0.88rem] transition-colors duration-200 ${on ? "text-ink" : "text-ink-3"}`}>{t.lens.on}</span>
          </div>
        </div>

        <div ref={demo} className="reveal-scale rounded-[14px] bg-[linear-gradient(160deg,#EFEDE7_0%,#E1DED6_100%)] p-4 sm:p-8">
          <MacWindow title={t.lens.docTitle}>
            <div className="relative p-6 sm:p-8">
              <div
                className={`pointer-events-none absolute inset-3 rounded-lg border border-accent/15 bg-[#F6F5FA]/90 shadow-[0_1px_2px_rgba(20,20,19,0.05)] transition-all duration-300 ${on ? "scale-100 opacity-100" : "scale-[0.985] opacity-0"}`}
                aria-hidden
              />
              <div className="relative">
                <p className="mb-5 text-[0.7rem] text-ink-3">{t.lens.docTitle}</p>
                <div className="space-y-4">
                  {t.lens.lines.map((l, i) => (
                    <div key={i} className="lens-swap" data-on={on ? "true" : "false"}>
                      <p className="lens-from text-[1rem] leading-[1.7] text-ink">{l.from}</p>
                      <p className="lens-to text-[1rem] leading-[1.7] text-ink">{l.to}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MacWindow>
        </div>
      </div>
    </section>
  );
}
