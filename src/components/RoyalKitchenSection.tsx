import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { KITCHEN_OFFERINGS, type KitchenCategory } from '../data/brandData';
import { filterKitchenOfferings } from '../utils/catalogLogic';
import { SafeMediaImage } from './Parallax3D';

interface RoyalKitchenSectionProps {
  onInquireKitchen: (dishName: string) => void;
}

const KITCHEN_TABS: { id: KitchenCategory; label: string }[] = [
  { id: 'all', label: 'All offerings' },
  { id: 'signature', label: 'Signature dishes' },
  { id: 'catering', label: 'Event catering' },
  { id: 'drinks', label: 'Drinks & tonics' },
];

export function RoyalKitchenSection({
  onInquireKitchen,
}: RoyalKitchenSectionProps) {
  const [category, setCategory] = useState<KitchenCategory>('all');
  const offerings = filterKitchenOfferings(KITCHEN_OFFERINGS, category);

  return (
    <section
      id="royal-kitchen"
      data-surface="light"
      aria-labelledby="royal-kitchen-heading"
      className="scroll-mt-16 border-y border-[#1A1612]/10 bg-[#F4EFE6] py-24 text-[#1A1612] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Editorial Header */}
        <div
          data-reveal
          className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="tabular-readout text-xs text-[#8A641A]">03</span>
              <span
                aria-hidden="true"
                className="hairline-gold-light w-8 shrink-0"
              />
            </div>
            <h2
              id="royal-kitchen-heading"
              className="mt-4 font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#1A1612]"
            >
              Royal African Kitchen
            </h2>
            <p className="mt-4 max-w-xl text-base leading-[1.65] text-[#595147]">
              Slow-simmered heritage recipes, smoky Jollof platters, charred
              beef suya, and celebratory banquet catering prepared fresh to
              order.
            </p>
          </div>

          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <button
              type="button"
              onClick={() => onInquireKitchen('Royal African Kitchen Catering')}
              className="inline-flex h-11 items-center gap-2 rounded-md bg-[#1A1612] px-5 text-sm font-medium text-[#FAF7F1] transition-[background-color,transform] duration-150 hover:bg-[#2B251E] active:scale-[0.97] whitespace-nowrap cursor-pointer"
            >
              <span>Request catering</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-[#1A1612]/10 py-3.5">
          <div
            role="tablist"
            aria-label="Filter Royal Kitchen offerings"
            className="flex flex-wrap items-center gap-2"
          >
            {KITCHEN_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`h-9 rounded-md px-3.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1A1612] text-[#FAF7F1]'
                      : 'text-[#595147] hover:bg-[#EAE2D4] hover:text-[#1A1612]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <span className="tabular-readout text-xs text-[#786F63]">
            {offerings.length}{' '}
            {offerings.length === 1 ? 'offering' : 'offerings'}
          </span>
        </div>

        {/* Unclipped 2-Column Magazine Culinary Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {offerings.map((dish) => (
            <article
              key={dish.id}
              className="group card-hover-lift flex h-full flex-col overflow-hidden rounded-xl border border-[#1A1612]/10 bg-[#FAF7F1]"
            >
              {dish.image ? (
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#1A1612]">
                  <SafeMediaImage
                    src={dish.image}
                    alt={dish.title}
                    fallbackTitle={dish.title}
                    className="media-hover-zoom h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/10] w-full flex-col items-center justify-center border-b border-[#1A1612]/10 bg-[#EAE2D4] px-6 text-center">
                  <span className="hairline-gold-light mb-4 w-12" />
                  <span className="font-display text-2xl font-medium text-[#1A1612]">
                    {dish.priceNote}
                  </span>
                  <span className="mt-1 text-sm text-[#595147]">
                    {dish.servingInfo}
                  </span>
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                    <span className="font-medium text-[#8A641A]">
                      {dish.priceNote}
                    </span>
                    <span aria-hidden="true" className="text-[#786F63]">
                      ·
                    </span>
                    <span className="text-[#786F63]">{dish.servingInfo}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-medium leading-snug text-[#1A1612] sm:text-[26px]">
                    {dish.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#595147]">
                    {dish.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#1A1612]/10 pt-4">
                  <span className="text-xs text-[#786F63]">
                    {dish.spiceLevel}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onInquireKitchen(`Royal Kitchen: ${dish.title}`)
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1A1612] transition-colors duration-150 hover:text-[#8A641A] whitespace-nowrap cursor-pointer"
                  >
                    <span>Order or inquire</span>
                    <ArrowRight
                      className="h-4 w-4 text-[#8A641A]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Banquet & Private Dining Band */}
        <div
          data-reveal
          className="mt-10 flex flex-col justify-between gap-6 rounded-xl border border-[#1A1612]/10 bg-[#EAE2D4]/75 p-6 sm:p-8 md:flex-row md:items-center"
        >
          <p className="max-w-2xl text-sm leading-relaxed text-[#1A1612] sm:text-[15px]">
            Private banquets &amp; celebration spreads for 25 to 300 guests —
            tailored spice profiles, whole grilled snapper, Egusi, puff-puff,
            and chilled Zobo service.
          </p>
          <button
            type="button"
            onClick={() => onInquireKitchen('Royal African Kitchen Catering')}
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-md bg-[#1A1612] px-5 text-sm font-medium text-[#FAF7F1] transition-[background-color,transform] duration-150 hover:bg-[#2B251E] active:scale-[0.97] whitespace-nowrap cursor-pointer"
          >
            Plan a private banquet
          </button>
        </div>
      </div>
    </section>
  );
}
