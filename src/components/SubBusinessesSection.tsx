import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Plus, RotateCcw } from 'lucide-react';
import { BRAND_CONFIG, type SubBusiness } from '../data/brandData';
import { computeWordmarkReveal } from '../utils/parallaxScroll';
import {
  fitText,
  isReducedMotion,
  onFrame,
  scrollToTarget,
} from '../utils/scrollEngine';

interface SubBusinessesSectionProps {
  subBusinesses: SubBusiness[];
  hasCustomAdditions: boolean;
  onOpenAddVenture: () => void;
  onResetVentures: () => void;
  onInquireVenture: (businessName: string) => void;
}

export function SubBusinessesSection({
  subBusinesses,
  hasCustomAdditions,
  onOpenAddVenture,
  onResetVentures,
  onInquireVenture,
}: SubBusinessesSectionProps) {
  const [activeDivision, setActiveDivision] = useState<string>('All');
  const mastheadWrapRef = useRef<HTMLDivElement>(null);
  const mastheadTextRef = useRef<HTMLParagraphElement>(null);

  const divisions = useMemo(() => {
    const unique = Array.from(new Set(subBusinesses.map((b) => b.division)));
    return ['All', ...unique];
  }, [subBusinesses]);

  const filteredBusinesses = useMemo(() => {
    if (activeDivision === 'All') return subBusinesses;
    return subBusinesses.filter((b) => b.division === activeDivision);
  }, [subBusinesses, activeDivision]);

  // Scrolltide measured edge-to-edge wordmark sizing (patterns/type.md)
  useEffect(() => {
    return fitText(mastheadTextRef.current, {
      minFontSizePx: 26,
      maxFontSizePx: 158,
    });
  }, []);

  // Scroll-scrubbed stitched left-to-right reveal of monumental gold bottom wordmark (00:41-00:43)
  useEffect(() => {
    if (typeof window === 'undefined' || isReducedMotion()) return;
    let lastRaw = -1;

    return onFrame(() => {
      const wrap = mastheadWrapRef.current;
      const text = mastheadTextRef.current;
      if (!wrap || !text) return;

      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.top > vh + 120 && lastRaw >= 0) return;

      // Progress 0 as masthead enters viewport bottom -> 1 as it settles cleanly above footer
      const raw = (vh - rect.top) / Math.max(rect.height + vh * 0.28, 1);
      const clamped = Math.max(0, Math.min(1, raw));
      if (Math.abs(clamped - lastRaw) < 0.0005) return;
      lastRaw = clamped;

      const state = computeWordmarkReveal(clamped);
      text.style.clipPath = `inset(0 ${state.clipRightPct.toFixed(2)}% 0 0)`;
      text.style.transform = `translate3d(0, ${state.translateYPx.toFixed(
        2
      )}px, 0)`;
    });
  }, []);

  const handleSectionAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    if (href === '#royal-kitchen') {
      const el = document.getElementById('royal-kitchen');
      if (el) {
        const span = Math.max(el.offsetHeight - window.innerHeight, 0);
        scrollToTarget(el.offsetTop + span * 0.34, { duration: 1.4 });
        return;
      }
    }
    scrollToTarget(href, { duration: 1.35 });
  };

  return (
    <section
      id="ventures"
      aria-labelledby="ventures-heading"
      className="bg-woven-obsidian relative pt-24 text-[#F2ECE1] sm:pt-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* ====================================================================
            CHAPTER 5: EDITORIAL HOUSE DIRECTORY
            ==================================================================== */}
        <div
          data-reveal
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <h2
              id="ventures-heading"
              className="font-display text-[clamp(2.4rem,4.6vw,4.2rem)] font-medium leading-[0.98] tracking-[-0.02em] text-[#F5EFE6]"
            >
              Houses under{' '}
              <em className="font-normal italic text-[#E5C170]">Royal African Pride</em>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#A89F91] sm:text-base">
              An expanding umbrella of businesses rooted in craft, hospitality, and modern African heritage.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasCustomAdditions && (
              <button
                type="button"
                onClick={onResetVentures}
                className="inline-flex min-h-11 items-center gap-2 border border-[#F2ECE1]/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A89F91] transition-all duration-150 hover:border-[#F2ECE1]/45 hover:text-[#F2ECE1] active:scale-[0.985] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset List</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenAddVenture}
              className="inline-flex min-h-11 items-center gap-2 bg-[#CFA34B] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B0A09] transition-all duration-150 hover:bg-[#E5C170] active:scale-[0.985] whitespace-nowrap cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Sub-Business</span>
            </button>
          </div>
        </div>

        {/* Interactive Division Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-[#F2ECE1]/12 py-3.5">
          <div
            role="tablist"
            aria-label="Filter houses by division"
            className="flex flex-wrap items-center gap-2"
          >
            {divisions.map((div) => {
              const selected = activeDivision === div;
              return (
                <button
                  key={div}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveDivision(div)}
                  className={`min-h-8 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-[#CFA34B] font-semibold text-[#0B0A09]'
                      : 'border border-[#F2ECE1]/15 text-[#A89F91] hover:border-[#CFA34B]/50 hover:text-[#F2ECE1]'
                  }`}
                >
                  {div === 'All' ? 'All Divisions' : div}
                </button>
              );
            })}
          </div>
          <span className="tabular-readout text-[11px] uppercase tracking-[0.16em] text-[#8F877B]">
            {filteredBusinesses.length}{' '}
            {filteredBusinesses.length === 1 ? 'House' : 'Houses'}
          </span>
        </div>

        {/* <!-- ADD SUB-BUSINESS --> Full-Width Hairline Editorial Venture Index */}
        <div
          data-testid="ventures-grid"
          className="divide-y divide-[#F2ECE1]/12 border-b border-[#F2ECE1]/12"
        >
          {filteredBusinesses.map((biz, idx) => (
            <article
              key={biz.id}
              className="group grid grid-cols-1 items-center gap-5 py-7 transition-colors hover:bg-[#13110E] sm:px-4 md:grid-cols-12"
            >
              {/* Col 1: Zero-Padded Index + Editorial Name */}
              <div className="flex items-start gap-4 md:col-span-4">
                <span className="tabular-readout mt-1 text-xs text-[#6F685E] transition-colors group-hover:text-[#CFA34B]">
                  {biz.accentNumeral || String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#CFA34B]">
                    {biz.division}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-[#F5EFE6] transition-colors group-hover:text-[#E5C170] sm:text-3xl">
                    {biz.name}
                  </h3>
                </div>
              </div>

              {/* Col 2: Tagline + Concise Description */}
              <div className="md:col-span-5">
                <p className="font-display text-lg italic text-[#DED6C9]">
                  {biz.tagline}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A89F91]">
                  {biz.description}
                </p>
              </div>

              {/* Col 3: Status + Action */}
              <div className="flex items-center justify-between gap-4 md:col-span-3 md:flex-col md:items-end md:justify-center">
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#8F877B]">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      biz.status === 'Active'
                        ? 'bg-[#CFA34B]'
                        : 'border border-[#8F877B]'
                    }`}
                  />
                  <span>{biz.status}</span>
                </span>

                {biz.sectionHref ? (
                  <a
                    href={biz.sectionHref}
                    onClick={(e) => handleSectionAnchor(e, biz.sectionHref!)}
                    className="inline-flex items-center gap-1.5 border-b border-[#CFA34B]/55 pb-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5C170] transition-colors hover:border-[#F2ECE1] hover:text-[#F2ECE1] whitespace-nowrap"
                  >
                    <span>{biz.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onInquireVenture(biz.name)}
                    className="inline-flex items-center gap-1.5 border-b border-[#CFA34B]/55 pb-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5C170] transition-colors hover:border-[#F2ECE1] hover:text-[#F2ECE1] whitespace-nowrap cursor-pointer"
                  >
                    <span>{biz.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Clean Architectural Invitation Row for Adding a New Division */}
        <button
          type="button"
          data-reveal
          onClick={onOpenAddVenture}
          className="group mt-6 flex w-full flex-col items-start justify-between gap-4 border border-[#F2ECE1]/14 bg-[#100E0C] px-6 py-6 text-left transition-all duration-150 hover:border-[#CFA34B]/60 hover:bg-[#151310] active:scale-[0.995] sm:flex-row sm:items-center cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#CFA34B]/40 text-[#CFA34B] transition-colors group-hover:bg-[#CFA34B] group-hover:text-[#0A0908]">
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <span className="block font-display text-xl font-medium text-[#F5EFE6]">
                Launch a New House Division
              </span>
              <span className="mt-0.5 block text-xs text-[#A89F91]">
                Add Skincare, Apparel, Fragrance, or Hospitality ventures directly into the directory.
              </span>
            </div>
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5C170] whitespace-nowrap">
            Add Business →
          </span>
        </button>
      </div>

      {/* ====================================================================
          MONUMENTAL FULL-WIDTH WOVEN GOLD BRAND MASTHEAD (00:41-00:46)
          Edge-to-edge measured with Scrolltide fitText() + scroll-scrubbed unveil
          ==================================================================== */}
      <div
        ref={mastheadWrapRef}
        className="mt-24 overflow-hidden border-t border-[#F2ECE1]/10 px-4 pt-12 pb-6 text-center sm:mt-32 sm:px-8"
      >
        <p
          ref={mastheadTextRef}
          aria-hidden="true"
          className="inline-block select-none whitespace-nowrap font-display font-medium uppercase leading-[0.86] tracking-[0.04em] text-[#CFA34B]/90 will-change-transform"
          style={{ marginRight: '-0.04em' }}
        >
          {BRAND_CONFIG.umbrellaName}
        </p>
      </div>
    </section>
  );
}
