import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { ArrowRight, Play } from 'lucide-react';
import {
  BRAND_CONFIG,
  HOUSE_PILLARS,
  type HairLookItem,
  type HousePillar,
} from '../data/brandData';
import { computeHeroCurtainState } from '../utils/parallaxScroll';
import {
  drive,
  isReducedMotion,
  scrollToTarget,
} from '../utils/scrollEngine';
import { GoldSilkShader } from './GoldSilkShader';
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
  const trackRef = useRef<HTMLDivElement>(null);
  const plinthSurfaceRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const bgPlaneRef = useRef<HTMLDivElement>(null);
  const empressPlaneRef = useRef<HTMLDivElement>(null);
  const nearLeftRef = useRef<HTMLDivElement>(null);
  const nearRightRef = useRef<HTMLDivElement>(null);
  const threadPlaneRef = useRef<HTMLDivElement>(null);
  const plinthTitleRef = useRef<HTMLDivElement>(null);
  const pedestalRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shadowRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Anime.js opening entrance choreography (respects prefers-reduced-motion)
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
      !copyRef.current
    ) {
      return;
    }

    const lines = copyRef.current.querySelectorAll('.hero-reveal-line');
    const items = copyRef.current.querySelectorAll('.hero-reveal-item');

    const lineAnim = animate(lines, {
      translateY: ['105%', '0%'],
      opacity: [0, 1],
      duration: 850,
      delay: stagger(110),
      ease: 'outExpo',
    });

    const itemAnim = animate(items, {
      translateY: [20, 0],
      opacity: [0, 1],
      duration: 720,
      delay: stagger(85, { start: 220 }),
      ease: 'outQuart',
    });

    return () => {
      lineAnim.pause();
      itemAnim.pause();
    };
  }, []);

  const handleScrollToPlinth = () => {
    const track = trackRef.current;
    if (!track) return;
    if (isReducedMotion()) {
      document
        .getElementById('collection-plinth')
        ?.scrollIntoView({ behavior: 'auto', block: 'start' });
      return;
    }
    const maxScroll = Math.max(track.offsetHeight - window.innerHeight, 1);
    const targetTop = track.offsetTop + maxScroll * 0.94;
    scrollToTarget(targetTop, { duration: 1.5 });
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = isReducedMotion();
    const isFine = window.matchMedia?.('(pointer: fine)').matches;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const resetForReducedMotion = () => {
      if (curtainRef.current) {
        curtainRef.current.style.transform = 'none';
        curtainRef.current.style.pointerEvents = 'auto';
      }
      if (copyRef.current) {
        copyRef.current.style.transform = 'none';
        copyRef.current.style.opacity = '1';
      }
      if (bgPlaneRef.current) bgPlaneRef.current.style.transform = 'none';
      if (empressPlaneRef.current)
        empressPlaneRef.current.style.transform = 'none';
      if (nearLeftRef.current) {
        nearLeftRef.current.style.transform = 'none';
        nearLeftRef.current.style.filter = 'none';
      }
      if (nearRightRef.current) {
        nearRightRef.current.style.transform = 'none';
        nearRightRef.current.style.filter = 'none';
      }
      if (threadPlaneRef.current)
        threadPlaneRef.current.style.transform = 'none';
      if (plinthTitleRef.current) {
        plinthTitleRef.current.style.transform = 'none';
        plinthTitleRef.current.style.opacity = '1';
      }
      pedestalRefs.current.forEach((el) => {
        if (!el) return;
        el.style.transform = 'none';
        el.style.opacity = '1';
      });
      shadowRefs.current.forEach((el) => {
        if (!el) return;
        el.style.opacity = '0.85';
      });
      if (plinthSurfaceRef.current) {
        plinthSurfaceRef.current.dataset.surface = 'light';
      }
    };

    if (reduced) {
      resetForReducedMotion();
      return;
    }

    const renderFrame = (p: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.1;
      pointer.y += (pointer.ty - pointer.y) * 0.1;

      const state = computeHeroCurtainState(p);

      // Update adaptive light/dark navbar surface right as dark curtain clears top bar
      if (plinthSurfaceRef.current) {
        plinthSurfaceRef.current.dataset.surface = state.navbarIsLight
          ? 'light'
          : 'dark';
      }

      // 1. Fringed Dark Obsidian Curtain Lift (00:01 -> 00:02)
      if (curtainRef.current) {
        curtainRef.current.style.transform = `translate3d(0, ${state.curtainTranslateYPct.toFixed(
          3
        )}%, 0)`;
        curtainRef.current.style.pointerEvents =
          state.curtainLiftT > 0.72 ? 'none' : 'auto';
      }

      // 2. Editorial copy drift + fade as curtain sweeps upward
      if (copyRef.current) {
        copyRef.current.style.opacity = state.copyOpacity.toFixed(3);
        copyRef.current.style.transform =
          Math.abs(state.copyTranslateYPx) < 0.5
            ? 'none'
            : `translate3d(0, ${state.copyTranslateYPx.toFixed(2)}px, 0)`;
      }

      // 3. Nano Banana Parallax 4-Plane Stack inside the opening cover
      if (bgPlaneRef.current) {
        bgPlaneRef.current.style.transform = `translate3d(${(
          pointer.x * 10
        ).toFixed(2)}px, ${(state.sceneTranslateYPx + pointer.y * 8).toFixed(
          2
        )}px, 0) scale(${state.sceneScale.toFixed(4)})`;
      }

      if (empressPlaneRef.current) {
        empressPlaneRef.current.style.transform = `translate3d(${(
          pointer.x * -14
        ).toFixed(2)}px, ${(state.midTranslateYPx + pointer.y * -8).toFixed(
          2
        )}px, 0) scale(${state.midScale.toFixed(4)})`;
      }

      const blurCss =
        state.nearColumnBlurPx > 0.15
          ? `blur(${state.nearColumnBlurPx.toFixed(2)}px)`
          : 'none';

      if (nearLeftRef.current) {
        const tx = -state.nearColumnPartPct + pointer.x * -2.2;
        nearLeftRef.current.style.transform = `translate3d(${tx.toFixed(
          2
        )}%, ${(pointer.y * -10).toFixed(2)}px, 0) scale(${(
          1.03 +
          state.pushT * 0.14
        ).toFixed(4)})`;
        nearLeftRef.current.style.filter = blurCss;
      }

      if (nearRightRef.current) {
        const tx = state.nearColumnPartPct + pointer.x * -2.2;
        nearRightRef.current.style.transform = `translate3d(${tx.toFixed(
          2
        )}%, ${(pointer.y * -10).toFixed(2)}px, 0) scale(${(
          1.03 +
          state.pushT * 0.14
        ).toFixed(4)})`;
        nearRightRef.current.style.filter = blurCss;
      }

      if (threadPlaneRef.current) {
        threadPlaneRef.current.style.transform = `translate3d(${(
          pointer.x * -24
        ).toFixed(2)}px, ${(-(state.pushT * 42) + pointer.y * -14).toFixed(
          2
        )}px, 0)`;
      }

      // 4. Chapter 2 Plinth Title & Staggered 3-Pedestal Landing (00:03 -> 00:05)
      if (plinthTitleRef.current) {
        plinthTitleRef.current.style.opacity =
          state.plinthTitleOpacity.toFixed(3);
        plinthTitleRef.current.style.transform = `translate3d(0, ${state.plinthTitleTranslateYPx.toFixed(
          2
        )}px, 0)`;
      }

      state.pedestals.forEach((ped, idx) => {
        const pedEl = pedestalRefs.current[idx];
        if (pedEl) {
          pedEl.style.opacity = ped.opacity.toFixed(3);
          pedEl.style.transform = `translate3d(0, ${ped.translateYPx.toFixed(
            2
          )}px, 0) scale(${ped.scale.toFixed(4)})`;
        }
        const shEl = shadowRefs.current[idx];
        if (shEl) {
          shEl.style.opacity = ped.shadowOpacity.toFixed(3);
          shEl.style.transform = `scaleX(${(
            0.75 +
            ped.shadowOpacity * 0.25
          ).toFixed(3)})`;
        }
      });

    };

    const stopDrive = drive(trackRef.current, renderFrame, {
      isActive: () =>
        Math.abs(pointer.tx - pointer.x) > 0.002 ||
        Math.abs(pointer.ty - pointer.y) > 0.002,
    });

    const onMove = (e: PointerEvent) => {
      if (!isFine) return;
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      stopDrive();
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <section
      id="overview"
      ref={trackRef}
      data-testid="parallax-cover-stage"
      className="relative h-[260svh] motion-reduce:h-auto"
    >
      {/* Full-viewport pinned parallax stage active across ALL viewport widths (mobile, preview iframe, desktop) */}
      <div
        ref={plinthSurfaceRef}
        data-surface="dark"
        className="sticky top-0 h-[100svh] overflow-hidden motion-reduce:static motion-reduce:h-auto"
      >
        {/* ====================================================================
            CHAPTER 1 (TOP CURTAIN LAYER): WOVEN OBSIDIAN CURTAIN + 4-PLANE PARALLAX
            Lifts smoothly off the top of the screen with dangling woven threads (00:00-00:02)
            ==================================================================== */}
        <div
          ref={curtainRef}
          className="bg-woven-obsidian absolute inset-0 z-20 pt-16 will-change-transform motion-reduce:relative"
        >
          {/* FULL-BLEED 4-PLANE NANO BANANA PARALLAX STAGE (100% of hero section on ALL viewports) */}
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            {/* Plane 0 (z-scene): Full-Width Carved Obsidian & Gold Relief Wall */}
            <div
              ref={bgPlaneRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-6%] z-0 will-change-transform"
            >
              <SafeMediaImage
                src={BRAND_CONFIG.coverSceneLayer}
                alt=""
                className="h-full w-full object-cover object-center opacity-90"
              />
              {/* Soft edge-to-edge editorial vignette so typography reads effortlessly over the full-bleed scene */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0A0908] via-[#0A0908]/55 via-38% to-[#0A0908]/20" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908]/95 via-transparent to-[#0A0908]/45" />
            </div>

            {/* Animated GLSL Liquid Gold Silk Shader Atmosphere (scrolltide.co/shaders style) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[5] opacity-80 mix-blend-screen"
            >
              <GoldSilkShader />
            </div>

            {/* Plane 1 (z-mid): Full-Height Native Transparent RGBA Empress Portrait */}
            <div
              ref={empressPlaneRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center md:pl-[18%] lg:pl-[20%] will-change-transform"
            >
              <img
                src={BRAND_CONFIG.coverMidLayer}
                alt=""
                referrerPolicy="no-referrer"
                className="h-[74svh] w-auto max-w-none object-contain object-bottom opacity-95 drop-shadow-[0_24px_60px_rgba(0,0,0,0.78)] sm:h-[82svh] md:h-[92svh] md:opacity-100"
              />
            </div>

            {/* Mobile bottom-up obsidian scrim so hero copy & logo stay crisp over portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[58%] bg-gradient-to-t from-[#0A0908] via-[#0A0908]/84 to-transparent md:hidden"
            />

            {/* Plane 2a (z-near-left): Far-Left Parting Obsidian-Gold Column */}
            <div
              ref={nearLeftRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-[-4%] left-[-4%] z-20 w-[18%] will-change-transform md:left-[-2%] md:w-[14%]"
            >
              <img
                src={BRAND_CONFIG.coverNearLeftLayer}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-right opacity-65 md:opacity-80"
              />
            </div>

            {/* Plane 2b (z-near-right): Far-Right Parting Obsidian-Gold Column */}
            <div
              ref={nearRightRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-[-4%] right-[-4%] z-20 w-[18%] will-change-transform md:right-[-2%] md:w-[15%]"
            >
              <img
                src={BRAND_CONFIG.coverNearRightLayer}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-left opacity-80 md:opacity-90"
              />
            </div>

            {/* Subtle warm ambient vignette over full-bleed 4-plane stage */}
            <div
              ref={threadPlaneRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 will-change-transform"
              style={{
                background:
                  'radial-gradient(ellipse 68% 65% at 62% 46%, rgba(207, 163, 75, 0.08) 0%, transparent 72%)',
              }}
            />
          </div>

          {/* Floating Editorial Copy Overlay (Left Column over Full-Bleed Scene) */}
          <div className="relative mx-auto flex h-full max-w-[1440px] items-end px-5 pb-8 pt-6 sm:px-8 md:items-center md:px-12 md:py-10 lg:px-16">
            <div ref={copyRef} className="w-full max-w-lg">
              <h1 className="font-display text-[clamp(2.65rem,min(6vw,8.2svh),5.5rem)] font-medium leading-[0.95] tracking-[-0.02em] text-[#F5EFE6] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
                <span className="block overflow-hidden">
                  <span className="hero-reveal-line block will-change-transform">
                    Crafted in <em className="font-normal italic text-[#E5C170]">gold.</em>
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span className="hero-reveal-line block will-change-transform">
                    Built to reign.
                  </span>
                </span>
              </h1>

              <p className="hero-reveal-item mt-4 max-w-md text-[15px] leading-[1.62] text-[#D8D0C4] will-change-transform sm:mt-5 sm:text-base">
                Royal African Pride unites luxury hair, West African culinary craft, and emerging heritage ventures under one house.
              </p>

              <div className="hero-reveal-item mt-6 flex flex-wrap items-center gap-3.5 will-change-transform sm:mt-8 sm:gap-4">
                <button
                  type="button"
                  onClick={handleScrollToPlinth}
                  className="inline-flex min-h-11 items-center justify-center bg-[#CFA34B] px-6 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#0B0A09] transition-all duration-150 hover:bg-[#E5C170] active:scale-[0.985] whitespace-nowrap cursor-pointer sm:px-7"
                >
                  Explore the Houses
                </button>
                <button
                  type="button"
                  onClick={() => onWatchReel(featuredVideo)}
                  className="inline-flex min-h-11 items-center gap-2.5 border border-[#F2ECE1]/30 bg-[#0A0908]/65 px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#F2ECE1] backdrop-blur-xs transition-all duration-150 hover:border-[#CFA34B] hover:text-[#E5C170] active:scale-[0.985] whitespace-nowrap cursor-pointer sm:px-6"
                >
                  <Play
                    className="h-3.5 w-3.5 fill-current text-[#CFA34B]"
                    aria-hidden="true"
                  />
                  <span>Studio Reel</span>
                </button>
              </div>

              {/* Featured Royal Headmistress Seamless Foil Crest Lockup */}
              <div className="mt-6 flex max-w-md items-center gap-4 border-t border-[#F2ECE1]/14 pt-4 sm:mt-8 sm:pt-5">
                {/* <!-- REPLACE WITH ROYAL HEADMISTRESS LOGO --> */}
                <div className="w-28 shrink-0 sm:w-32">
                  <SafeMediaImage
                    src={BRAND_CONFIG.royalHeadmistressLogo}
                    alt="Royal Headmistress Logo"
                    fallbackTitle="Royal Headmistress"
                    className="logo-gold-foil h-12 w-full object-contain sm:h-14"
                  />
                </div>
                <div className="text-xs leading-relaxed text-[#B9B0A2]">
                  <p className="font-medium text-[#F2ECE1]">
                    Royal Headmistress
                  </p>
                  <p className="mt-0.5">
                    Glueless HD wigs, raw bundles &amp; studio reels.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Hanging Woven Thread Fringe Curtain Edge (mirrors 00:02 lifting fabric threads) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-full z-30 h-14 overflow-hidden"
          >
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, #0B0A09 0px, #0B0A09 2px, transparent 2px, transparent 5px, #12100E 5px, #12100E 8px, transparent 8px, transparent 13px, #CFA34B 13px, #CFA34B 14.5px, transparent 14.5px, transparent 21px, #0B0A09 21px, #0B0A09 25px, transparent 25px, transparent 31px)',
                maskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 42%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 42%, rgba(0,0,0,0) 100%)',
              }}
            />
          </div>
        </div>

        {/* ====================================================================
            CHAPTER 2 (UNDERNEATH LAYER): WARM LINEN STONE PLINTH
            Revealed as the dark fringed curtain lifts away; 3 pedestals drop onto shelf (00:03-00:05)
            ==================================================================== */}
        <div
          id="collection-plinth"
          className="bg-woven-linen absolute inset-0 z-10 flex flex-col justify-between pt-20 text-[#1A1612] motion-reduce:relative"
        >
          <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-3 sm:px-6 md:justify-end lg:px-8">
            {/* Centered Editorial Plinth Title */}
            <div
              ref={plinthTitleRef}
              className="flex flex-col items-center text-center will-change-transform"
            >
              <div
                aria-hidden="true"
                className="stitch-divider-light mb-3 w-16 opacity-60 sm:mb-4 sm:w-20"
              />
              <h2 className="font-display text-[clamp(2rem,min(4.8vw,6.4svh),4.4rem)] font-medium leading-[0.98] tracking-[-0.02em] text-[#1A1612]">
                Three Houses in <em className="font-normal italic text-[#8A651D]">Focus</em>
              </h2>
              <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#5D554A] sm:mt-3 sm:text-[15px]">
                Distinct businesses shaped with one standard of craft. Select any house to step inside.
              </p>
            </div>

            {/* 3 Sculptural House Pedestals Dropping Onto the Travertine Shelf */}
            <div className="relative z-10 mt-6 grid grid-cols-3 items-end gap-2.5 sm:mt-8 sm:gap-6 lg:gap-12">
              {HOUSE_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.id}
                  ref={(el) => {
                    pedestalRefs.current[idx] = el;
                  }}
                  className="flex flex-col items-center will-change-transform"
                >
                  <div className="w-full max-w-[295px]">
                    <button
                      type="button"
                      onClick={() => onSelectPillar(pillar)}
                      aria-label={`Inspect ${pillar.title}`}
                      className="group relative block w-full overflow-hidden border border-[#1A1612]/14 bg-[#141210] shadow-[0_22px_38px_-16px_rgba(26,22,18,0.38)] transition-transform duration-300 hover:-translate-y-1.5 cursor-pointer"
                    >
                      <div className="relative aspect-[3/4] max-h-[34svh] w-full overflow-hidden sm:max-h-[38svh] lg:max-h-[41svh]">
                        {pillar.mediaType === 'video' ? (
                          <video
                            src={pillar.mediaSrc}
                            poster={pillar.posterSrc}
                            muted
                            loop
                            playsInline
                            autoPlay
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        ) : (
                          <SafeMediaImage
                            src={pillar.mediaSrc}
                            alt={pillar.title}
                            fallbackTitle={pillar.title}
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        )}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/80 via-[#0A0908]/10 to-transparent"
                        />

                        {pillar.logoOverlay && (
                          <div className="pointer-events-none absolute inset-x-2 bottom-2 flex justify-center sm:inset-x-4 sm:bottom-3.5">
                            <SafeMediaImage
                              src={pillar.logoOverlay}
                              alt="Royal Headmistress emblem"
                              className="logo-gold-foil h-8 w-full max-w-[140px] object-contain sm:h-11 sm:max-w-[170px]"
                            />
                          </div>
                        )}
                      </div>
                    </button>
                  </div>

                  {/* Grounded contact shadow that strengthens as each house lands on the stone */}
                  <div
                    ref={(el) => {
                      shadowRefs.current[idx] = el;
                    }}
                    aria-hidden="true"
                    className="mt-1.5 h-2.5 w-[72%] max-w-[230px] rounded-full bg-[#1A1612]/22 blur-md sm:mt-2 sm:h-3"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Sculpted Travertine Stone Plinth Shelf */}
          <div className="stone-plinth relative -mt-4 border-t border-[#1A1612]/10 pb-6 pt-6 sm:-mt-5 sm:pb-8 sm:pt-8">
            <div className="mx-auto grid max-w-7xl grid-cols-3 gap-2.5 px-3 sm:gap-6 sm:px-6 lg:gap-12 lg:px-8">
              {HOUSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="flex flex-col items-center text-center"
                >
                  <h3 className="font-display text-base font-semibold tracking-[-0.01em] text-[#1A1612] sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 hidden text-xs text-[#5D554A] sm:block sm:text-sm">
                    {pillar.subtitle}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 sm:mt-3.5 sm:gap-5">
                    <button
                      type="button"
                      onClick={() => onSelectPillar(pillar)}
                      className="inline-flex min-h-8 items-center gap-1 border-b border-[#8A651D] pb-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1A1612] transition-colors hover:text-[#8A651D] cursor-pointer sm:min-h-9 sm:gap-1.5 sm:text-[11px] sm:tracking-[0.16em]"
                    >
                      <span>Discover</span>
                      <ArrowRight
                        className="h-3 w-3 text-[#8A651D] sm:h-3.5 sm:w-3.5"
                        aria-hidden="true"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(pillar.title)}
                      className="hidden min-h-9 items-center text-[11px] font-medium uppercase tracking-[0.14em] text-[#5D554A] transition-colors hover:text-[#1A1612] cursor-pointer sm:inline-flex"
                    >
                      Inquire
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
