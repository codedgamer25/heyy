import React, { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { ArrowRight, Pause, Play, Plus, Volume2, VolumeX } from 'lucide-react';
import {
  BRAND_CONFIG,
  HAIR_BRANDS_SHOWCASE,
  type HairCategory,
  type HairLookItem,
} from '../data/brandData';
import { filterHairLooks } from '../utils/catalogLogic';
import { SafeMediaImage } from './Parallax3D';

interface HairBeautySectionProps {
  looks: HairLookItem[];
  onAddLocalMedia: (item: HairLookItem) => void;
  onSelectMedia: (item: HairLookItem) => void;
  onInquireHair: (brandName: string) => void;
}

type CraftKey = 'wigs' | 'braids' | 'styling';

const CRAFT_PILLARS: {
  id: CraftKey;
  label: string;
  headline: string;
  note: string;
  previewImage: string;
  caption: string;
}[] = [
  {
    id: 'wigs',
    label: 'Wigs',
    headline: 'Glueless HD Lace Units',
    note: 'Pre-plucked natural hairlines and breathable elastic security tailored for sixty-second wear with zero adhesive.',
    previewImage: '/src/assets/images/hair_empress_silk_waves_1797206801198.jpg',
    caption: 'Single-Donor Raw Virgin · 180% Density',
  },
  {
    id: 'braids',
    label: 'Braids',
    headline: 'Featherweight Knotless Craft',
    note: 'Scalp-first parting finished with soft curled ends and brushed antique gold cuffs that move lightly all day.',
    previewImage: '/src/assets/images/hair_royal_knotless_braids_1797206802998.jpg',
    caption: 'Tension-Free Knotless · Hand-Placed Cuffs',
  },
  {
    id: 'styling',
    label: 'Styling',
    headline: 'Mirror Silk Press & Cut',
    note: 'Single-donor movement tailored into sharp collarbone bobs, wispy fringe units, and dimensional salon toning.',
    previewImage: '/src/assets/images/hair_hd_lace_silk_press_1797206801886.jpg',
    caption: '13x4 HD Frontal · Glass-Smooth Finish',
  },
];

const FILTER_TABS: { id: HairCategory; label: string }[] = [
  { id: 'all', label: 'All Looks' },
  { id: 'video', label: 'Video Reels' },
  { id: 'wigs', label: 'Luxury Wigs' },
  { id: 'braids', label: 'Braids' },
  { id: 'styling', label: 'Silk Styling' },
];

export function HairBeautySection({
  looks,
  onAddLocalMedia,
  onSelectMedia,
  onInquireHair,
}: HairBeautySectionProps) {
  const [activeCraft, setActiveCraft] = useState<CraftKey>('wigs');
  const [activeFilter, setActiveFilter] = useState<HairCategory>('all');
  const [activeBrandIdx, setActiveBrandIdx] = useState<number>(0);
  const [playingVideos, setPlayingVideos] = useState<Record<string, boolean>>({});
  const [mutedVideos, setMutedVideos] = useState<Record<string, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const craftVisualRef = useRef<HTMLDivElement>(null);
  const lookbookGridRef = useRef<HTMLDivElement>(null);

  const visibleLooks = filterHairLooks(looks, activeFilter);
  const currentCraft =
    CRAFT_PILLARS.find((item) => item.id === activeCraft) || CRAFT_PILLARS[0];
  const activeBrand =
    HAIR_BRANDS_SHOWCASE[activeBrandIdx] || HAIR_BRANDS_SHOWCASE[0];
  const brandPreviewImages = [
    '/src/assets/images/hair_hd_lace_silk_press_1797206801886.jpg',
    '/src/assets/images/hair_empress_silk_waves_1797206801198.jpg',
    '/src/assets/images/hair_royal_knotless_braids_1797206802998.jpg',
    '/src/assets/images/hair_empress_silk_waves_1797206801198.jpg',
  ];

  // Smooth Anime.js editorial frame cross-transition when craft tab switches
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
      !craftVisualRef.current
    ) {
      return;
    }

    const anim = animate(craftVisualRef.current, {
      opacity: [0.55, 1],
      scale: [1.03, 1],
      duration: 540,
      ease: 'outExpo',
    });

    return () => {
      anim.pause();
    };
  }, [activeCraft]);

  // Anime.js tactile stagger whenever lookbook filter changes
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
      !lookbookGridRef.current
    ) {
      return;
    }
    const cards = lookbookGridRef.current.querySelectorAll('article');
    if (cards.length === 0) return;

    const anim = animate(cards, {
      translateY: [16, 0],
      opacity: [0, 1],
      duration: 480,
      delay: stagger(55),
      ease: 'outQuart',
    });

    return () => {
      anim.pause();
    };
  }, [activeFilter, visibleLooks.length]);

  const handleFilePreviewUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const isVideo = file.type.startsWith('video/');
    const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');

    const newItem: HairLookItem = {
      id: `local-${Date.now()}`,
      title: cleanName || (isVideo ? 'New Studio Video Reel' : 'New Hairstyle Look'),
      brandLine: 'Royal Headmistress',
      category: 'wigs',
      mediaType: isVideo ? 'video' : 'image',
      src: objectUrl,
      duration: isVideo ? 'Preview' : undefined,
      specs: isVideo ? 'Studio video reel' : 'Lookbook portrait',
      description:
        'Added directly to your Royal Headmistress lookbook preview for review.',
    };

    onAddLocalMedia(newItem);
    setActiveFilter('all');
    e.target.value = '';
  };

  return (
    <section
      id="hair-beauty"
      aria-labelledby="hair-beauty-heading"
      className="bg-woven-obsidian relative border-t border-[#F2ECE1]/10 py-24 text-[#F2ECE1] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* ====================================================================
            HAIR & BEAUTY FEATURED EDITORIAL SPLIT
            Left: High-fashion editorial craft portrait frame
            Right: Manifesto, craft selector, seamless foil crest & media upload
            ==================================================================== */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Campaign Frame (replaces wireframe SVG box) */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-[#F2ECE1]/12 bg-[#12100E]">
              <div
                ref={craftVisualRef}
                className="relative aspect-[4/5] w-full overflow-hidden will-change-transform"
              >
                <SafeMediaImage
                  src={currentCraft.previewImage}
                  alt={currentCraft.headline}
                  fallbackTitle={currentCraft.headline}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/85 via-transparent to-transparent"
                />
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 border-t border-[#F2ECE1]/18 pt-3.5">
                  <div>
                    <p className="font-display text-xl font-medium text-[#F5EFE6]">
                      {currentCraft.headline}
                    </p>
                    <p className="mt-0.5 text-xs text-[#C8C0B4]">
                      {currentCraft.caption}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Manifesto + Craft Switcher + Seamless Crest */}
          <div className="lg:col-span-7">
            <h2
              id="hair-beauty-heading"
              className="font-display text-[clamp(2.5rem,4.8vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.02em] text-[#F5EFE6]"
            >
              Royal Headmistress{' '}
              <em className="font-normal italic text-[#E5C170]">&amp;</em>{' '}
              Royal Empress
            </h2>

            <p className="mt-5 max-w-xl text-[15px] leading-[1.68] text-[#C8C0B4] sm:text-base">
              Glueless HD lace wigs, single-donor raw virgin bundles, and protective studio artistry. Watch live video reels straight from the studio floor or preview new looks directly in the archive below.
            </p>

            {/* Interactive 3-Pillar Craft Switcher */}
            <div className="mt-8 border-y border-[#F2ECE1]/12 py-6">
              <div
                role="group"
                aria-label="Hair atelier craft pillars"
                className="flex flex-wrap items-center gap-7"
              >
                {CRAFT_PILLARS.map((pillar) => {
                  const isActive = activeCraft === pillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => {
                        setActiveCraft(pillar.id);
                        setActiveFilter(pillar.id);
                      }}
                      className={`relative pb-2 text-xs font-semibold uppercase tracking-[0.18em] transition-all active:scale-[0.97] cursor-pointer ${
                        isActive
                          ? 'text-[#E5C170]'
                          : 'text-[#8F877B] hover:text-[#F2ECE1]'
                      }`}
                    >
                      {pillar.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="stitch-divider-dark absolute inset-x-0 bottom-0"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 max-w-xl font-display text-xl italic leading-relaxed text-[#E0D8CC]">
                {currentCraft.note}
              </p>
            </div>

            {/* Seamless Foil Crest Lockup + Local Media Upload Trigger */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
              {/* <!-- REPLACE WITH ROYAL HEADMISTRESS LOGO --> */}
              <div className="flex items-center gap-4">
                <div className="w-36 shrink-0 sm:w-40">
                  <SafeMediaImage
                    src={BRAND_CONFIG.royalHeadmistressLogo}
                    alt="Royal Headmistress brand crest"
                    fallbackTitle="Royal Headmistress"
                    className="logo-gold-foil h-14 w-full object-contain"
                  />
                </div>
                <div className="text-xs text-[#A89F91]">
                  <p className="font-medium text-[#F2ECE1]">
                    Royal Headmistress Studio
                  </p>
                  <p className="mt-0.5">Custom fittings &amp; video lookbooks</p>
                </div>
              </div>

              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*,image/*"
                  onChange={handleFilePreviewUpload}
                  className="sr-only"
                  aria-label="Upload hairstyle photo or video preview"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-11 items-center gap-2 border border-[#CFA34B]/50 px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#E5C170] transition-all hover:bg-[#CFA34B] hover:text-[#0B0A09] active:scale-[0.98] whitespace-nowrap cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Photo or Video</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Lookbook Filter Bar */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-y border-[#F2ECE1]/12 py-4">
          <div
            role="tablist"
            aria-label="Filter hairstyles and videos"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#CFA34B] text-[#0B0A09]'
                      : 'border border-[#F2ECE1]/14 text-[#C8C0B4] hover:border-[#CFA34B]/50 hover:text-[#F2ECE1]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <span className="tabular-readout text-[11px] uppercase tracking-[0.16em] text-[#8F877B]">
            {visibleLooks.length} {visibleLooks.length === 1 ? 'Look' : 'Looks'}
          </span>
        </div>

        {/* <!-- ADD HAIRSTYLE PHOTO OR VIDEO --> Uniform Architectural 4-Column Lookbook Grid */}
        {visibleLooks.length === 0 ? (
          <div className="mt-12 border border-[#F2ECE1]/12 bg-[#12100E] p-12 text-center">
            <p className="font-display text-2xl text-[#F2ECE1]">
              No looks in this category yet
            </p>
            <p className="mt-2 text-sm text-[#A89F91]">
              Switch filters or add a hairstyle photo or video reel to preview it here.
            </p>
          </div>
        ) : (
          <div
            ref={lookbookGridRef}
            data-testid="hair-lookbook-grid"
            className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4"
          >
            {visibleLooks.map((item) => {
              const isPaused = playingVideos[item.id] === false;
              const isMuted = mutedVideos[item.id] !== false;

              return (
                <article
                  key={item.id}
                  className="group flex h-full flex-col overflow-hidden border border-[#F2ECE1]/12 bg-[#110F0D] transition-all duration-200 hover:-translate-y-1 hover:border-[#CFA34B]/45"
                >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0A0908]">
                      {item.mediaType === 'video' ? (
                        <>
                          <video
                            id={`video-${item.id}`}
                            src={item.src}
                            poster={item.poster}
                            muted={isMuted}
                            loop
                            playsInline
                            autoPlay
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/85 via-[#0A0908]/15 to-transparent"
                          />

                          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => onSelectMedia(item)}
                              className="inline-flex min-h-9 items-center gap-1.5 border border-[#CFA34B]/50 bg-[#0A0908]/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5C170] backdrop-blur-sm transition-all hover:bg-[#CFA34B] hover:text-[#0B0A09] active:scale-[0.97] cursor-pointer"
                            >
                              <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                              <span>Full Reel</span>
                            </button>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                aria-label={
                                  isPaused
                                    ? `Play ${item.title}`
                                    : `Pause ${item.title}`
                                }
                                onClick={() => {
                                  const vid = document.getElementById(
                                    `video-${item.id}`
                                  ) as HTMLVideoElement | null;
                                  if (!vid) return;
                                  if (vid.paused) {
                                    void vid.play();
                                    setPlayingVideos((prev) => ({
                                      ...prev,
                                      [item.id]: true,
                                    }));
                                  } else {
                                    vid.pause();
                                    setPlayingVideos((prev) => ({
                                      ...prev,
                                      [item.id]: false,
                                    }));
                                  }
                                }}
                                className="inline-flex h-9 w-9 items-center justify-center border border-[#F2ECE1]/20 bg-[#0A0908]/80 text-[#F2ECE1] backdrop-blur-sm transition-colors hover:border-[#CFA34B] hover:text-[#E5C170] cursor-pointer"
                              >
                                {isPaused ? (
                                  <Play className="h-3.5 w-3.5" />
                                ) : (
                                  <Pause className="h-3.5 w-3.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                aria-label={
                                  isMuted
                                    ? `Unmute ${item.title}`
                                    : `Mute ${item.title}`
                                }
                                onClick={() =>
                                  setMutedVideos((prev) => ({
                                    ...prev,
                                    [item.id]: !isMuted,
                                  }))
                                }
                                className="inline-flex h-9 w-9 items-center justify-center border border-[#F2ECE1]/20 bg-[#0A0908]/80 text-[#F2ECE1] backdrop-blur-sm transition-colors hover:border-[#CFA34B] hover:text-[#E5C170] cursor-pointer"
                              >
                                {isMuted ? (
                                  <VolumeX className="h-3.5 w-3.5" />
                                ) : (
                                  <Volume2 className="h-3.5 w-3.5" />
                                )}
                              </button>
                            </div>
                          </div>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSelectMedia(item)}
                          aria-label={`Inspect ${item.title}`}
                          className="block h-full w-full text-left cursor-pointer"
                        >
                          <SafeMediaImage
                            src={item.src}
                            alt={item.title}
                            fallbackTitle={item.title}
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/60 via-transparent to-transparent"
                          />
                        </button>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#CFA34B]">
                          {item.brandLine}
                          {item.mediaType === 'video' && item.duration
                            ? ` · ${item.duration}`
                            : ''}
                        </p>
                        <h3 className="mt-2 font-display text-[22px] font-medium leading-snug text-[#F5EFE6]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#A89F91]">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-[#F2ECE1]/10 pt-3 text-xs text-[#C8C0B4]">
                        {item.specs}
                      </div>
                    </div>
                </article>
              );
            })}
          </div>
        )}

        {/* <!-- ADD HAIR BRAND OR STYLE --> Interactive Editorial Signature Lines Showcase */}
        <div className="mt-24 border-t border-[#F2ECE1]/12 pt-14">
          <div
            data-reveal
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <h3 className="font-display text-3xl font-medium tracking-[-0.01em] text-[#F5EFE6] sm:text-4xl">
                Hair Brands <em className="font-normal italic text-[#E5C170]">&amp;</em> Signature Lines
              </h3>
            </div>
            <p className="max-w-md text-xs text-[#A89F91]">
              Select any house collection to inspect textures, available lengths, and bespoke fitting options.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Interactive Numbered Index */}
            <div className="divide-y divide-[#F2ECE1]/12 border-y border-[#F2ECE1]/12 lg:col-span-7">
              {HAIR_BRANDS_SHOWCASE.map((brand, idx) => {
                const selected = idx === activeBrandIdx;
                return (
                  <div
                    key={brand.id}
                    onMouseEnter={() => setActiveBrandIdx(idx)}
                    className={`group relative transition-colors duration-200 ${
                      selected ? 'bg-[#14120F]' : 'hover:bg-[#110F0D]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[2px] transition-opacity duration-200 ${
                        selected ? 'bg-[#CFA34B] opacity-100' : 'opacity-0'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setActiveBrandIdx(idx)}
                      aria-expanded={selected}
                      className="flex w-full items-start justify-between gap-4 px-5 py-6 text-left cursor-pointer sm:px-6"
                    >
                      <div className="flex items-start gap-5">
                        <span
                          className={`tabular-readout mt-1 text-xs transition-colors ${
                            selected ? 'text-[#E5C170]' : 'text-[#6F685E]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#CFA34B]">
                            {brand.subtitle}
                          </span>
                          <h4
                            className={`mt-1 font-display text-2xl font-medium transition-colors sm:text-[26px] ${
                              selected ? 'text-[#F5EFE6]' : 'text-[#D6CEC2] group-hover:text-[#F5EFE6]'
                            }`}
                          >
                            {brand.name}
                          </h4>
                          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A89F91]">
                            {brand.highlight}
                          </p>
                          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#C8C0B4]">
                            <span>{brand.origin}</span>
                            <span className="text-[#CFA34B]/50">·</span>
                            <span>{brand.textureNote}</span>
                          </div>
                        </div>
                      </div>
                      <span className="tabular-readout shrink-0 text-[11px] uppercase tracking-[0.12em] text-[#8F877B]">
                        {brand.lengths}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Right Curated Preview Card for Active Hair Brand */}
            <div className="border border-[#F2ECE1]/12 bg-[#110F0D] lg:sticky lg:top-24 lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0908]">
                <SafeMediaImage
                  key={activeBrand.id}
                  src={brandPreviewImages[activeBrandIdx] || brandPreviewImages[0]}
                  alt={activeBrand.name}
                  fallbackTitle={activeBrand.name}
                  className="h-full w-full object-cover object-top transition-opacity duration-300"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#110F0D] via-transparent to-transparent"
                />
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#CFA34B]">
                  {activeBrand.subtitle}
                </p>
                <h4 className="mt-1.5 font-display text-2xl font-medium text-[#F5EFE6]">
                  {activeBrand.name}
                </h4>

                <dl className="mt-5 divide-y divide-[#F2ECE1]/10 border-y border-[#F2ECE1]/10 text-xs">
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="uppercase tracking-[0.14em] text-[#8F877B]">
                      Grade
                    </dt>
                    <dd className="text-right text-[#E3DCD0]">{activeBrand.origin}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="uppercase tracking-[0.14em] text-[#8F877B]">
                      Lengths
                    </dt>
                    <dd className="tabular-readout text-right text-[#E3DCD0]">
                      {activeBrand.lengths}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="uppercase tracking-[0.14em] text-[#8F877B]">
                      Textures
                    </dt>
                    <dd className="text-right text-[#E3DCD0]">
                      {activeBrand.textureNote}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => onInquireHair(activeBrand.name)}
                  className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 bg-[#CFA34B] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0B0A09] transition-colors hover:bg-[#E5C170] active:scale-[0.985] cursor-pointer"
                >
                  <span>Inquire About {activeBrand.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
