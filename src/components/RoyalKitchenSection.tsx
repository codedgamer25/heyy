import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  KITCHEN_OFFERINGS,
  type KitchenCategory,
} from '../data/brandData';
import { filterKitchenOfferings } from '../utils/catalogLogic';
import {
  computeKitchenWipeState,
  computeReelCardFocus,
} from '../utils/parallaxScroll';
import { drive, isReducedMotion } from '../utils/scrollEngine';
import { SafeMediaImage } from './Parallax3D';

interface RoyalKitchenSectionProps {
  onInquireKitchen: (dishName: string) => void;
}

const KITCHEN_TABS: { id: KitchenCategory; label: string }[] = [
  { id: 'all', label: 'All Offerings' },
  { id: 'signature', label: 'Signature Dishes' },
  { id: 'catering', label: 'Event Catering' },
  { id: 'drinks', label: 'Drinks & Tonics' },
];

/**
 * Quiet architectural hairline divider framing top and bottom of the light exhibition.
 */
function ArchitecturalDivider() {
  return (
    <div
      aria-hidden="true"
      className="h-px w-full shrink-0 bg-[#1A1612]/12"
    />
  );
}

export function RoyalKitchenSection({
  onInquireKitchen,
}: RoyalKitchenSectionProps) {
  const [category, setCategory] = useState<KitchenCategory>('all');
  const offerings = filterKitchenOfferings(KITCHEN_OFFERINGS, category);

  const sectionRef = useRef<HTMLElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const darkPeelCurtainRef = useRef<HTMLDivElement>(null);
  const viewportTrackRef = useRef<HTMLDivElement>(null);
  const horizontalRailRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Scrolltide single-loop sideways woven fabric peel + focus-line horizontal reel
  // Active across ALL viewport widths (mobile, preview iframe, and desktop)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = isReducedMotion();
    const curtain = darkPeelCurtainRef.current;
    const rail = horizontalRailRef.current;
    const viewport = viewportTrackRef.current;

    if (reduced) {
      if (curtain) {
        curtain.style.transform = 'translate3d(-110%, 0, 0)';
        curtain.style.pointerEvents = 'none';
      }
      if (rail) rail.style.transform = 'none';
      if (surfaceRef.current) surfaceRef.current.dataset.surface = 'light';
      cardRefs.current.forEach((el) => {
        if (!el) return;
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      mediaRefs.current.forEach((el) => {
        if (!el) return;
        el.style.transform = 'none';
      });
      return;
    }

    return drive(sectionRef.current, (p) => {
      const state = computeKitchenWipeState(p);

      if (surfaceRef.current) {
        surfaceRef.current.dataset.surface = state.navbarIsLight
          ? 'light'
          : 'dark';
      }

      if (curtain) {
        curtain.style.transform = `translate3d(${state.curtainTranslateXPct.toFixed(
          3
        )}%, 0, 0)`;
        curtain.style.pointerEvents = state.wipeT > 0.65 ? 'none' : 'auto';
      }

      if (rail && viewport) {
        const overflowX = Math.max(0, rail.scrollWidth - viewport.clientWidth);
        const shiftX = -(overflowX * state.horizontalRatio);
        rail.style.transform = `translate3d(${shiftX.toFixed(2)}px, 0, 0)`;
      }

      // Scrolltide focus-line reel physics: read all card rects first, then batch writes
      const vw = window.innerWidth || 1440;
      const focusLine = vw < 640 ? 0.5 : 0.44;
      const rects = offerings.map((_, idx) =>
        cardRefs.current[idx]?.getBoundingClientRect() ?? null
      );

      rects.forEach((r, idx) => {
        const cardEl = cardRefs.current[idx];
        const mediaEl = mediaRefs.current[idx];
        if (!r || !cardEl) return;

        const centerX = r.left + r.width / 2;
        const focus = computeReelCardFocus(centerX, vw, focusLine);

        // When only 1 card is filtered in, keep it at full focus cleanly
        if (offerings.length <= 1) {
          cardEl.style.opacity = '1';
          cardEl.style.transform = 'scale(1)';
          if (mediaEl) mediaEl.style.transform = 'scale(1.02)';
        } else {
          cardEl.style.opacity = focus.opacity.toFixed(3);
          cardEl.style.transform = `scale(${focus.scale.toFixed(4)})`;
          if (mediaEl) {
            mediaEl.style.transform = `translate3d(${focus.imageShiftPx.toFixed(
              2
            )}px, 0, 0) scale(1.12)`;
          }
        }
      });
    });
  }, [category, offerings.length]);

  return (
    <section
      id="royal-kitchen"
      ref={sectionRef}
      aria-labelledby="royal-kitchen-heading"
      className="relative h-[260svh] motion-reduce:h-auto"
    >
      {/* Sticky warm woven linen exhibition active across ALL viewport widths */}
      <div
        ref={surfaceRef}
        data-surface="light"
        className="bg-woven-linen sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden text-[#1A1612] motion-reduce:static motion-reduce:h-auto"
      >
        {/* ====================================================================
            SIDEWAYS WOVEN FABRIC PEEL CURTAIN (mirrors 00:32-00:35 reference)
            Peels smoothly right-to-left on scroll at ALL viewport widths
            ==================================================================== */}
        <div
          ref={darkPeelCurtainRef}
          aria-hidden="true"
          className="bg-woven-obsidian pointer-events-none absolute inset-0 z-30 will-change-transform motion-reduce:hidden"
        >
          {/* Frayed Vertical Woven Obsidian & Gold Edge */}
          <div
            className="absolute inset-y-0 left-full w-14"
            style={{
              backgroundImage:
                'repeating-linear-gradient(180deg, #0B0A09 0px, #0B0A09 3px, transparent 3px, transparent 7px, #15120E 7px, #15120E 11px, transparent 11px, transparent 17px, #CFA34B 17px, #CFA34B 19px, transparent 19px, transparent 27px)',
              maskImage:
                'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.82) 45%, rgba(0,0,0,0) 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.82) 45%, rgba(0,0,0,0) 100%)',
            }}
          />
        </div>

        {/* Top Hairline Divider (clears fixed 64px header) */}
        <div className="pt-16">
          <ArchitecturalDivider />
        </div>

        {/* ====================================================================
            CHAPTER 4: WARM ALABASTER HORIZONTAL CULINARY EXHIBITION
            ==================================================================== */}
        <div className="mx-auto flex min-h-0 w-full max-w-7xl flex-1 flex-col justify-center px-4 py-3 sm:px-8 sm:py-4">
          {/* Compact Split Editorial Header */}
          <div className="grid shrink-0 grid-cols-1 items-end gap-2 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-5">
              <h2
                id="royal-kitchen-heading"
                className="font-display text-[clamp(1.75rem,min(4.2vw,5.2svh),3.8rem)] font-medium leading-[0.96] tracking-[-0.02em] text-[#1A1612]"
              >
                Royal African <em className="font-normal italic text-[#8A651D]">Kitchen</em>
              </h2>
            </div>

            <div className="hidden md:col-span-4 md:block">
              <p className="line-clamp-2 text-xs leading-relaxed text-[#5D554A] lg:text-sm">
                Slow-simmered heritage recipes, smoky Jollof platters, charred beef suya, and celebratory banquet catering prepared fresh to order.
              </p>
            </div>

            <div className="flex md:col-span-3 md:justify-end">
              <button
                type="button"
                onClick={() => onInquireKitchen('Royal African Kitchen Catering')}
                className="inline-flex min-h-9 items-center gap-2 bg-[#1A1612] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F3EEE5] transition-all duration-150 hover:bg-[#8A651D] hover:text-[#0B0A09] active:scale-[0.985] whitespace-nowrap cursor-pointer sm:min-h-10 sm:px-5 sm:py-2"
              >
                <span>Request Catering</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Hairline Category Filter Bar + Scrolltide Mono Live Reel Readout */}
          <div
            role="tablist"
            aria-label="Filter Royal Kitchen offerings"
            className="mt-2.5 flex shrink-0 flex-wrap items-center justify-between gap-2.5 border-y border-[#1A1612]/14 py-2 sm:mt-4 sm:py-2.5"
          >
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {KITCHEN_TABS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer sm:min-h-8 sm:px-3.5 sm:text-[11px] sm:tracking-[0.16em] ${
                      active
                        ? 'bg-[#1A1612] text-[#EDE6D8]'
                        : 'border border-[#1A1612]/20 text-[#5D554A] hover:border-[#1A1612] hover:text-[#1A1612]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* <!-- ADD KITCHEN DISH OR CATERING OFFERING -->
              Scrolltide Focus-Line Horizontal Exhibition Rail across ALL widths */}
          <div
            ref={viewportTrackRef}
            className="mt-3 min-h-0 overflow-hidden sm:mt-5"
          >
            <div
              ref={horizontalRailRef}
              className="flex w-max flex-nowrap items-stretch gap-4 will-change-transform sm:gap-6 lg:gap-7"
            >
              {offerings.map((dish, idx) => (
                <div
                  key={dish.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="w-[82vw] max-w-[330px] shrink-0 origin-bottom will-change-transform sm:w-[360px] sm:max-w-none lg:w-[410px]"
                >
                  <article className="group flex h-full flex-col overflow-hidden border border-[#1A1612]/16 bg-[#F4EFE4] shadow-[0_18px_36px_-22px_rgba(26,22,18,0.34)] transition-colors hover:border-[#9C7426]">
                      {dish.image ? (
                        <div className="relative h-[clamp(132px,27svh,240px)] w-full shrink-0 overflow-hidden bg-[#1A1612]">
                          <div
                            ref={(el) => {
                              mediaRefs.current[idx] = el;
                            }}
                            className="h-full w-full will-change-transform"
                          >
                            <SafeMediaImage
                              src={dish.image}
                              alt={dish.title}
                              fallbackTitle={dish.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </div>
                      ) : (
                        /* <!-- REPLACE WITH KITCHEN DISH PHOTO IF DESIRED --> */
                        <div className="flex h-[clamp(132px,27svh,240px)] w-full shrink-0 flex-col items-center justify-center border-b border-[#1A1612]/12 bg-[#EAE2D1] px-5 text-center">
                          <span className="stitch-divider-light mb-3 w-20 opacity-60 sm:mb-4 sm:w-24" />
                          <span className="font-display text-xl font-medium uppercase tracking-[0.04em] text-[#1A1612] sm:text-2xl">
                            {dish.priceNote}
                          </span>
                          <span className="mt-1 font-display text-sm italic text-[#5D554A] sm:text-base">
                            {dish.servingInfo}
                          </span>
                        </div>
                      )}

                      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4 lg:p-5">
                        <div>
                          <div className="flex items-center justify-between gap-3 text-[10px] tracking-[0.08em] uppercase sm:text-[11px]">
                            <span className="font-semibold text-[#8A651D] whitespace-nowrap">
                              {dish.priceNote}
                            </span>
                            <span className="truncate text-[#6B6256]">
                              {dish.servingInfo}
                            </span>
                          </div>

                          <h3 className="mt-1.5 font-display text-[19px] font-semibold leading-snug text-[#1A1612] sm:mt-2 sm:text-[22px]">
                            {dish.title}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5D554A] sm:mt-1.5 sm:text-[13px]">
                            {dish.description}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between border-t border-[#1A1612]/10 pt-2.5 sm:mt-3.5 sm:pt-3">
                          <span className="text-xs text-[#6B6256]">
                            {dish.spiceLevel}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onInquireKitchen(`Royal Kitchen: ${dish.title}`)
                            }
                            className="inline-flex items-center gap-1.5 border-b border-[#8A651D] pb-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1612] transition-colors hover:text-[#8A651D] whitespace-nowrap cursor-pointer"
                          >
                            <span>Order or Inquire</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 text-[#8A651D]"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Hairline Divider */}
        <ArchitecturalDivider />
      </div>
    </section>
  );
}
