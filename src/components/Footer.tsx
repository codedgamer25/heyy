import React from 'react';
import { BRAND_CONFIG, PRIMARY_NAV_ITEMS } from '../data/brandData';
import { scrollToTarget } from '../utils/scrollEngine';

interface FooterProps {
  onOpenInquiry: (businessName: string) => void;
}

export function Footer({ onOpenInquiry }: FooterProps) {
  const handleFooterJump = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    if (id === 'overview') {
      scrollToTarget(0, { duration: 1.35 });
      return;
    }
    if (id === 'royal-kitchen') {
      const el = document.getElementById('royal-kitchen');
      if (el) {
        const span = Math.max(el.offsetHeight - window.innerHeight, 0);
        scrollToTarget(el.offsetTop + span * 0.34, { duration: 1.4 });
        return;
      }
    }
    scrollToTarget(`#${id}`, { duration: 1.35 });
  };

  return (
    <footer className="bg-woven-obsidian border-t border-[#F2ECE1]/10 py-10 text-[#A89F91]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
        <p className="text-[11px] uppercase tracking-[0.16em]">
          &copy; {new Date().getFullYear()} {BRAND_CONFIG.umbrellaName} · Royal Headmistress, Royal Kitchen &amp; House Ventures
        </p>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-[11px] font-medium uppercase tracking-[0.18em]"
        >
          {PRIMARY_NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleFooterJump(e, item.id)}
              className="transition-colors hover:text-[#E5C170] whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => onOpenInquiry('Royal African Pride')}
            className="font-semibold text-[#E5C170] transition-colors hover:text-[#F2ECE1] whitespace-nowrap cursor-pointer"
          >
            Contact House
          </button>
        </nav>
      </div>
    </footer>
  );
}
