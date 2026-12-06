import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import Reveal from './Reveal';

interface Screen {
  id: string;
  area: string;
  title: string;
  detail: string;
  proof?: string;
  image: string;
}

// Facts come from public/assets/Duc-Resume.md (Walmart Global Tech section).
const SCREENS: Screen[] = [
  {
    id: 'seller-carousel',
    area: 'Seller discovery',
    title: 'LocalFinds seller carousel',
    detail: 'Local seller cards with delivery and pickup estimates and category tags.',
    proof: 'Reused on 3 pages',
    image: 'assets/walmart/seller_carouselv2.png',
  },
  {
    id: 'seller-grid',
    area: 'Seller discovery',
    title: 'LocalFinds seller grid',
    detail: 'The full list of nearby sellers, built from the same reusable components as the carousel.',
    proof: 'Reused on 3 pages',
    image: 'assets/walmart/all_seller_grid.png',
  },
  {
    id: 'landing-banner',
    area: 'Landing page',
    title: 'LocalFinds landing banner',
    detail: 'Category navigation and promotions at the top of the LocalFinds landing page.',
    proof: 'Reused on 4 pages',
    image: 'assets/walmart/lmp_banner.png',
  },
  {
    id: 'landing-faq',
    area: 'Landing page',
    title: 'Landing page FAQ',
    detail: 'Answers to common shopper questions, part of the same landing-page banner work.',
    proof: 'Reused on 4 pages',
    image: 'assets/walmart/lmp_faq.png',
  },
  {
    id: 'fulfillment',
    area: 'Checkout path',
    title: 'Fulfillment selection',
    detail: 'Shipping, pickup, and delivery options with fees, seller details, and return eligibility.',
    image: 'assets/walmart/pickup_exp.png',
  },
  {
    id: 'resold-details',
    area: 'Product page',
    title: 'Walmart Resold details',
    detail: 'Item condition and seller rating, shown together on the product page.',
    image: 'assets/walmart/topHighLight.png',
  },
  {
    id: 'condition-sheet',
    area: 'Product page',
    title: 'Condition-details sheet',
    detail: 'A bottom sheet that explains each item condition before the shopper buys.',
    image: 'assets/walmart/other_condition_bottomsheet.png',
  },
  {
    id: 'savings-checkbox',
    area: 'Search',
    title: 'Search-tile savings checkbox',
    detail: 'Shoppers claim a discount on the search tile, and the cart applies it automatically.',
    image: 'assets/walmart/extra_saving_search.png',
  },
];

const pad = (n: number) => String(n).padStart(2, '0');

