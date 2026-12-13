import { useEffect, useRef } from "react";
import { APP_SETTINGS_URL, DOWNLOAD_URL, useLang } from "../../i18n";
import { PrimaryButton, SectionHead, Wordmark } from "./ui";

export function Promise() {
  const { t } = useLang();
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-[1200px] px-gutter py-section">
        <SectionHead id="privacy" eyebrow={t.promise.eyebrow} headline={t.promise.headline} />
        <ol className="reveal-stagger mt-12 grid gap-px overflow-hidden rounded-card border border-line bg-line md:mt-16 md:grid-cols-3">
          {t.promise.items.map((p, i) => (
            <li key={p.title} className="bg-surface p-7 md:p-9">
              <span className="text-[3rem] font-light leading-none tracking-[-0.04em] text-accent">{i + 1}</span>
              <h3 className="mt-6 text-[1.08rem] font-semibold tracking-[-0.01em] text-ink">{p.title}</h3>
              <p className="mt-3 text-[0.94rem] leading-[1.75] text-ink-2">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FinalCta({ onDownload }: { onDownload: () => void }) {
  const { t } = useLang();
  return (
    <section className="border-t border-line bg-surface">
      <div className="reveal mx-auto max-w-[1200px] px-gutter py-section text-center">
        <h2 className="text-step-5 font-semibold leading-[1.15] tracking-[-0.03em] text-ink">{t.cta.headline}</h2>
        <p className="mt-4 text-step-0 text-ink-2">{t.cta.sub}</p>
        <div className="mt-9"><PrimaryButton href={DOWNLOAD_URL} onClick={onDownload} className="px-8">{t.cta.button}</PrimaryButton></div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-gutter py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <Wordmark />
          <p className="text-[0.82rem] text-ink-3">{t.footer.copyright}</p>
          <p className="text-[0.8rem] text-ink-3">
            {t.footer.installed}{" "}
            <a href={APP_SETTINGS_URL} className="text-ink-2 underline underline-offset-4 transition-colors duration-200 hover:text-ink">{t.footer.openApp}</a>
          </p>
        </div>
        <nav className="flex gap-6 text-[0.86rem] text-ink-2" aria-label="footer">
          {t.footer.links.map((l) => <a key={l} href="#top" className="transition-colors duration-200 hover:text-ink">{l}</a>)}
        </nav>
      </div>
    </footer>
  );
}

export function DownloadModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLang();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      className="m-auto w-[min(92vw,28rem)] rounded-card border border-line bg-surface p-0 text-ink shadow-3 backdrop:bg-ink/30 backdrop:backdrop-blur-[2px]"
    >
      <div className="p-7">
        <div className="flex items-center gap-2 text-[0.82rem] font-medium text-accent">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent/10">
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden><path d="M8 2v8m0 0 3-3M8 10 5 7M3 13h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          {t.modal.version}
        </div>
        <h2 className="mt-3 text-step-2 font-semibold tracking-[-0.02em]">{t.modal.title}</h2>

        <div className="mt-5 rounded-control border border-line bg-ground px-4 py-3.5">
          <p className="text-[0.84rem] font-semibold text-ink">{t.modal.guideTitle}</p>
          <p className="mt-1.5 text-[0.88rem] leading-[1.7] text-ink-2">{t.modal.guide}</p>
        </div>

        <ol className="mt-5 space-y-2.5">
          {t.modal.steps.map((step, i) => (
            <li key={step} className="flex gap-3 text-[0.88rem] leading-[1.65] text-ink-2">
              <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full border border-line text-[0.7rem] font-medium text-ink">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>

        <div className="mt-6 flex items-center justify-between gap-4 text-[0.84rem]">
          <p className="text-ink-3">
            {t.modal.retry}{" "}
            <a href={DOWNLOAD_URL} download className="text-ink-2 underline underline-offset-4 transition-colors duration-200 hover:text-ink">{t.modal.retryLink}</a>
          </p>
          <button type="button" onClick={onClose} className="min-h-9 rounded-full bg-ink px-4 font-medium text-white transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{t.modal.close}</button>
        </div>
      </div>
    </dialog>
  );
}
