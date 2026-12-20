import React, { useEffect, useRef, useState } from 'react';
import { computeTiltAngles } from '../utils/catalogLogic';
import { isReducedMotion, onFrame } from '../utils/scrollEngine';

function supportsFineHover(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return !window.matchMedia('(hover: none)').matches;
}

interface ParallaxDepthLayerProps {
  children: React.ReactNode;
  offsetY?: number;
  rotateXRange?: [number, number];
  scaleRange?: [number, number];
  className?: string;
}

/**
 * Scroll-linked 3D depth wrapper driven by Scrolltide's single rAF loop
 * with direct GPU-composited transforms and zero React re-renders.
 */
export function ParallaxDepthLayer({
  children,
  offsetY = 36,
  rotateXRange = [4, -4],
  scaleRange = [0.98, 1.02],
  className = '',
}: ParallaxDepthLayerProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isReducedMotion()) return;
    let lastProgress = -1;

    return onFrame(() => {
      const outer = outerRef.current;
      const inner = innerRef.current;
      if (!outer || !inner) return;

      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if ((rect.bottom < -80 || rect.top > vh + 80) && lastProgress >= 0) {
        return;
      }

      const total = vh + rect.height;
      const raw = total > 0 ? (vh - rect.top) / total : 0.5;
      const progress = Math.max(0, Math.min(1, raw));
      if (Math.abs(progress - lastProgress) < 0.0004) return;
      lastProgress = progress;

      const y = offsetY * (1 - 2 * progress);
      const rotX =
        rotateXRange[0] + (rotateXRange[1] - rotateXRange[0]) * progress;
      const midDist = 1 - Math.abs(progress - 0.5) * 2;
      const scale =
        scaleRange[0] + (scaleRange[1] - scaleRange[0]) * midDist;

      inner.style.transform = `perspective(1200px) translate3d(0, ${y.toFixed(
        2
      )}px, 0) rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    });
  }, [offsetY, rotateXRange, scaleRange]);

  return (
    <div ref={outerRef} className={`perspective-stage ${className}`}>
      <div
        ref={innerRef}
        className="preserve-3d h-full will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Interactive 3D perspective card that responds smoothly to cursor hover
 * using GPU-composited rotateX / rotateY transforms (disabled on touch devices).
 */
export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 6,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isReducedMotion() || !supportsFineHover() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt(computeTiltAngles(normX, normY, maxTilt));
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`perspective-stage ${className}`}
    >
      <div
        style={{
          transform: `perspective(1100px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="preserve-3d h-full will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}

interface SafeMediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

/**
 * Resilient image component enforcing the Zero-Broken-Image Policy.
 */
export function SafeMediaImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: SafeMediaImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#171512] p-6 text-center ${className}`}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#CFA34B]"
        >
          <path
            d="M4 24L11 15L16.5 21L21 15.5L28 24H4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="11" cy="10" r="2.25" stroke="currentColor" strokeWidth="1.5" />
          <rect
            x="2"
            y="4"
            width="28"
            height="24"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
        <span className="font-display text-sm text-[#F2ECE1]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
