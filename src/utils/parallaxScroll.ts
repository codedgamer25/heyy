/**
 * Pure, reversible scroll-progress choreography math combining:
 * 1. Nano Banana Parallax 4-plane depth (z-scene, z-mid, z-near-left, z-near-right)
 * 2. Reference video scroll transitions:
 *    - Fringed obsidian curtain lift revealing the warm linen stone plinth
 *    - Staggered pedestal drop-in landing onto the travertine shelf
 *    - Sideways woven-edge fabric peel + scroll-scrubbed horizontal culinary gallery
 *    - Left-to-right stitched reveal of the monumental gold bottom wordmark
 */

export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function rangeProgress(p: number, start: number, end: number): number {
  if (end <= start) return p >= end ? 1 : 0;
  return clamp01((p - start) / (end - start));
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export interface HeroCurtainFrame {
  /** 0..1 progress of the opening multi-plane push before curtain lift */
  pushT: number;
  /** 0..1 progress of the fringed obsidian curtain lifting off the top */
  curtainLiftT: number;
  /** Curtain translateY percentage (0% at rest -> -108% fully lifted) */
  curtainTranslateYPct: number;
  /** Left & right z-near parting columns outward shift (%) */
  nearColumnPartPct: number;
  /** Near column blur in px as camera passes through */
  nearColumnBlurPx: number;
  /** Midground Empress scale & translateY */
  midScale: number;
  midTranslateYPx: number;
  /** Scene background scale & translateY */
  sceneScale: number;
  sceneTranslateYPx: number;
  /** Copy pocket fade & drift as the curtain sweeps upward */
  copyOpacity: number;
  copyTranslateYPx: number;
  /** Plinth headline reveal */
  plinthTitleOpacity: number;
  plinthTitleTranslateYPx: number;
  /** Staggered landing offsets (px) & opacities for the 3 house pedestals */
  pedestals: {
    translateYPx: number;
    opacity: number;
    scale: number;
    shadowOpacity: number;
  }[];
  /** True once the dark curtain has lifted past the top navbar band */
  navbarIsLight: boolean;
}

/**
 * Pure reversible function of scroll progress p ∈ [0, 1] across the pinned
 * Hero -> Stone Plinth stage.
 * - p = 0.00..0.34: Nano Banana 4-plane depth push (near columns part outward,
 *   Empress glides forward, relief wall scales smoothly).
 * - p = 0.28..0.68: Fringed dark obsidian woven curtain lifts upward offscreen,
 *   exposing the warm linen stone plinth waiting directly underneath.
 * - p = 0.44..0.92: The 3 House Pedestals descend with staggered timing and
 *   settle softly onto the travertine stone plinth shelf.
 */
export function computeHeroCurtainState(rawP: number): HeroCurtainFrame {
  const p = clamp01(rawP);

  const pushT = easeInOutCubic(rangeProgress(p, 0, 0.36));
  const curtainLiftT = easeInOutCubic(rangeProgress(p, 0.26, 0.68));

  const curtainTranslateYPct = -(curtainLiftT * 108) || 0;
  const nearColumnPartPct = pushT * 42 + curtainLiftT * 28;
  const nearColumnBlurPx =
    pushT < 0.05 ? 0 : Math.min(6, pushT * 4.5);

  const midScale = 1 + pushT * 0.1;
  const midTranslateYPx = -(pushT * 28) || 0;

  const sceneScale = 1.06 + pushT * 0.12;
  const sceneTranslateYPx = pushT * 24;

  const copyFadeT = easeOutCubic(rangeProgress(p, 0.14, 0.44));
  const copyOpacity = 1 - copyFadeT;
  const copyTranslateYPx = -(copyFadeT * 52) || 0;

  const plinthTitleT = easeOutCubic(rangeProgress(p, 0.42, 0.72));
  const plinthTitleOpacity = plinthTitleT;
  const plinthTitleTranslateYPx = (1 - plinthTitleT) * 32;

  const pedestalWindows: [number, number, number][] = [
    [0.44, 0.78, -130],
    [0.52, 0.85, -175],
    [0.6, 0.92, -210],
  ];

  const pedestals = pedestalWindows.map(([start, end, dropFromY]) => {
    const t = easeOutCubic(rangeProgress(p, start, end));
    return {
      translateYPx: (dropFromY * (1 - t)) || 0,
      opacity: clamp01(0.15 + t * 0.85),
      scale: 0.94 + t * 0.06,
      shadowOpacity: clamp01(t * 0.9),
    };
  });

  return {
    pushT,
    curtainLiftT,
    curtainTranslateYPct,
    nearColumnPartPct,
    nearColumnBlurPx,
    midScale,
    midTranslateYPx,
    sceneScale,
    sceneTranslateYPx,
    copyOpacity,
    copyTranslateYPx,
    plinthTitleOpacity,
    plinthTitleTranslateYPx,
    pedestals,
    navbarIsLight: curtainLiftT >= 0.78,
  };
}

export interface KitchenWipeFrame {
  /** 0..1 progress of dark woven fabric peeling right-to-left */
  wipeT: number;
  /** Dark curtain translateX percentage (0% covering -> -106% peeled away) */
  curtainTranslateXPct: number;
  /** 0..1 progress of horizontal culinary showcase track */
  trackT: number;
  /** 0..1 horizontal scroll progress applied to overflow width */
  horizontalRatio: number;
  /** True once dark veil has peeled far enough to show warm linen header */
  navbarIsLight: boolean;
}

/**
 * Pure reversible scroll function for Chapter 4 (Royal African Kitchen):
 * - p = 0.00..0.28: Dark woven obsidian curtain with frayed vertical edge peels
 *   smoothly right-to-left (mirroring 00:32-00:35 in the reference video).
 * - p = 0.24..0.94: Culinary dishes & banquet cards glide horizontally across
 *   the framed warm linen exhibition (mirroring 00:35-00:39 in the reference).
 */
export function computeKitchenWipeState(rawP: number): KitchenWipeFrame {
  const p = clamp01(rawP);
  const wipeT = easeInOutCubic(rangeProgress(p, 0, 0.28));
  const trackT = easeInOutCubic(rangeProgress(p, 0.24, 0.94));

  return {
    wipeT,
    curtainTranslateXPct: -(wipeT * 120) || 0,
    trackT,
    horizontalRatio: trackT,
    navbarIsLight: wipeT >= 0.45,
  };
}

export interface WordmarkRevealFrame {
  /** 0..1 progress of left-to-right stitched reveal */
  revealT: number;
  /** Percentage of right side still clipped (100% hidden -> 0% fully stitched) */
  clipRightPct: number;
  /** Subtle parallax drift on the monumental gold letters */
  translateYPx: number;
}

/**
 * Pure reversible scroll function for the monumental bottom wordmark
 * (`ROYAL AFRICAN PRIDE`, mirroring `VEIL & BLOOM` stitching in at 00:41-00:43).
 */
export function computeWordmarkReveal(rawP: number): WordmarkRevealFrame {
  const revealT = easeOutCubic(rangeProgress(clamp01(rawP), 0.08, 0.82));
  return {
    revealT,
    clipRightPct: ((1 - revealT) * 100) || 0,
    translateYPx: ((1 - revealT) * 28) || 0,
  };
}

export interface ReelCardFocus {
  /** Signed distance from focus line in viewport widths */
  offsetRatio: number;
  /** 0..1 proximity attenuation (0 = dead-on focus line, 1 = far peripheral) */
  attenuation: number;
  /** Visual opacity of the dish card (1.0 at focus -> 0.56 at edge) */
  opacity: number;
  /** Subtle focal scale (1.0 at focus -> 0.94 at edge) */
  scale: number;
  /** Counter-drift shift in px applied to the inner 1.12x scaled photo */
  imageShiftPx: number;
}

/**
 * Pure Scrolltide sideways-reel focus-line calculation:
 * Cards crossing the viewport focus line (default 52% across viewport) render at
 * crisp full scale & opacity while peripheral cards softly recede and photos drift.
 */
export function computeReelCardFocus(
  cardCenterX: number,
  viewportWidth: number,
  focusFraction = 0.52
): ReelCardFocus {
  const vw = Math.max(viewportWidth, 320);
  const offsetRatio = (cardCenterX - vw * focusFraction) / vw;
  const attenuation = clamp01(Math.abs(offsetRatio) * 1.35);
  const rawShift = Math.max(-36, Math.min(36, offsetRatio * -44));
  return {
    offsetRatio,
    attenuation,
    opacity: 1 - attenuation * 0.42,
    scale: 1 - attenuation * 0.06,
    imageShiftPx: rawShift || 0,
  };
}

