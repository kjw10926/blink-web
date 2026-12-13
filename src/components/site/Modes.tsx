import { useEffect, useState } from "react";
import { useLang } from "../../i18n";
import { Kbd, MacWindow, MenuBar, Ribbon, SectionHead } from "./ui";

type Mode = 0 | 1 | 2;

function useCycle(n: number, ms: number, active: boolean) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active) return;
    setI(0);
    const id = window.setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => clearInterval(id);
  }, [n, ms, active]);
  return i;
}

function ScreenDemo() {
  const { t } = useLang();
  const m = t.modes.screen;
  return (
    <div className="rounded-[14px] bg-[linear-gradient(160deg,#EFEDE7_0%,#E1DED6_100%)] p-3 sm:p-6">
      <MenuBar active />
      <MacWindow title="Docs — Memory Safety" className="mt-2">
        <div className="relative space-y-2.5 p-5 text-[0.82rem] leading-[1.6] text-ink-3">
          <p className="h-2 w-5/6 rounded bg-ground-2" />
          <p className="h-2 w-full rounded bg-ground-2" />
          <div className="relative my-3 rounded-md border border-dashed border-accent/60 p-3">
            <span className="absolute -top-2.5 left-3 rounded bg-accent px-1.5 py-0.5 text-[0.6rem] text-white">{m.areaLabel}</span>
            <div className="glass rounded-md p-3 text-ink">{t.lens.lines[2].to}</div>
          </div>
          <p className="h-2 w-4/6 rounded bg-ground-2" />
          <p className="h-2 w-11/12 rounded bg-ground-2" />
        </div>
      </MacWindow>
      <div className="mt-3 flex items-center justify-center gap-1.5 text-[0.9rem]"><Kbd>⇧</Kbd><span className="text-ink-3">+</span><Kbd>⌥</Kbd><span className="ml-2 text-[0.72rem] text-ink-2">drag</span></div>
    </div>
  );
}

function VideoDemo({ active }: { active: boolean }) {
  const { t } = useLang();
  const m = t.modes.video;
  const i = useCycle(m.ribbon.length, 2600, active);
  return (
    <div className="rounded-[14px] bg-[linear-gradient(160deg,#EFEDE7_0%,#E1DED6_100%)] p-3 sm:p-6">
      <MenuBar active />
      <MacWindow title="Lecture 04 — Memory Management" dark className="mt-2">
        <div className="relative aspect-[16/9] bg-[radial-gradient(ellipse_at_30%_20%,#3A3A37_0%,#1D1D1B_60%)]">
          <div className="absolute left-5 top-5 h-2 w-24 rounded bg-white/15" />
          <div className="absolute left-5 top-9 h-2 w-16 rounded bg-white/10" />
          <div className="absolute bottom-10 left-0 right-0">
            <Ribbon key={i} text={m.ribbon[i]} badge={m.live} />
          </div>
          <div className="absolute bottom-0 left-0 right-0 flex items-center gap-3 px-4 py-2.5 text-white/70">
            <span className="h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-white/80" />
            <div className="h-1 flex-1 rounded bg-white/20"><div className="h-1 w-2/5 rounded bg-white/80" /></div>
            <span className="text-[0.65rem]">12:40 / 31:05</span>
          </div>
        </div>
      </MacWindow>
    </div>
  );
}

function AudioDemo({ active }: { active: boolean }) {
  const { t } = useLang();
  const m = t.modes.audio;
  const i = useCycle(m.ribbon.length, 2600, active);
  const bars = [0.5, 0.8, 1, 0.6, 0.9, 0.4, 0.7, 1, 0.5, 0.8, 0.6, 0.9];
  return (
    <div className="rounded-[14px] bg-[linear-gradient(160deg,#EFEDE7_0%,#E1DED6_100%)] p-3 sm:p-6">
      <MenuBar active />
      <MacWindow title="Weekly sync — Zoom" className="mt-2">
        <div className="relative p-5">
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((k) => (
              <div key={k} className="aspect-[4/3] rounded-md bg-ground-2">
                <div className="mx-auto mt-[22%] h-8 w-8 rounded-full bg-line" />
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-center gap-[3px]" aria-hidden>
            {bars.map((h, k) => (
              <span key={k} className="wave-bar block w-[3px] rounded bg-accent" style={{ height: `${h * 22}px`, animationDelay: `${k * 0.08}s`, animationPlayState: active ? "running" : "paused" }} />
            ))}
          </div>
          <div className="mt-4">
            <Ribbon key={i} text={m.ribbon[i]} badge={m.listening} dotClass="bg-[#4CC38A]" />
          </div>
        </div>
      </MacWindow>
    </div>
  );
}

export default function Modes() {
  const { t } = useLang();
  const [mode, setMode] = useState<Mode>(0);
  const data = [t.modes.screen, t.modes.video, t.modes.audio][mode];

  return (
    <section className="mx-auto max-w-[1200px] px-gutter py-section">
      <SectionHead id="modes" eyebrow={t.modes.eyebrow} headline={t.modes.headline} />
      <div role="tablist" aria-label={t.modes.eyebrow} className="reveal mt-10 inline-flex rounded-full border border-line bg-surface p-1">
        {t.modes.tabs.map((label, i) => (
          <button
            key={label}
            role="tab"
            type="button"
            id={`mode-tab-${i}`}
            aria-selected={mode === i}
            aria-controls="mode-panel"
            onClick={() => setMode(i as Mode)}
            className={`min-h-10 rounded-full px-4 text-[0.88rem] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-ring sm:px-6 ${mode === i ? "bg-ink text-white" : "text-ink-2 hover:text-ink"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div id="mode-panel" role="tabpanel" aria-labelledby={`mode-tab-${mode}`} className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div key={mode} className="panel-in">
          <h3 className="text-step-2 font-semibold tracking-[-0.02em] text-ink">{data.title}</h3>
          <p className="mt-4 text-step-0 leading-[1.75] text-ink-2">{data.body}</p>
          <ul className="mt-6 space-y-2.5">
            {data.points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[0.95rem] text-ink">
                <span className="mt-[0.6em] h-1.5 w-1.5 flex-none rounded-full bg-accent" />{p}
              </li>
            ))}
          </ul>
        </div>
        <div key={`demo-${mode}`} className="panel-in">
          {mode === 0 && <ScreenDemo />}
          {mode === 1 && <VideoDemo active />}
          {mode === 2 && <AudioDemo active />}
        </div>
      </div>
    </section>
  );
}
