import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONFIG, PRIMARY_NAV_ITEMS } from '../data/brandData';
import { scrollToTarget } from '../utils/scrollEngine';

interface NavbarProps {
  activeSection: string;
  isLightSurface: boolean;
  onOpenInquiry: (defaultBusiness?: string) => void;
}

/**
 * Reference-matched adaptive editorial header:
 * Automatically shifts between obsidian and warm bone-linen contrast
 * as the reader moves between alternating dark and linen chapters.
 */
export function Navbar({
  activeSection,
  isLightSurface,
  onOpenInquiry,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const bgClass = isLightSurface
    ? 'bg-[#EDE6D8]/92 border-[#1A1612]/12 text-[#1A1612]'
    : 'bg-[#0B0A09]/86 border-[#F2ECE1]/10 text-[#F2ECE1]';

  const linkMuted = isLightSurface
    ? 'text-[#5D554A] hover:text-[#1A1612]'
    : 'text-[#A89F91] hover:text-[#F2ECE1]';

  const linkActive = isLightSurface ? 'text-[#9C7426]' : 'text-[#E5C170]';

  const ctaClass = isLightSurface
    ? 'border-[#1A1612]/55 text-[#1A1612] hover:bg-[#1A1612] hover:text-[#EDE6D8]'
    : 'border-[#F2ECE1]/45 text-[#F2ECE1] hover:border-[#CFA34B] hover:bg-[#CFA34B] hover:text-[#0B0A09]';

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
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
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md transition-colors duration-300 ${bgClass}`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Editorial Serif Wordmark */}
        <a
          href="#overview"
          onClick={(e) => handleNavClick(e, 'overview')}
          className="font-display text-lg font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 sm:text-xl"
        >
          {BRAND_CONFIG.umbrellaName}
        </a>

        {/* Zone 2: Tracked uppercase links with woven gold stitch indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? linkActive : linkMuted
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 ${
                      isLightSurface
                        ? 'stitch-divider-light'
                        : 'stitch-divider-dark'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Sharp rectangular bordered CTA + mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenInquiry('Royal African Pride')}
            className={`hidden sm:inline-flex min-h-9 items-center justify-center border px-5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${ctaClass}`}
          >
            Inquire
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-11 w-11 items-center justify-center border transition-colors lg:hidden cursor-pointer ${
              isLightSurface
                ? 'border-[#1A1612]/25 text-[#1A1612]'
                : 'border-[#F2ECE1]/20 text-[#F2ECE1]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & compact preview slide-down drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className={`border-t px-5 py-4 lg:hidden ${
            isLightSurface
              ? 'border-[#1A1612]/12 bg-[#EDE6D8] text-[#1A1612]'
              : 'border-[#F2ECE1]/10 bg-[#12100E] text-[#F2ECE1]'
          }`}
        >
          <div className="flex flex-col gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`flex min-h-11 items-center px-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    isActive ? linkActive : linkMuted
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry('Royal African Pride');
              }}
              className="mt-3 flex min-h-11 w-full items-center justify-center bg-[#CFA34B] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0A09] cursor-pointer"
            >
              Inquire
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
