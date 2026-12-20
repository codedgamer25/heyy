import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONFIG, PRIMARY_NAV_ITEMS } from '../data/brandData';
import { scrollToTarget } from '../utils/scrollEngine';

interface NavbarProps {
  activeSection: string;
  isLightSurface: boolean;
  onOpenInquiry: (defaultBusiness?: string) => void;
}

/**
 * Adaptive editorial header that transitions smoothly between dark obsidian
 * and warm alabaster surfaces as the reader moves through page chapters.
 */
export function Navbar({
  activeSection,
  isLightSurface,
  onOpenInquiry,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const headerClass = isLightSurface
    ? 'bg-[#F4EFE6]/92 border-[#1A1612]/10 text-[#1A1612]'
    : 'bg-[#0B0A09]/88 border-[#F2ECE1]/10 text-[#F2ECE1]';

  const linkMuted = isLightSurface
    ? 'text-[#595147] hover:text-[#1A1612]'
    : 'text-[#B5ACA0] hover:text-[#F2ECE1]';

  const linkActive = isLightSurface ? 'text-[#1A1612]' : 'text-[#F2ECE1]';

  const ctaClass = isLightSurface
    ? 'bg-[#1A1612] text-[#FAF7F1] hover:bg-[#2B251E]'
    : 'bg-[#F2ECE1] text-[#0B0A09] hover:bg-[#FFFFFF]';

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    if (id === 'overview') {
      scrollToTarget(0, { duration: 1.0 });
      return;
    }
    scrollToTarget(`#${id}`, { duration: 1.0 });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md transition-[background-color,border-color,color] duration-150 ${headerClass}`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#overview"
          onClick={(e) => handleNavClick(e, 'overview')}
          className="font-display text-lg font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 sm:text-xl"
        >
          {BRAND_CONFIG.umbrellaName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive ? linkActive : linkMuted
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-px ${
                      isLightSurface ? 'bg-[#8A641A]' : 'bg-[#CFA34B]'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenInquiry('Royal African Pride')}
            className={`hidden sm:inline-flex h-9 items-center justify-center rounded-md px-4 text-sm font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer ${ctaClass}`}
          >
            Inquire
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-md border transition-[border-color,color,background-color] duration-150 lg:hidden cursor-pointer ${
              isLightSurface
                ? 'border-[#1A1612]/20 text-[#1A1612] hover:bg-[#EAE2D4]'
                : 'border-[#F2ECE1]/18 text-[#F2ECE1] hover:bg-[#171512]'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className={`border-t px-5 py-4 lg:hidden ${
            isLightSurface
              ? 'border-[#1A1612]/10 bg-[#F4EFE6] text-[#1A1612]'
              : 'border-[#F2ECE1]/10 bg-[#11100E] text-[#F2ECE1]'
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
                  className={`flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? isLightSurface
                        ? 'bg-[#EAE2D4] text-[#1A1612]'
                        : 'bg-[#171512] text-[#E2BE72]'
                      : linkMuted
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
              className="mt-3 flex min-h-11 w-full items-center justify-center rounded-md bg-[#CFA34B] px-4 text-sm font-medium text-[#0B0A09] transition-[background-color,transform] duration-150 hover:bg-[#DFB763] active:scale-[0.97] cursor-pointer"
            >
              Inquire
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
