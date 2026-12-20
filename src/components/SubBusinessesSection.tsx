import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Plus, RotateCcw } from 'lucide-react';
import { type SubBusiness } from '../data/brandData';
import { scrollToTarget } from '../utils/scrollEngine';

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

  const divisions = useMemo(() => {
    const unique = Array.from(new Set(subBusinesses.map((b) => b.division)));
    return ['All', ...unique];
  }, [subBusinesses]);

  const filteredBusinesses = useMemo(() => {
    if (activeDivision === 'All') return subBusinesses;
    return subBusinesses.filter((b) => b.division === activeDivision);
  }, [subBusinesses, activeDivision]);

  const handleSectionAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    scrollToTarget(href, { duration: 1.0 });
  };

  return (
    <section
      id="ventures"
      data-surface="dark"
      aria-labelledby="ventures-heading"
      className="scroll-mt-16 bg-[#0B0A09] py-24 text-[#F2ECE1] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Editorial Directory Header */}
        <div
          data-reveal
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="tabular-readout text-xs text-[#E2BE72]">04</span>
              <span
                aria-hidden="true"
                className="hairline-gold-dark w-8 shrink-0"
              />
            </div>
            <h2
              id="ventures-heading"
              className="mt-4 font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#F2ECE1]"
            >
              Houses under Royal African Pride
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#B5ACA0]">
              An expanding umbrella of businesses rooted in craft, hospitality,
              and modern African heritage.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasCustomAdditions && (
              <button
                type="button"
                onClick={onResetVentures}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-[#F2ECE1]/18 px-4 text-sm font-medium text-[#B5ACA0] transition-[border-color,color,transform] duration-150 hover:border-[#F2ECE1]/36 hover:text-[#F2ECE1] active:scale-[0.97] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Reset list</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenAddVenture}
              className="inline-flex h-11 items-center gap-2 rounded-md bg-[#CFA34B] px-5 text-sm font-medium text-[#0B0A09] transition-[background-color,transform] duration-150 hover:bg-[#DFB763] active:scale-[0.97] whitespace-nowrap cursor-pointer"
            >
              <Plus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Add venture</span>
            </button>
          </div>
        </div>

        {/* Division Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-[#F2ECE1]/10 py-3.5">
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
                  className={`h-9 rounded-md px-3.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-[#F2ECE1] text-[#0B0A09]'
                      : 'text-[#B5ACA0] hover:bg-[#171512] hover:text-[#F2ECE1]'
                  }`}
                >
                  {div === 'All' ? 'All divisions' : div}
                </button>
              );
            })}
          </div>
          <span className="tabular-readout text-xs text-[#847C70]">
            {filteredBusinesses.length}{' '}
            {filteredBusinesses.length === 1 ? 'house' : 'houses'}
          </span>
        </div>

        {/* Hairline Editorial Venture Index */}
        <div
          data-testid="ventures-grid"
          className="divide-y divide-[#F2ECE1]/10 border-b border-[#F2ECE1]/10"
        >
          {filteredBusinesses.map((biz, idx) => (
            <article
              key={biz.id}
              className="group grid grid-cols-1 items-center gap-5 px-3 py-6 transition-colors duration-150 hover:bg-[#141210] sm:px-4 md:grid-cols-12"
            >
              <div className="flex items-start gap-4 md:col-span-4">
                <span className="tabular-readout mt-1.5 text-xs text-[#847C70] transition-colors duration-150 group-hover:text-[#CFA34B]">
                  {biz.accentNumeral || String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="text-xs font-medium text-[#E2BE72]">
                    {biz.division}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-[#F2ECE1] sm:text-[28px]">
                    {biz.name}
                  </h3>
                </div>
              </div>

              <div className="md:col-span-5">
                <p className="text-sm font-medium text-[#F2ECE1]">
                  {biz.tagline}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#B5ACA0]">
                  {biz.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 md:col-span-3 md:flex-col md:items-end md:justify-center">
                <span className="inline-flex items-center gap-2 text-xs text-[#B5ACA0]">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      biz.status === 'Active'
                        ? 'bg-[#CFA34B]'
                        : 'bg-[#847C70]'
                    }`}
                  />
                  <span>{biz.status}</span>
                </span>

                {biz.sectionHref ? (
                  <a
                    href={biz.sectionHref}
                    onClick={(e) => handleSectionAnchor(e, biz.sectionHref!)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E2BE72] transition-colors duration-150 hover:text-[#F2ECE1] whitespace-nowrap"
                  >
                    <span>{biz.ctaLabel}</span>
                    <ArrowUpRight className="h-[15px] w-[15px]" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onInquireVenture(biz.name)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E2BE72] transition-colors duration-150 hover:text-[#F2ECE1] whitespace-nowrap cursor-pointer"
                  >
                    <span>{biz.ctaLabel}</span>
                    <ArrowUpRight className="h-[15px] w-[15px]" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Dashed Invitation Card to Launch a New Division */}
        <button
          type="button"
          data-reveal
          onClick={onOpenAddVenture}
          className="group mt-8 flex w-full flex-col items-start justify-between gap-4 rounded-xl border border-dashed border-[#F2ECE1]/18 bg-[#11100E] p-6 text-left transition-[border-color,background-color,transform] duration-150 hover:border-[#CFA34B]/55 hover:bg-[#171512] active:scale-[0.99] sm:flex-row sm:items-center cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#CFA34B]/40 text-[#CFA34B] transition-colors duration-150 group-hover:bg-[#CFA34B] group-hover:text-[#0B0A09]">
              <Plus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div>
              <span className="block font-display text-xl font-medium text-[#F2ECE1]">
                Launch a new house division
              </span>
              <span className="mt-0.5 block text-sm text-[#B5ACA0]">
                Add skincare, apparel, fragrance, or hospitality ventures
                directly into the directory.
              </span>
            </div>
          </div>
          <span className="text-sm font-medium text-[#E2BE72] whitespace-nowrap">
            Add venture
          </span>
        </button>
      </div>
    </section>
  );
}
