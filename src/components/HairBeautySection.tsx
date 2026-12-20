import React, { useRef, useState } from 'react';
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

const FILTER_TABS: { id: HairCategory; label: string }[] = [
  { id: 'all', label: 'All looks' },
  { id: 'video', label: 'Video reels' },
  { id: 'wigs', label: 'Luxury wigs' },
  { id: 'braids', label: 'Braids' },
  { id: 'styling', label: 'Silk styling' },
];

const BRAND_PREVIEW_MEDIA: {
  mediaType: 'video' | 'image';
  src: string;
  poster?: string;
}[] = [
  {
    mediaType: 'video',
    src: BRAND_CONFIG.featuredVideoReel,
    poster: BRAND_CONFIG.featuredVideoPoster,
  },
  {
    mediaType: 'image',
    src: '/assets/images/hair_empress_silk_waves_1797206801198.jpg',
  },
  {
    mediaType: 'image',
    src: '/assets/images/hair_royal_knotless_braids_1797206802998.jpg',
  },
  {
    mediaType: 'image',
    src: '/assets/images/hair_hd_lace_silk_press_1797206801886.jpg',
  },
];

export function HairBeautySection({
  looks,
  onAddLocalMedia,
  onSelectMedia,
  onInquireHair,
}: HairBeautySectionProps) {
  const [activeFilter, setActiveFilter] = useState<HairCategory>('all');
  const [activeBrandIdx, setActiveBrandIdx] = useState<number>(0);
  const [playingVideos, setPlayingVideos] = useState<Record<string, boolean>>({});
  const [mutedVideos, setMutedVideos] = useState<Record<string, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const visibleLooks = filterHairLooks(looks, activeFilter);
  const activeBrand =
    HAIR_BRANDS_SHOWCASE[activeBrandIdx] || HAIR_BRANDS_SHOWCASE[0];
  const activePreview =
    BRAND_PREVIEW_MEDIA[activeBrandIdx] || BRAND_PREVIEW_MEDIA[0];

  const handleFilePreviewUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const isVideo = file.type.startsWith('video/');
    const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');

    const newItem: HairLookItem = {
      id: `local-${Date.now()}`,
      title:
        cleanName || (isVideo ? 'New Studio Video Reel' : 'New Hairstyle Look'),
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
      data-surface="dark"
      aria-labelledby="hair-beauty-heading"
      className="scroll-mt-16 bg-[#0B0A09] py-24 text-[#F2ECE1] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Editorial Header with Authentic Parchment Crest Plaque */}
        <div
          data-reveal
          className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="tabular-readout text-xs text-[#E2BE72]">02</span>
              <span
                aria-hidden="true"
                className="hairline-gold-dark w-8 shrink-0"
              />
            </div>
            <h2
              id="hair-beauty-heading"
              className="mt-4 font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#F2ECE1]"
            >
              Royal Headmistress &amp; Royal Empress
            </h2>
            <p className="mt-4 max-w-xl text-base leading-[1.65] text-[#B5ACA0]">
              Glueless HD lace wigs, single-donor raw virgin bundles, and
              featherweight studio braids. Watch live studio reels or upload a
              new photo or clip to preview it in the lookbook.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
            {/* Authentic black-ink crest rendered cleanly on warm alabaster */}
            <div className="rounded-lg border border-[#F2ECE1]/15 bg-[#F4EFE6] px-4 py-2">
              <SafeMediaImage
                src={BRAND_CONFIG.royalHeadmistressLogo}
                alt="Royal Headmistress brand crest"
                fallbackTitle="Royal Headmistress"
                className="crest-letterpress h-12 w-32 object-contain sm:h-14 sm:w-36"
              />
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
                className="inline-flex h-11 items-center gap-2 rounded-md border border-[#F2ECE1]/18 bg-[#171512] px-4 text-sm font-medium text-[#F2ECE1] transition-[border-color,color,background-color,transform] duration-150 hover:border-[#CFA34B]/60 hover:text-[#E2BE72] active:scale-[0.97] whitespace-nowrap cursor-pointer"
              >
                <Plus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Add photo or video</span>
              </button>
            </div>
          </div>
        </div>

        {/* Lookbook Filter Bar */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-[#F2ECE1]/10 py-3.5">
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
                  className={`h-9 rounded-md px-3.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#F2ECE1] text-[#0B0A09]'
                      : 'text-[#B5ACA0] hover:bg-[#171512] hover:text-[#F2ECE1]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <span className="tabular-readout text-xs text-[#847C70]">
            {visibleLooks.length}{' '}
            {visibleLooks.length === 1 ? 'look' : 'looks'}
          </span>
        </div>

        {/* 4-Column Editorial Lookbook Grid */}
        {visibleLooks.length === 0 ? (
          <div className="mt-8 rounded-xl border border-[#F2ECE1]/9 bg-[#171512] p-12 text-center">
            <p className="font-display text-2xl font-medium text-[#F2ECE1]">
              No looks in this category yet
            </p>
            <p className="mt-2 text-sm text-[#B5ACA0]">
              Switch filters or add a hairstyle photo or video reel to preview
              it here.
            </p>
          </div>
        ) : (
          <div
            data-testid="hair-lookbook-grid"
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {visibleLooks.map((item) => {
              const isPaused = playingVideos[item.id] === false;
              const isMuted = mutedVideos[item.id] !== false;

              return (
                <article
                  key={item.id}
                  className="group card-hover-lift flex h-full flex-col overflow-hidden rounded-xl border border-[#F2ECE1]/9 bg-[#171512]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0B0A09]">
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
                          className="media-hover-zoom h-full w-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0A09]/85 to-transparent"
                        />

                        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3">
                          <button
                            type="button"
                            onClick={() => onSelectMedia(item)}
                            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#F2ECE1]/18 bg-[#0B0A09]/82 px-3 text-xs font-medium text-[#F2ECE1] backdrop-blur-xs transition-[border-color,color,transform] duration-150 hover:border-[#CFA34B] hover:text-[#E2BE72] active:scale-[0.97] cursor-pointer"
                          >
                            <Play
                              className="h-3.5 w-3.5 text-[#CFA34B]"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                            <span>Full reel</span>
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
                              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#F2ECE1]/18 bg-[#0B0A09]/82 text-[#F2ECE1] backdrop-blur-xs transition-[border-color,color] duration-150 hover:border-[#CFA34B] hover:text-[#E2BE72] cursor-pointer"
                            >
                              {isPaused ? (
                                <Play className="h-[15px] w-[15px]" strokeWidth={1.5} />
                              ) : (
                                <Pause className="h-[15px] w-[15px]" strokeWidth={1.5} />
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
                              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#F2ECE1]/18 bg-[#0B0A09]/82 text-[#F2ECE1] backdrop-blur-xs transition-[border-color,color] duration-150 hover:border-[#CFA34B] hover:text-[#E2BE72] cursor-pointer"
                            >
                              {isMuted ? (
                                <VolumeX className="h-[15px] w-[15px]" strokeWidth={1.5} />
                              ) : (
                                <Volume2 className="h-[15px] w-[15px]" strokeWidth={1.5} />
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
                          className="media-hover-zoom h-full w-full object-cover object-top"
                        />
                      </button>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs font-medium text-[#E2BE72] tabular-nums">
                        {item.brandLine}
                        {item.mediaType === 'video' && item.duration
                          ? ` · ${item.duration}`
                          : ''}
                      </p>
                      <h3 className="mt-1.5 font-display text-[22px] font-medium leading-snug text-[#F2ECE1]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#B5ACA0]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-[#F2ECE1]/9 pt-3 text-xs text-[#847C70]">
                      {item.specs}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Signature Collections & Studio Lines Showcase */}
        <div className="mt-20 border-t border-[#F2ECE1]/10 pt-16">
          <div
            data-reveal
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <h3 className="font-display text-3xl font-medium tracking-[-0.015em] text-[#F2ECE1] sm:text-4xl">
              Signature collections &amp; studio lines
            </h3>
            <p className="max-w-md text-sm text-[#B5ACA0]">
              Select a line to inspect origin, lengths, textures, and fitting
              options.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left Interactive Numbered Index */}
            <div className="divide-y divide-[#F2ECE1]/9 border-y border-[#F2ECE1]/9 lg:col-span-7">
              {HAIR_BRANDS_SHOWCASE.map((brand, idx) => {
                const selected = idx === activeBrandIdx;
                return (
                  <div
                    key={brand.id}
                    onMouseEnter={() => setActiveBrandIdx(idx)}
                    className={`group relative transition-colors duration-150 ${
                      selected ? 'bg-[#171512]' : 'hover:bg-[#11100E]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[2px] transition-opacity duration-150 ${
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
                          className={`tabular-readout mt-1 text-xs transition-colors duration-150 ${
                            selected ? 'text-[#E2BE72]' : 'text-[#847C70]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <span className="block text-xs font-medium text-[#E2BE72]">
                            {brand.subtitle}
                          </span>
                          <h4
                            className={`mt-1 font-display text-2xl font-medium transition-colors duration-150 ${
                              selected
                                ? 'text-[#F2ECE1]'
                                : 'text-[#B5ACA0] group-hover:text-[#F2ECE1]'
                            }`}
                          >
                            {brand.name}
                          </h4>
                          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#B5ACA0]">
                            {brand.highlight}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#847C70]">
                            <span>{brand.origin}</span>
                            <span aria-hidden="true">·</span>
                            <span>{brand.textureNote}</span>
                          </div>
                        </div>
                      </div>
                      <span className="tabular-readout shrink-0 text-xs text-[#847C70]">
                        {brand.lengths}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Right Curated Preview Card with Unique Media Per Line */}
            <div className="overflow-hidden rounded-xl border border-[#F2ECE1]/10 bg-[#171512] lg:sticky lg:top-24 lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0A09]">
                {activePreview.mediaType === 'video' ? (
                  <video
                    key={activeBrand.id}
                    src={activePreview.src}
                    poster={activePreview.poster}
                    muted
                    loop
                    playsInline
                    autoPlay
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <SafeMediaImage
                    key={activeBrand.id}
                    src={activePreview.src}
                    alt={activeBrand.name}
                    fallbackTitle={activeBrand.name}
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-xs font-medium text-[#E2BE72]">
                  {activeBrand.subtitle}
                </p>
                <h4 className="mt-1.5 font-display text-2xl font-medium text-[#F2ECE1]">
                  {activeBrand.name}
                </h4>

                <dl className="mt-5 divide-y divide-[#F2ECE1]/9 border-y border-[#F2ECE1]/9 text-sm">
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="text-[#847C70]">Grade</dt>
                    <dd className="text-right text-[#F2ECE1]">
                      {activeBrand.origin}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="text-[#847C70]">Lengths</dt>
                    <dd className="tabular-readout text-right text-[#F2ECE1]">
                      {activeBrand.lengths}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="text-[#847C70]">Textures</dt>
                    <dd className="text-right text-[#F2ECE1]">
                      {activeBrand.textureNote}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => onInquireHair(activeBrand.name)}
                  className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#CFA34B] px-5 text-sm font-medium text-[#0B0A09] transition-[background-color,transform] duration-150 hover:bg-[#DFB763] active:scale-[0.97] cursor-pointer"
                >
                  <span>Inquire about {activeBrand.name}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
