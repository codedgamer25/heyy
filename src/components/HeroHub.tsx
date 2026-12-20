import React, { useEffect, useRef } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import {
  BRAND_CONFIG,
  HOUSE_PILLARS,
  type HairLookItem,
  type HousePillar,
} from '../data/brandData';
import { isReducedMotion, scrollToTarget } from '../utils/scrollEngine';
import { SafeMediaImage } from './Parallax3D';

interface HeroHubProps {
  featuredVideo: HairLookItem;
  onSelectPillar: (pillar: HousePillar) => void;
  onWatchReel: (look: HairLookItem) => void;
  onOpenInquiry: (businessName: string) => void;
}

export function HeroHub({
  featuredVideo,
  onSelectPillar,
  onWatchReel,
  onOpenInquiry,
}: HeroHubProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bgPlaneRef = useRef<HTMLDivElement>(null);
  const portraitPlaneRef = useRef<HTMLDivElement>(null);

  // Subtle, demand-driven fine-pointer parallax (stops once settled; zero idle rAF loop)
  useEffect(() => {
    if (typeof window === 'undefined' || isReducedMotion()) return;
    const finePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (!finePointer) return;

    const heroEl = heroRef.current;
    if (!heroEl) return;

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let rafId = 0;

    const step = () => {
      rafId = 0;
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      if (bgPlaneRef.current) {
        bgPlaneRef.current.style.transform = `translate3d(${(
          currentX * -4
        ).toFixed(2)}px, ${(currentY * -3).toFixed(2)}px, 0) scale(1.03)`;
      }
      if (portraitPlaneRef.current) {
        portraitPlaneRef.current.style.transform = `translate3d(${(
          currentX * 8
        ).toFixed(2)}px, ${(currentY * 4).toFixed(2)}px, 0)`;
      }

      if (
        Math.abs(targetX - currentX) > 0.01 ||
        Math.abs(targetY - currentY) > 0.01
      ) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      const rect = heroEl.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      targetX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      schedule();
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      schedule();
    };

    heroEl.addEventListener('pointermove', onMove, { passive: true });
    heroEl.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      heroEl.removeEventListener('pointermove', onMove);
      heroEl.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const handleExploreHouses = () => {
    scrollToTarget('#houses-overview', { duration: 1.0 });
  };

  return (
    <>
      {/* Act 1: Uncluttered Editorial Hero */}
      <section
        id="overview"
        ref={heroRef}
        data-surface="dark"
        className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#0B0A09] pt-16 text-[#F2ECE1] md:justify-center"
      >
        {/* Background Carved Adinkra Obsidian Relief Wall */}
        <div
          ref={bgPlaneRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-[-2%] z-0 will-change-transform"
        >
          <SafeMediaImage
            src={BRAND_CONFIG.coverSceneLayer}
            alt=""
            className="h-full w-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A09] via-[#0B0A09]/82 via-48% to-[#0B0A09]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-[#0B0A09]/65" />
        </div>

        {/* Unobstructed Empress Portrait Cutout */}
        <div
          ref={portraitPlaneRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center md:inset-x-auto md:right-[4%] md:justify-end lg:right-[7%] will-change-transform"
        >
          <img
            src={BRAND_CONFIG.coverMidLayer}
            alt=""
            referrerPolicy="no-referrer"
            className="h-[62svh] max-h-[820px] w-auto max-w-none object-contain object-bottom opacity-95 sm:h-[72svh] md:h-[86svh] md:opacity-100"
          />
        </div>

        {/* Bottom seam gradient blending silhouette smoothly into obsidian ground */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-[#0B0A09] via-[#0B0A09]/82 to-transparent md:h-28 md:via-[#0B0A09]/45"
        />

        {/* Extra mobile readability scrim behind left-aligned copy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[62%] bg-gradient-to-t from-[#0B0A09] via-[#0B0A09]/88 to-transparent md:hidden"
        />

        {/* Calm Left Editorial Copy Column */}
        <div className="relative z-30 mx-auto flex w-full max-w-7xl items-end px-5 pb-12 pt-16 sm:px-8 md:items-center md:py-20">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="hairline-gold-dark w-10 shrink-0"
              />
              <span className="text-[13px] font-medium text-[#B5ACA0]">
                Luxury hair, West African kitchen &amp; heritage ventures
              </span>
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.025em] text-[#F2ECE1]">
              One house for luxury hair, culinary heritage, and African ventures
            </h1>

            <p className="mt-5 max-w-md text-base leading-[1.6] text-[#B5ACA0] sm:text-[17px]">
              Step inside Royal Headmistress glueless wigs, Royal African
              Kitchen catering, and the emerging businesses shaped under one
              roof.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleExploreHouses}
                className="inline-flex h-12 items-center justify-center rounded-md bg-[#CFA34B] px-6 text-sm font-medium text-[#0B0A09] transition-[background-color,transform] duration-150 hover:bg-[#DFB763] active:scale-[0.97] whitespace-nowrap cursor-pointer"
              >
                Explore the houses
              </button>

              <button
                type="button"
                onClick={() => onWatchReel(featuredVideo)}
                className="inline-flex h-12 items-center gap-2.5 rounded-md border border-[#F2ECE1]/18 bg-[#171512]/85 px-5 text-sm font-medium text-[#F2ECE1] backdrop-blur-xs transition-[border-color,background-color,transform] duration-150 hover:border-[#F2ECE1]/36 hover:bg-[#201D19] active:scale-[0.97] whitespace-nowrap cursor-pointer"
              >
                <Play
                  className="h-4 w-4 text-[#CFA34B]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>Watch studio reel</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Act 2: Three Houses in Focus (Unclipped Warm Alabaster Plinth Grid) */}
      <section
        id="houses-overview"
        data-surface="light"
        aria-labelledby="houses-overview-heading"
        className="scroll-mt-16 border-t border-[#1A1612]/8 bg-[#F4EFE6] py-20 text-[#1A1612] sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div
            data-reveal
            className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="tabular-readout text-xs text-[#8A641A]">
                  01
                </span>
                <span
                  aria-hidden="true"
                  className="hairline-gold-light w-8 shrink-0"
                />
              </div>
              <h2
                id="houses-overview-heading"
                className="mt-4 font-display text-[clamp(2rem,3.8vw,3.15rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#1A1612]"
              >
                Three houses in focus
              </h2>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <p className="max-w-md text-sm leading-relaxed text-[#595147] sm:text-[15px]">
                Distinct disciplines held to one standard of craft. Select any
                house to inspect details or begin an inquiry.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {HOUSE_PILLARS.map((pillar, idx) => (
              <article
                key={pillar.id}
                data-reveal
                style={{ '--i': idx } as React.CSSProperties}
                className="group card-hover-lift flex flex-col overflow-hidden rounded-xl border border-[#1A1612]/10 bg-[#FAF7F1]"
              >
                <button
                  type="button"
                  onClick={() => onSelectPillar(pillar)}
                  aria-label={`Inspect ${pillar.title}`}
                  className="relative block aspect-[4/5] w-full overflow-hidden bg-[#171512] text-left cursor-pointer"
                >
                  {pillar.mediaType === 'video' ? (
                    <>
                      <video
                        src={pillar.mediaSrc}
                        poster={pillar.posterSrc}
                        muted
                        loop
                        playsInline
                        autoPlay
                        className="media-hover-zoom h-full w-full object-cover"
                      />
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md border border-[#F2ECE1]/18 bg-[#0B0A09]/78 px-2.5 py-1 text-xs font-medium text-[#F2ECE1] backdrop-blur-xs">
                        <Play
                          className="h-3 w-3 text-[#CFA34B]"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        Studio reel
                      </span>
                    </>
                  ) : (
                    <SafeMediaImage
                      src={pillar.mediaSrc}
                      alt={pillar.title}
                      fallbackTitle={pillar.title}
                      className="media-hover-zoom h-full w-full object-cover object-top"
                    />
                  )}
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="tabular-readout text-xs text-[#8A641A]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-medium text-[#1A1612]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#786F63]">
                      {pillar.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#595147]">
                      {pillar.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#1A1612]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectPillar(pillar)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1A1612] transition-colors duration-150 hover:text-[#8A641A] cursor-pointer"
                    >
                      <span>Inspect house</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#8A641A]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenInquiry(pillar.title)}
                      className="text-sm font-medium text-[#595147] transition-colors duration-150 hover:text-[#1A1612] cursor-pointer"
                    >
                      Inquire
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
