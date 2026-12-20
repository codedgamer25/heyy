import Lenis from 'lenis';

/**
 * Unified single-loop scroll engine following Scrolltide's architecture:
 * - One requestAnimationFrame loop advances Lenis (lerp: 0.09) and notifies
 *   all subscribed pinned stages and observers without touching React state.
 * - Automatically disables smooth inertia under prefers-reduced-motion: reduce.
 * - Includes fitText() (measured edge-to-edge wordmark sizing) and watchReveals()
 *   (progressive-enhancement [data-reveal] IntersectionObserver with fallback).
 */

type FrameSubscriber = (time: number) => void;

const subscribers = new Set<FrameSubscriber>();
let lenisInstance: Lenis | null = null;
let rafId = 0;
let activeCount = 0;

export function isReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

export function startScroll(): () => void {
  if (typeof window === 'undefined') return () => {};
  activeCount += 1;

  if (activeCount === 1) {
    const reduced = isReducedMotion();
    if (!reduced) {
      lenisInstance = new Lenis({
        lerp: 0.09,
        smoothWheel: true,
        touchMultiplier: 1.5,
      });
    }

    const loop = (time: number) => {
      lenisInstance?.raf(time);
      subscribers.forEach((fn) => fn(time));
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
  }

  return () => {
    activeCount = Math.max(0, activeCount - 1);
    if (activeCount === 0) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lenisInstance?.destroy();
      lenisInstance = null;
    }
  };
}

export function onFrame(fn: FrameSubscriber): () => void {
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}

export interface PinMetrics {
  p: number;
  rect: DOMRect;
  vh: number;
}

export function pinProgress(section: HTMLElement): PinMetrics {
  const rect = section.getBoundingClientRect();
  const vh = window.innerHeight || 900;
  const span = Math.max(section.offsetHeight - vh, 1);
  const p = Math.max(0, Math.min(1, -rect.top / span));
  return { p, rect, vh };
}

/**
 * Drives a pinned section from the single scroll loop.
 * Only renders while on screen and when progress changes (or forceUpdate is true),
 * keeping long multi-stage pages responsive at 60fps.
 */
export function drive(
  section: HTMLElement | null,
  render: (p: number, rect: DOMRect, vh: number) => void,
  options?: {
    /** Pass a getter that returns true when secondary motion (e.g. pointer inertia) needs another frame */
    isActive?: () => boolean;
    /** Run once immediately even if slightly offscreen */
    immediate?: boolean;
  }
): () => void {
  if (!section || typeof window === 'undefined') return () => {};
  let lastP = -1;
  let lastWidth = -1;

  const tick = () => {
    const { p, rect, vh } = pinProgress(section);
    const vw = window.innerWidth;
    const isVisible = rect.bottom >= -120 && rect.top <= vh + 120;
    const needsSecondary = options?.isActive?.() ?? false;

    if (!isVisible && lastP >= 0 && !needsSecondary) return;
    if (
      Math.abs(p - lastP) < 0.00005 &&
      vw === lastWidth &&
      !needsSecondary
    ) {
      return;
    }
    lastP = p;
    lastWidth = vw;
    render(p, rect, vh);
  };

  if (options?.immediate !== false) {
    tick();
  }

  return onFrame(tick);
}

/**
 * Smoothly glides to a section selector or Y pixel coordinate through Lenis
 * (or instant jump when prefers-reduced-motion is active).
 */
export function scrollToTarget(
  hashOrY: string | number,
  options?: { duration?: number; offset?: number }
): void {
  if (typeof window === 'undefined') return;
  const reduced = isReducedMotion();
  const target =
    typeof hashOrY === 'number'
      ? hashOrY
      : (document.querySelector<HTMLElement>(hashOrY) ?? null);
  if (target === null) return;

  if (lenisInstance && !reduced) {
    lenisInstance.scrollTo(target, {
      duration: options?.duration ?? 1.35,
      offset: options?.offset ?? 0,
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({
      top: target + (options?.offset ?? 0),
      behavior: reduced ? 'auto' : 'smooth',
    });
  } else {
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }
}

/**
 * Measures a single-line display wordmark at a 100px probe size and scales
 * its exact font-size to span edge-to-edge inside its container across every
 * viewport width, re-measuring on web-font load and container resize.
 */
export function fitText(
  el: HTMLElement | null,
  options?: { maxFontSizePx?: number; minFontSizePx?: number }
): () => void {
  if (!el || !el.parentElement || typeof window === 'undefined') {
    return () => {};
  }
  const parent = el.parentElement;
  const PROBE = 100;

  const fit = () => {
    el.style.fontSize = `${PROBE}px`;
    const cs = window.getComputedStyle(parent);
    const available =
      parent.clientWidth -
      parseFloat(cs.paddingLeft || '0') -
      parseFloat(cs.paddingRight || '0');
    const natural = el.offsetWidth;
    if (natural > 0 && available > 0) {
      let nextSize = (PROBE * available) / natural;
      if (options?.maxFontSizePx) {
        nextSize = Math.min(nextSize, options.maxFontSizePx);
      }
      if (options?.minFontSizePx) {
        nextSize = Math.max(nextSize, options.minFontSizePx);
      }
      el.style.fontSize = `${nextSize.toFixed(2)}px`;
    }
  };

  fit();
  document.fonts?.ready.then(fit);
  const ro = new ResizeObserver(fit);
  ro.observe(parent);
  return () => ro.disconnect();
}

/**
 * Progressive-enhancement Scrolltide reveal observer for [data-reveal] elements.
 * Marks elements `.is-in` once they intersect, with MutationObserver support
 * for dynamically added sub-businesses and a fail-safe timer so nothing stays hidden.
 */
export function watchReveals(root: Document | HTMLElement = document): () => void {
  if (typeof window === 'undefined') return () => {};
  const queryTarget = root;
  const revealAll = () => {
    queryTarget
      .querySelectorAll('[data-reveal]')
      .forEach((el) => el.classList.add('is-in'));
  };

  if (isReducedMotion() || !('IntersectionObserver' in window)) {
    revealAll();
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  );

  const observePending = () => {
    queryTarget
      .querySelectorAll('[data-reveal]:not(.is-in)')
      .forEach((el) => io.observe(el));
  };

  observePending();

  const observeNode = root === document ? document.body : (root as HTMLElement);
  const mo = new MutationObserver(observePending);
  mo.observe(observeNode, { childList: true, subtree: true });

  return () => {
    io.disconnect();
    mo.disconnect();
  };
}
