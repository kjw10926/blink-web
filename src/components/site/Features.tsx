import { useEffect, useRef, useState } from "react";
import { useLang } from "../../i18n";
import { BlinkMark, Kbd, SectionHead, Switch } from "./ui";

function Chip({ children, tone = "plain" }: { children: React.ReactNode; tone?: "plain" | "accent" }) {
  return <span className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[0.78rem] font-medium ${tone === "accent" ? "bg-accent/10 text-accent" : "border border-line bg-surface text-ink"}`}>{children}</span>;
}

function Card({ ui, title, body, span = "" }: { ui: React.ReactNode; title: string; body: string; span?: string }) {
  return (
    <article className={`card-hover flex flex-col rounded-card border border-line bg-surface ${span}`}>
      <div className="flex min-h-[150px] flex-1 items-center justify-center overflow-hidden rounded-t-card border-b border-line bg-ground-2/60 p-6"><div className="card-ui flex w-full items-center justify-center">{ui}</div></div>
      <div className="p-6">
        <h3 className="text-[1.02rem] font-semibold tracking-[-0.01em] text-ink">{title}</h3>
        <p className="mt-2 text-[0.92rem] leading-[1.7] text-ink-2">{body}</p>
      </div>
    </article>
  );
}

export default function Features() {
  const { t } = useLang();
  const u = t.features.ui;
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTick((n) => n + 1), 1600);
    return () => clearInterval(id);
  }, []);
  const flip = tick % 2 === 0;
  const [typed, setTyped] = useState(0);
  const ocrRef = useRef<HTMLDivElement>(null);
  const [ocrVisible, setOcrVisible] = useState(false);
  useEffect(() => {
    const el = ocrRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOcrVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!ocrVisible) return;
    const id = window.setInterval(() => setTyped((n) => (n >= u.ocrText.length + 6 ? 0 : n + 1)), 110);
    return () => clearInterval(id);
  }, [u.ocrText, ocrVisible]);

  const uis = [
    <div key="1" className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-1.5 text-[1.7rem]"><Kbd pressed={flip}>⌥</Kbd><Kbd pressed={!flip}>⌥</Kbd></div>
      <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[0.75rem] text-ink-2">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-danger" />{u.record}
        <span className="ml-1 flex gap-0.5 text-[0.85rem]"><Kbd>⌃</Kbd><Kbd>⇧</Kbd><Kbd>T</Kbd></span>
      </span>
    </div>,
    <div key="2" className="w-full max-w-[280px] space-y-2 text-[0.84rem]">
      <div className="flex items-start gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-ink-3">
        <span className="w-9 flex-none text-[0.7rem] leading-5">{u.literal}</span>
        <span className="line-through decoration-ink-3/60">{u.literalText}</span>
      </div>
      <div className="flex items-start gap-2 rounded-lg border border-accent/30 bg-surface px-3 py-2 text-ink">
        <span className="w-9 flex-none text-[0.7rem] leading-5 text-accent">{u.natural}</span>
        <span>{u.naturalText}</span>
      </div>
    </div>,
    <div key="3" className="glass w-full max-w-[280px] rounded-lg p-4 text-[0.86rem] leading-[1.9] text-ink">
      <p className="mb-1.5 text-[0.68rem] text-ink-3">{u.keepSource}</p>
      {u.keepLine[0]}<Chip tone="accent">{u.keepLine[1]}</Chip>{u.keepLine[2]}<Chip tone="accent">{u.keepLine[3]}</Chip>{u.keepLine[4]}
    </div>,
    <div key="4" className="w-full max-w-[230px] overflow-hidden rounded-[10px] border border-line bg-surface shadow-2">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2 text-[0.78rem] font-medium text-ink"><BlinkMark className="h-3.5 w-3.5" />Blink</div>
      {u.menuRows.map((r, i) => (
        <div key={r} className="flex items-center justify-between px-3 py-2 text-[0.8rem] text-ink">
          <span>{r}</span><Switch on={i === 0 || (i === 1 && flip)} />
        </div>
      ))}
    </div>,
    <div key="5" className="flex flex-col items-center gap-2.5">
      <div className={`flex items-center gap-2 text-[0.82rem] transition-opacity duration-300 ${flip ? "opacity-100" : "opacity-40"}`}><Chip>{u.detectA[0]}</Chip><span className="text-ink-3">→</span><Chip tone="accent">{u.detectA[1]}</Chip></div>
      <div className={`flex items-center gap-2 text-[0.82rem] transition-opacity duration-300 ${flip ? "opacity-40" : "opacity-100"}`}><Chip>{u.detectB[0]}</Chip><span className="text-ink-3">→</span><Chip tone="accent">{u.detectB[1]}</Chip></div>
      <span className="mt-1 text-[0.7rem] text-ink-3">{u.autoDetect}</span>
    </div>,
    <div key="6" ref={ocrRef} className="flex w-full max-w-[280px] items-center gap-4">
      <div className="relative h-20 w-24 flex-none overflow-hidden rounded-md border border-line bg-[repeating-linear-gradient(0deg,#F3F1EC_0_6px,#E9E6DF_6px_8px)]">
        <span className="scanline absolute left-0 right-0 h-px bg-accent shadow-[0_0_8px_1px_rgba(63,74,120,0.45)]" />
      </div>
      <div className="min-w-0 text-[0.8rem]">
        <p className="text-[0.68rem] text-ink-3">{u.ocrLabel}</p>
        <p className="caret mt-1 truncate font-medium text-ink">{u.ocrText.slice(0, typed)}</p>
        <p className="mt-0.5 text-ink-2">PDF · PNG · Screen</p>
      </div>
    </div>,
  ];

  return (
    <section className="mx-auto max-w-[1200px] px-gutter py-section">
      <SectionHead id="features" eyebrow={t.features.eyebrow} headline={t.features.headline} />
      <div className="reveal-stagger mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
        {t.features.items.map((f, i) => <Card key={f.title} ui={uis[i]} title={f.title} body={f.body} />)}
      </div>
    </section>
  );
}
