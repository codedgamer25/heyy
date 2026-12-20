import React, { useEffect, useRef } from 'react';
import { BRAND_CONFIG, PRIMARY_NAV_ITEMS } from '../data/brandData';
import { fitText, scrollToTarget } from '../utils/scrollEngine';

interface FooterProps {
  onOpenInquiry: (businessName: string) => void;
}

export function Footer({ onOpenInquiry }: FooterProps) {
  const wordmarkRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    return fitText(wordmarkRef.current, {
      minFontSizePx: 28,
      maxFontSizePx: 148,
    });
  }, []);

  const handleFooterJump = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    if (id === 'overview') {
      scrollToTarget(0, { duration: 1.0 });
      return;
    }
    scrollToTarget(`#${id}`, { duration: 1.0 });
  };

  return (
    <footer
      data-surface="dark"
      className="border-t border-[#F2ECE1]/10 bg-[#0B0A09] text-[#B5ACA0]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 py-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-medium tracking-[-0.01em] text-[#F2ECE1]">
              {BRAND_CONFIG.umbrellaName}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#B5ACA0]">
              A modular luxury house uniting Royal Headmistress hair, Royal
              African Kitchen catering, and emerging heritage ventures.
            </p>
            <button
              type="button"
              onClick={() => onOpenInquiry('Royal African Pride')}
              className="mt-6 inline-flex h-10 items-center justify-center rounded-md border border-[#F2ECE1]/18 px-4 text-sm font-medium text-[#F2ECE1] transition-[border-color,color,transform] duration-150 hover:border-[#CFA34B]/60 hover:text-[#E2BE72] active:scale-[0.97] cursor-pointer"
            >
              Start an inquiry
            </button>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium text-[#847C70]">Explore</p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 flex flex-col items-start gap-2.5 text-sm"
            >
              {PRIMARY_NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleFooterJump(e, item.id)}
                  className="text-[#B5ACA0] transition-colors duration-150 hover:text-[#F2ECE1]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium text-[#847C70]">Concierge</p>
            <div className="mt-4 flex flex-col items-start gap-2.5 text-sm">
              <button
                type="button"
                onClick={() => onOpenInquiry('Royal Headmistress')}
                className="text-left text-[#B5ACA0] transition-colors duration-150 hover:text-[#E2BE72] cursor-pointer"
              >
                Custom wig consultation
              </button>
              <button
                type="button"
                onClick={() => onOpenInquiry('Royal African Kitchen Catering')}
                className="text-left text-[#B5ACA0] transition-colors duration-150 hover:text-[#E2BE72] cursor-pointer"
              >
                Private banquet catering
              </button>
              <button
                type="button"
                onClick={() => onOpenInquiry('Royal African Pride')}
                className="text-left text-[#B5ACA0] transition-colors duration-150 hover:text-[#E2BE72] cursor-pointer"
              >
                New venture partnership
              </button>
            </div>
          </div>
        </div>

        {/* Quiet Full-Width Architectural Wordmark Band */}
        <div className="overflow-hidden border-t border-[#F2ECE1]/10 pt-8 pb-4 text-center">
          <p
            ref={wordmarkRef}
            aria-hidden="true"
            className="inline-block select-none whitespace-nowrap font-display font-medium leading-[0.88] tracking-[-0.02em] text-[#F2ECE1]/[0.07]"
          >
            {BRAND_CONFIG.umbrellaName}
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-2 border-t border-[#F2ECE1]/10 py-6 text-xs text-[#847C70] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_CONFIG.umbrellaName} ·
            Hair, kitchen &amp; heritage ventures
          </p>
          <p>Royal Headmistress · Royal Empress · Royal African Kitchen</p>
        </div>
      </div>
    </footer>
  );
}
