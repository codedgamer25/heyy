import React, { useEffect } from 'react';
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
 * Calm editorial detail modal for inspecting a house pillar without
 * noisy cursor-spark overlays or full-viewport scroll interference.
 */
export function PillarDetailOverlay({
  pillar,
  onClose,
  onNext,
  onInquire,
}: PillarDetailOverlayProps) {
  useEffect(() => {
    if (!pillar) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [pillar, onClose]);

  if (!pillar) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pillar-overlay-title"
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0B0A09]/82 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      <div
        style={{ backgroundColor: pillar.themeBg }}
        className="modal-panel relative my-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-[#F2ECE1]/12 text-[#F2ECE1] shadow-[0_32px_80px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close house story"
          className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#F2ECE1]/14 bg-[#171512]/90 text-[#F2ECE1] transition-[border-color,color] duration-150 hover:border-[#CFA34B] hover:text-[#E2BE72] cursor-pointer"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>

        <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#E2BE72]">
              {pillar.subtitle}
            </p>
            <h2
              id="pillar-overlay-title"
              className="mt-2 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#F2ECE1]"
            >
              {pillar.title}
            </h2>

            <p className="mt-5 max-w-xl text-base leading-[1.65] text-[#B5ACA0]">
              {pillar.story}
            </p>

            <dl className="mt-8 divide-y divide-[#F2ECE1]/10 border-y border-[#F2ECE1]/10">
              {pillar.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-12 items-baseline gap-3 py-3.5 text-sm"
                >
                  <dt className="col-span-3 text-[#847C70]">{spec.label}</dt>
                  <dd className="col-span-5 font-medium text-[#F2ECE1]">
                    {spec.value}
                  </dd>
                  <dd className="col-span-4 text-right text-xs text-[#B5ACA0]">
                    {spec.note}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-4 text-xs text-[#847C70]">{pillar.footerNote}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInquire(pillar.title);
                }}
                className="inline-flex h-11 items-center justify-center rounded-md bg-[#CFA34B] px-5 text-sm font-medium text-[#0B0A09] transition-[background-color,transform] duration-150 hover:bg-[#DFB763] active:scale-[0.97] cursor-pointer"
              >
                Inquire about house
              </button>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-[#F2ECE1]/18 bg-[#171512]/60 px-5 text-sm font-medium text-[#F2ECE1] transition-[border-color,color,transform] duration-150 hover:border-[#CFA34B] hover:text-[#E2BE72] active:scale-[0.97] cursor-pointer"
              >
                <span>Next house</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#F2ECE1]/12 bg-[#0B0A09]">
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
                <div className="flex items-center justify-center border-t border-[#F2ECE1]/10 bg-[#F4EFE6] px-6 py-3">
                  <SafeMediaImage
                    src={pillar.logoOverlay}
                    alt={`${pillar.title} logo`}
                    className="crest-letterpress h-10 w-36 object-contain"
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
