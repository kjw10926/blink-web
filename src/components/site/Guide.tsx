import { useLang } from "../../i18n";
import { Kbd, SectionHead, Switch } from "./ui";

function StepUi({ index, ui }: { index: number; ui: string[] }) {
  const row = "flex items-center justify-between px-3 py-2 text-[0.8rem] text-ink";
  if (index === 0) {
    return (
      <div className="w-full">
        {ui.map((label) => (
          <div key={label} className={`${row} border-b border-line last:border-b-0`}>
            <span>{label}</span><Switch on />
          </div>
        ))}
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="w-full p-3">
        <div className="flex flex-wrap gap-1.5">
          {ui.map((label, i) => (
            <span key={label} className={`rounded-md border px-2 py-1 text-[0.74rem] ${i === 0 ? "border-accent bg-accent/10 font-medium text-accent" : "border-line bg-surface text-ink-2"}`}>{label}</span>
          ))}
        </div>
        <div className="mt-2.5 flex h-8 items-center rounded-md border border-line bg-surface px-2.5 text-[0.72rem] text-ink-3">
          <span className="font-mono tracking-wider">sk-••••••••••••••••</span>
        </div>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="flex w-full items-center justify-between px-3 py-3">
        <span className="flex items-center gap-1 text-[1.1rem]">{ui.map((k, i) => <Kbd key={i}>{k}</Kbd>)}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-[0.72rem] text-ink-2">
          <span className="h-1.5 w-1.5 rounded-full bg-danger" />REC
        </span>
      </div>
    );
  }
  return (
    <div className="flex w-full items-center justify-center gap-2 px-3 py-3.5 text-[0.78rem]">
      <span className="rounded-md border border-line bg-surface px-2 py-1 text-ink">{ui[0]}</span>
      <span className="text-ink-3">→</span>
      <span className="rounded-md bg-accent/10 px-2 py-1 font-medium text-accent">{ui[1]}</span>
    </div>
  );
}

export default function Guide() {
  const { t } = useLang();
  const g = t.guide;
  return (
    <section className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1200px] px-gutter py-section">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="guide" eyebrow={g.eyebrow} headline={g.headline} body={g.body} />
          <span className="reveal inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-[0.82rem] text-ink-2">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3" /><path d="M8 4.5V8l2.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
            {g.minutes}
          </span>
        </div>

        <ol className="reveal-stagger relative mt-12 grid gap-8 md:mt-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span className="pointer-events-none absolute left-0 right-0 top-4 hidden h-px bg-line lg:block" aria-hidden />
          {g.steps.map((step, i) => (
            <li key={step.title} className="relative">
              <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-ground text-[0.85rem] font-medium text-ink">{i + 1}</span>
              <div className="mt-5 flex h-[168px] flex-col overflow-hidden rounded-card border border-line bg-ground">
                <div className="flex h-7 items-center border-b border-line px-3 text-[0.68rem] text-ink-3">{g.settingsTitle} · {step.title}</div>
                <div className="flex flex-1 items-center">
                  <StepUi index={i} ui={step.ui} />
                </div>
              </div>
              <h3 className="mt-5 text-[1.02rem] font-semibold tracking-[-0.01em] text-ink">{step.title}</h3>
              <p className="mt-2 text-[0.92rem] leading-[1.75] text-ink-2">{step.body}</p>
            </li>
          ))}
        </ol>

        <p className="reveal mt-12 flex items-center gap-2.5 text-[0.9rem] text-ink-2">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent/10 text-accent">
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden><path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          {g.done}
        </p>
      </div>
    </section>
  );
}
