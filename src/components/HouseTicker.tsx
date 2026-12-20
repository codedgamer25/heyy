import React from 'react';

const HOUSE_ITEMS = [
  'Royal Headmistress',
  'Glueless HD Lace',
  'Single-Donor Raw Virgin',
  'Royal Empress Studio',
  'Royal African Kitchen',
  'Smoky Party Jollof',
  'Private Banquet Catering',
  'Royal Heritage Atelier',
];

/**
 * Quiet editorial hairline marquee connecting the brand overview plinth
 * to the individual house chapters (GPU translate3d, pauses on hover).
 */
export function HouseTicker() {
  return (
    <div
      aria-label="Royal African Pride houses and crafts"
      className="house-ticker-wrap relative overflow-hidden border-y border-[#F2ECE1]/10 bg-[#0D0B09] py-3.5 text-[#A89F91]"
    >
      <div className="house-ticker-track">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className="flex shrink-0 items-center"
          >
            {HOUSE_ITEMS.map((label) => (
              <span
                key={`${dup}-${label}`}
                className="inline-flex items-center whitespace-nowrap px-7 text-[11px] font-medium uppercase tracking-[0.22em]"
              >
                <span className="transition-colors hover:text-[#E5C170]">
                  {label}
                </span>
                <span
                  aria-hidden="true"
                  className="ml-7 inline-block h-1 w-1 rotate-45 bg-[#CFA34B]/70"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
