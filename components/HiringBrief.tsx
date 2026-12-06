import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Copy, Download, Link2, Linkedin, Mail, X } from 'lucide-react';
import { PROFILE_DATA } from '../constants';
import { useCopy } from './useCopy';

export const BRIEF_HASH = '#brief';

// Every fact comes from public/assets/Duc-Resume.md. Do not add claims the resume does not show.
const SNAPSHOT = [
  { term: 'Now', value: 'Android Developer, Walmart Global Tech', note: 'Dec 2023 to present · remote' },
  { term: 'Led', value: 'Acting Android Tech Lead', note: 'Jul 2026 to Nov 2026' },
  { term: 'Stack', value: 'Kotlin, Java, Android, GraphQL', note: 'MVVM · multi-module Gradle · server-driven UI' },
  { term: 'Before', value: 'Software Developer Intern, BMW of North America', note: 'Backend, data migration, automation' },
  { term: 'Degree', value: 'M.S. Software Engineering, Rutgers', note: 'May 2023' },
  { term: 'Based', value: 'Louisville, KY', note: 'Works remote' },
];

const PROOF = [
  { value: '3 + 4', label: 'pages reuse the LocalFinds carousel and landing banner I built' },
  { value: '~45 min', label: 'cut from each UI automation CI job by sharding and trimming' },
  { value: '~50', label: 'UI tests run daily on the automation foundation I set up' },
  { value: '5–6', label: 'pull requests reviewed each week as the main Android reviewer' },
  { value: '$500K', label: 'annual labor savings from a UiPath bot I optimized at BMW' },
];

const HiringBrief: React.FC = () => {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { copied, copy } = useCopy();
  const { email } = PROFILE_DATA.contact;
  const linkedin = PROFILE_DATA.socials.find((s) => s.platform === 'LinkedIn')?.url;

  // Any link to #brief opens the panel, so the hero, nav, sticky bar, and shared URLs all use plain anchors.
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === BRIEF_HASH) {
        returnFocus.current = document.activeElement as HTMLElement | null;
        setOpen(true);
      }
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    if (window.location.hash === BRIEF_HASH) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    returnFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    const first = panelRef.current?.querySelector<HTMLElement>('[data-autofocus]');
    first?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key !== 'Tab' || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!items.length) return;
      const head = items[0];
      const tail = items[items.length - 1];
      if (event.shiftKey && document.activeElement === head) { event.preventDefault(); tail.focus(); }
      else if (!event.shiftKey && document.activeElement === tail) { event.preventDefault(); head.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  const shareUrl = `${window.location.origin}${window.location.pathname}${BRIEF_HASH}`;
  const subject = encodeURIComponent('Android role: intro from your portfolio');

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center md:items-stretch md:justify-end">
          <motion.button
            type="button"
            aria-label="Close brief"
            tabIndex={-1}
            onClick={close}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="brief-title"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 40, x: 0 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className="relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-secondary shadow-2xl md:max-h-none md:w-[34rem] md:rounded-none md:border-y-0 md:border-r-0"
          >
            <header className="flex items-start justify-between gap-4 border-b border-white/10 px-6 pb-5 pt-6 sm:px-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">60-second brief</p>
                <h2 id="brief-title" className="mt-2 font-display text-3xl font-semibold tracking-[-.03em] text-white">Duc Nguyen</h2>
                <p className="mt-1 text-sm text-muted">Android engineer · Kotlin · marketplace features at scale</p>
              </div>
              <button
                type="button"
                onClick={close}
                data-autofocus
                aria-label="Close brief"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
              <dl className="divide-y divide-white/10 border-y border-white/10">
                {SNAPSHOT.map((row) => (
                  <div key={row.term} className="grid grid-cols-[4.5rem_1fr] gap-3 py-3">
                    <dt className="pt-0.5 text-xs font-semibold uppercase tracking-[.14em] text-muted">{row.term}</dt>
                    <dd>
                      <span className="block font-medium text-white">{row.value}</span>
                      <span className="block text-sm text-muted">{row.note}</span>
                    </dd>
                  </div>
                ))}
              </dl>

              <h3 className="mt-8 font-display text-lg font-semibold text-white">Proof, with numbers</h3>
              <ul className="mt-3 space-y-3">
                {PROOF.map((item) => (
                  <li key={item.label} className="grid grid-cols-[5.5rem_1fr] items-baseline gap-3">
                    <span className="font-display text-xl font-semibold tracking-[-.02em] text-accent">{item.value}</span>
                    <span className="text-sm leading-relaxed text-text">{item.label}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#experience"
                onClick={() => { setOpen(false); history.replaceState(null, '', '#experience'); }}
                className="mt-6 inline-flex text-sm font-semibold text-white underline decoration-accent/70 underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                Read the full experience
              </a>
            </div>

            <footer className="border-t border-white/10 bg-primary/60 px-6 py-5 sm:px-8">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`mailto:${email}?subject=${subject}`}
                  className="col-span-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-5 font-semibold text-primary transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <Mail size={17} aria-hidden="true" /> Email Duc
                </a>
                <button
                  type="button"
                  onClick={() => copy(email, 'email')}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-4 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                >
                  {copied === 'email' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  {copied === 'email' ? 'Email copied' : 'Copy email'}
                </button>
                <a
                  href={PROFILE_DATA.hero.resumeUrl}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-4 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <Download size={16} aria-hidden="true" /> Resume PDF
                </a>
                {linkedin && (
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-4 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <Linkedin size={16} aria-hidden="true" /> LinkedIn
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => copy(shareUrl, 'link')}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-4 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                >
                  {copied === 'link' ? <Check size={16} aria-hidden="true" /> : <Link2 size={16} aria-hidden="true" />}
                  {copied === 'link' ? 'Link copied' : 'Share brief'}
                </button>
              </div>
              <p className="sr-only" role="status" aria-live="polite">
                {copied === 'email' ? 'Email address copied.' : copied === 'link' ? 'Link to this brief copied.' : ''}
              </p>
            </footer>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default HiringBrief;
