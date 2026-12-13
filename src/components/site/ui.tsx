import type { ReactNode } from "react";

export function Kbd({ children, pressed }: { children: ReactNode; pressed?: boolean }) {
  return <span className="kbd" data-pressed={pressed ? "true" : "false"}>{children}</span>;
}

export function Switch({ on, label, onToggle }: { on: boolean; label?: string; onToggle?: () => void }) {
  if (!onToggle) return <span className="switch" data-on={on ? "true" : "false"} aria-hidden />;
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className="switch focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" data-on={on ? "true" : "false"} onClick={onToggle} />;
}

export function BlinkMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none">
      <path d="M2.5 12c2.6-4 5.8-6 9.5-6s6.9 2 9.5 6c-2.6 4-5.8 6-9.5 6s-6.9-2-9.5-6Z" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2.6" fill="currentColor" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2 text-ink">
      <BlinkMark />
      <span className="text-[1.2rem] font-semibold leading-none tracking-[-0.03em]">Blink</span>
    </span>
  );
}

export function SectionHead({ eyebrow, headline, body, id }: { eyebrow: string; headline: string; body?: string; id?: string }) {
  return (
    <div id={id} className="reveal max-w-[40rem] scroll-mt-24">
      <p className="text-[0.82rem] font-medium tracking-[0.01em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-step-4 font-semibold leading-[1.2] tracking-[-0.03em] text-ink">{headline}</h2>
      {body && <p className="mt-5 text-step-0 leading-[1.75] text-ink-2">{body}</p>}
    </div>
  );
}

export function PrimaryButton({ children, onClick, href, note, className = "" }: { children: ReactNode; onClick?: () => void; href?: string; note?: string; className?: string }) {
  const cls = `inline-flex min-h-control flex-col items-center justify-center rounded-full bg-ink px-6 py-2.5 text-white transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${className}`;
  const inner = (
    <>
      <span className="text-[0.95rem] font-medium">{children}</span>
      {note && <span className="mt-0.5 text-[0.68rem] font-normal text-white/65">{note}</span>}
    </>
  );
  if (href) return <a href={href} download onClick={onClick} className={cls}>{inner}</a>;
  return <button type="button" onClick={onClick} className={cls}>{inner}</button>;
}

/** A small macOS window frame: traffic lights, a title and the content. */
export function MacWindow({ title, children, className = "", dark = false }: { title?: string; children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-[10px] border ${dark ? "border-black/50 bg-[#1D1D1B] text-white" : "border-line bg-surface"} shadow-2 ${className}`}>
      <div className={`flex h-8 items-center gap-1.5 border-b px-3 ${dark ? "border-white/10" : "border-line"}`}>
        <span className="h-2.5 w-2.5 rounded-full bg-[#E5E3DD]" /><span className="h-2.5 w-2.5 rounded-full bg-[#E5E3DD]" /><span className="h-2.5 w-2.5 rounded-full bg-[#E5E3DD]" />
        {title && <span className={`ml-2 truncate text-[0.72rem] ${dark ? "text-white/50" : "text-ink-3"}`}>{title}</span>}
      </div>
      {children}
    </div>
  );
}

/** The macOS menu bar strip, with Blink sitting on the right. */
export function MenuBar({ active = false }: { active?: boolean }) {
  return (
    <div className="flex h-7 items-center justify-between px-3 text-[0.72rem] text-ink-2">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-ink" aria-hidden><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.3 1.2 9.7.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.3 1.3-2.7 1.3-2.7s-2.6-1-2.6-3.9ZM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.9-1 2.9 1 .1 2.1-.5 2.8-1.4Z" /></svg>
        <span className="font-semibold text-ink">Notes</span>
        <span className="hidden sm:inline">File</span><span className="hidden sm:inline">Edit</span><span className="hidden sm:inline">View</span>
      </div>
      <div className="flex items-center gap-3">
        <span className={`inline-flex items-center gap-1 rounded px-1 py-0.5 transition-colors duration-200 ${active ? "bg-ink text-white" : "text-ink"}`}><BlinkMark className="h-3.5 w-3.5" /></span>
        <span>Sun 9:41</span>
      </div>
    </div>
  );
}

export function Ribbon({ text, badge, dotClass = "bg-[#E4574D]" }: { text: string; badge: string; dotClass?: string }) {
  return (
    <div className="glass-dark ribbon-in mx-auto flex max-w-[92%] items-center gap-3 rounded-lg px-3.5 py-2 text-white">
      <span className="inline-flex flex-none items-center gap-1.5 text-[0.62rem] text-white/70"><span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />{badge}</span>
      <span className="truncate text-[0.82rem] leading-snug">{text}</span>
    </div>
  );
}
