import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { ArrowRight, X } from 'lucide-react';
import type { HousePillar } from '../data/brandData';
import { SafeMediaImage } from './Parallax3D';

interface PillarDetailOverlayProps {
  pillar: HousePillar | null;
  onClose: () => void;
  onNext: () => void;
  onInquire: (businessName: string) => void;
}

/**
 * Full-Screen Split Atelier Detail Takeover (mirrors 00:06-00:23 in reference video):
 * Deep color-themed woven backdrop, Anime.js staggered hairline spec rows,
 * interactive golden woven thread canvas aura, and 3D showcase subject on the right.
 */
export function PillarDetailOverlay({
  pillar,
  onClose,
  onNext,
  onInquire,
}: PillarDetailOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pillar) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pillar, onClose]);

  // Anime.js staggered reveal on open and when cycling Next House
  useEffect(() => {
    if (
      !pillar ||
      !contentRef.current ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const staggered = contentRef.current.querySelectorAll('.pillar-anim-item');
    const mediaFrame = contentRef.current.querySelector('.pillar-anim-media');

    const textAnim = animate(staggered, {
      translateY: [22, 0],
      opacity: [0, 1],
      duration: 620,
      delay: stagger(65),
      ease: 'outExpo',
    });

    const mediaAnim = mediaFrame
      ? animate(mediaFrame, {
          scale: [0.95, 1],
          opacity: [0, 1],
          duration: 680,
          delay: 90,
          ease: 'outExpo',
        })
      : null;

    return () => {
      textAnim.pause();
      mediaAnim?.pause();
    };
  }, [pillar]);

  // Subtle interactive golden woven stitch bloom reacting to mouse hover
  useEffect(() => {
    if (!pillar) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;
    const sparks: {
      x: number;
      y: number;
      size: number;
      alpha: number;
      decay: number;
    }[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawStaticMotif = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Clean dark studio canvas with subtle interactive gold stitch sparks only

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.alpha -= s.decay;
        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = pillar.accentColor;
        ctx.globalAlpha = s.alpha;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(s.x - s.size, s.y - s.size);
        ctx.lineTo(s.x + s.size, s.y + s.size);
        ctx.moveTo(s.x + s.size, s.y - s.size);
        ctx.lineTo(s.x - s.size, s.y + s.size);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      drawStaticMotif();
      if (sparks.length > 0 && !reduced) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    drawStaticMotif();

    const onPointerMove = (e: PointerEvent) => {
      if (reduced) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      // Snap to subtle 14px woven grid just like cross-stitch canvas blooms
      const gx = Math.round(x / 14) * 14;
      const gy = Math.round(y / 14) * 14;
      if (sparks.length < 48) {
        sparks.push({ x: gx, y: gy, size: 4, alpha: 0.75, decay: 0.025 });
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [pillar]);

  if (!pillar) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pillar-overlay-title"
      style={{ backgroundColor: pillar.themeBg }}
      className="bg-woven-obsidian fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-6 sm:p-10"
    >
      {/* Interactive Golden Cross-Stitch Canvas Aura */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full"
      />

      {/* Minimal Top-Right Close Control (00:06-00:23) */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close house story"
        className="fixed right-6 top-6 z-20 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2ECE1]/85 transition-colors hover:text-[#E5C170] cursor-pointer"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F2ECE1]/30">
          <X className="h-4 w-4" />
        </span>
        <span className="hidden sm:inline">Close</span>
      </button>

      <div
        ref={contentRef}
        className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 py-12 lg:grid-cols-12"
      >
        {/* Left Editorial Specification Column */}
        <div className="lg:col-span-6">
          <h2
            id="pillar-overlay-title"
            style={{ color: pillar.accentColor }}
            className="pillar-anim-item font-display text-[clamp(2.8rem,5.5vw,4.8rem)] font-medium leading-[0.98] tracking-[-0.015em] will-change-transform"
          >
            {pillar.title}
          </h2>

          <p className="pillar-anim-item mt-6 max-w-lg text-base leading-relaxed text-[#E3DCD0] will-change-transform">
            {pillar.story}
          </p>

          {/* Hairline Spec Rows (mirrors HEAD / HEART / BASE in reference video) */}
          <dl className="mt-9 divide-y divide-[#F2ECE1]/14 border-y border-[#F2ECE1]/14">
            {pillar.specs.map((spec) => (
              <div
                key={spec.label}
                className="pillar-anim-item grid grid-cols-12 items-baseline gap-3 py-4 will-change-transform"
              >
                <dt className="col-span-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A89F91]">
                  {spec.label}
                </dt>
                <dd className="col-span-5 font-display text-2xl font-medium text-[#F2ECE1]">
                  {spec.value}
                </dd>
                <dd className="col-span-4 text-right font-display text-sm italic text-[#A89F91]">
                  {spec.note}
                </dd>
              </div>
            ))}
          </dl>

          <p className="pillar-anim-item mt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#A89F91] will-change-transform">
            {pillar.footerNote}
          </p>

          <div className="pillar-anim-item mt-8 flex flex-wrap items-center gap-4 will-change-transform">
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire(pillar.title);
              }}
              className="inline-flex min-h-11 items-center justify-center bg-[#CFA34B] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B0A09] transition-all duration-150 hover:bg-[#E5C170] active:scale-[0.985] cursor-pointer"
            >
              Inquire About House
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex min-h-11 items-center gap-2 border border-[#F2ECE1]/30 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2ECE1] transition-all duration-150 hover:border-[#CFA34B] hover:text-[#E5C170] active:scale-[0.985] cursor-pointer"
            >
              <span>Next House</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right Interactive 3D Subject Stage */}
        <div className="pillar-anim-media flex justify-center will-change-transform lg:col-span-6">
          <div className="w-full max-w-md">
            <div className="overflow-hidden border border-[#CFA34B]/35 bg-[#0B0A09] shadow-[0_32px_64px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[3/4] w-full">
                {pillar.mediaType === 'video' ? (
                  <video
                    src={pillar.mediaSrc}
                    poster={pillar.posterSrc}
                    controls
                    autoPlay
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <SafeMediaImage
                    src={pillar.mediaSrc}
                    alt={pillar.title}
                    fallbackTitle={pillar.title}
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </div>
              {pillar.logoOverlay && (
                <div className="border-t border-[#F2ECE1]/12 bg-[#0D0B09] px-6 py-4">
                  <SafeMediaImage
                    src={pillar.logoOverlay}
                    alt={`${pillar.title} logo`}
                    className="logo-gold-foil mx-auto h-11 w-full object-contain"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