const ShippedScreens: React.FC = () => {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduceMotion = useReducedMotion();
  const screen = SCREENS[active];

  // On narrow screens the list is a horizontal chip row: keep the selected chip visible.
  useEffect(() => {
    const tab = tabRefs.current[active];
    const row = tab?.parentElement;
    if (!tab || !row || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: tab.offsetLeft - row.offsetLeft - 16, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [active, reduceMotion]);

  const select = (index: number, focus = false) => {
    window.getSelection()?.removeAllRanges();
    const next = (index + SCREENS.length) % SCREENS.length;
    setDirection(next > active || (active === SCREENS.length - 1 && next === 0) ? 1 : -1);
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onTabKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: SCREENS.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key], true);
    }
  };

  const slide = reduceMotion ? 0 : 48;

  return (
    <section id="shipped" className="relative overflow-hidden py-20 md:py-32" aria-labelledby="shipped-title">
      <div
        className="pointer-events-none absolute right-[-10%] top-1/3 h-[480px] w-[480px] rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Shipped in the Walmart app
          </p>
          <h2 id="shipped-title" className="mt-4 max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
            Do not take my word for it. Tap a feature.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Eight Android screens I built for Walmart marketplace shoppers. Red boxes mark the parts I built.
          </p>
        </Reveal>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16">
          {/* Feature list */}
          <div
            role="tablist"
            aria-label="Shipped Android features"
            aria-orientation="vertical"
            className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-2 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {SCREENS.map((item, index) => {
              const selected = index === active;
              const showArea = index === 0 || SCREENS[index - 1].area !== item.area;
              return (
                <React.Fragment key={item.id}>
                  {showArea && (
                    <span className="hidden pt-4 font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted first:pt-0 lg:block" aria-hidden="true">
                      {item.area}
                    </span>
                  )}
                  <button
                    ref={(el) => { tabRefs.current[index] = el; }}
                    type="button"
                    role="tab"
                    id={`shipped-tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls="shipped-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(index)}
                    onKeyDown={onTabKeyDown}
                    className={`group relative shrink-0 snap-start rounded-2xl border text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:w-full ${
                      selected
                        ? 'border-accent/60 bg-accent/[0.08]'
                        : 'border-white/10 bg-secondary/40 hover:border-white/25 hover:bg-secondary'
                    }`}
                  >
                    <span className="flex items-center gap-4 px-4 py-3 lg:px-5 lg:py-4">
                      <span className={`font-display text-sm font-semibold tabular-nums ${selected ? 'text-accent' : 'text-muted'}`}>
                        {pad(index + 1)}
                      </span>
                      <span className={`whitespace-nowrap font-semibold lg:whitespace-normal lg:text-lg ${selected ? 'text-white' : 'text-text/80 group-hover:text-white'}`}>
                        {item.title}
                      </span>
                      {item.proof && (
                        <span className="ml-auto hidden shrink-0 rounded-full bg-white/5 px-2.5 py-1 text-xs font-medium text-muted lg:inline">
                          {item.proof}
                        </span>
                      )}
                    </span>
                    {selected && (
                      <span className="hidden px-5 pb-4 pl-[3.6rem] text-base leading-relaxed text-muted lg:block">
                        {item.detail}
                      </span>
                    )}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          {/* Phone */}
          <div className="lg:sticky lg:top-28">
            <div
              id="shipped-panel"
              role="tabpanel"
              aria-labelledby={`shipped-tab-${screen.id}`}
              className="mx-auto w-full max-w-[300px] select-none lg:max-w-[340px]"
            >
              <div className="relative rounded-[2.75rem] border border-white/15 bg-[#0a0b09] p-3 shadow-[0_40px_80px_-30px_rgba(196,243,107,0.35)]">
                <div className="absolute left-1/2 top-5 z-20 h-4 w-4 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10" aria-hidden="true" />
                <div className="relative aspect-[1008/2244] overflow-hidden rounded-[2.1rem] bg-white">
                  <AnimatePresence initial={false} custom={direction} mode="popLayout">
                    <motion.img
                      draggable={false}
                      key={screen.id}
                      src={screen.image}
                      alt={`${screen.title} in the Walmart Android app. ${screen.detail}`}
                      loading="lazy"
                      custom={direction}
                      initial={{ opacity: 0, x: direction * slide }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -slide }}
                      transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => select(active - 1)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  aria-label="Previous screen"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <p className="font-display text-sm tabular-nums text-muted" aria-live="polite">
                  <span className="text-white">{pad(active + 1)}</span> / {pad(SCREENS.length)} · {screen.area}
                </p>
                <button
                  type="button"
                  onClick={() => select(active + 1)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  aria-label="Next screen"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>

              <p className="mt-4 text-center text-base leading-relaxed text-muted lg:hidden">
                {screen.detail}
                {screen.proof && <span className="mt-1 block text-sm font-semibold text-accent">{screen.proof}</span>}
              </p>
            </div>
          </div>
        </div>

        {/* Conversion strip */}
        <Reveal>
          <div className="mt-16 flex flex-col gap-6 rounded-3xl border border-white/10 bg-secondary/60 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <p className="font-display text-2xl font-semibold text-white">Need someone who ships screens like these?</p>
              <p className="mt-2 text-muted">Email goes straight to me. The 60-second brief has the rest.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-primary transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Start a conversation <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a
                href="#brief"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                60-second brief <Zap size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ShippedScreens;
