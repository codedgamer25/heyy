/**
 * ============================================================================
 * ROYAL AFRICAN PRIDE - MODULAR BRAND DATA REGISTRY
 * ============================================================================
 * Edit this file to swap logos, add tonight's hairstyle videos or photos,
 * update Royal Kitchen dishes, or append new sub-businesses under the umbrella.
 */

export type HairCategory = 'all' | 'video' | 'wigs' | 'braids' | 'styling';
export type KitchenCategory = 'all' | 'signature' | 'catering' | 'drinks';

export interface HairLookItem {
  id: string;
  title: string;
  brandLine: string;
  category: Exclude<HairCategory, 'all' | 'video'>;
  mediaType: 'video' | 'image';
  src: string;
  poster?: string;
  duration?: string;
  specs: string;
  description: string;
  featured?: boolean;
}

export interface HairBrandShowcase {
  id: string;
  name: string;
  subtitle: string;
  origin: string;
  lengths: string;
  textureNote: string;
  highlight: string;
}

export interface KitchenOffering {
  id: string;
  title: string;
  category: Exclude<KitchenCategory, 'all'>;
  servingInfo: string;
  priceNote: string;
  image?: string;
  description: string;
  spiceLevel: string;
}

export interface SubBusiness {
  id: string;
  slug: string;
  name: string;
  division: string;
  tagline: string;
  description: string;
  status: 'Active' | 'Launching Soon' | 'Concept';
  ctaLabel: string;
  sectionHref?: string;
  accentNumeral: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

/* ============================================================================
 * BRAND IDENTITY & MULTI-PLANE PARALLAX LAYERS
 * <!-- REPLACE WITH ROYAL HEADMISTRESS LOGO -->
 * ============================================================================ */
export const BRAND_CONFIG = {
  umbrellaName: 'Royal African Pride',
  heroHeadline: 'One house for luxury hair, culinary heritage, and bold African ventures.',
  heroSubheadline:
    'Built as a modular home for every business under Royal African Pride. Step inside Royal Headmistress wigs, Royal African Kitchen, and the ventures launching next.',

  /* Multi-plane Nano Banana Parallax cover layers (z-scene, z-mid RGBA, z-near parting columns) */
  coverSceneLayer: '/assets/layers/cover-scene.webp',
  coverMidLayer: '/assets/layers/cover-mid.webp',
  coverNearLeftLayer: '/assets/layers/cover-near-left.webp',
  coverNearRightLayer: '/assets/layers/cover-near-right.webp',

  /* <!-- REPLACE WITH ROYAL HEADMISTRESS LOGO --> */
  royalHeadmistressLogo: '/assets/aistudio/IMG-20261214-WA0009_18bbe9c5.jpg',
  featuredVideoReel: '/assets/aistudio/VID-20261214-WA0012_b8f6809f.mp4',
  featuredVideoPoster: '/src/assets/images/hair_hd_lace_silk_press_1797206801886.jpg',
};

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'hair-beauty', label: 'Royal Headmistress', href: '#hair-beauty' },
  { id: 'royal-kitchen', label: 'Royal Kitchen', href: '#royal-kitchen' },
  { id: 'ventures', label: 'Ventures', href: '#ventures' },
];

/* ============================================================================
 * HAIR & BEAUTY - LOOKBOOK GALLERY (VIDEOS & PHOTOS)
 * <!-- ADD HAIRSTYLE PHOTO OR VIDEO -->
 * Duplicate any entry below and point `src` to your uploaded file in /assets/.
 * ============================================================================ */
export const INITIAL_HAIR_LOOKS: HairLookItem[] = [
  {
    id: 'look-glueless-bang-bob-video',
    title: 'Empress Blunt-Cut Bang Unit',
    brandLine: 'Royal Headmistress',
    category: 'wigs',
    mediaType: 'video',
    /* <!-- UPLOADED VIDEO REEL: Replace or duplicate for tonight's new video drops --> */
    src: '/assets/aistudio/VID-20261214-WA0012_b8f6809f.mp4',
    poster: '/src/assets/images/hair_hd_lace_silk_press_1797206801886.jpg',
    duration: '0:37',
    specs: 'Glueless band, HD lace part, silky straight',
    description:
      'Live studio reel showing natural movement, wispy fringe framing, secure elastic cap construction, and clean parting.',
    featured: true,
  },
  {
    id: 'look-empress-body-waves',
    title: 'Sovereign Jet-Black Body Waves',
    brandLine: 'Royal Empress',
    category: 'wigs',
    mediaType: 'image',
    /* <!-- ADD HAIRSTYLE PHOTO --> */
    src: '/src/assets/images/hair_empress_silk_waves_1797206801198.jpg',
    specs: 'Raw virgin, 26 in, 180% density',
    description:
      'Full-bodied single-donor waves finished with a pre-plucked melt hairline and mirror shine from root to tip.',
  },
  {
    id: 'look-goddess-knotless',
    title: 'Gilded Knotless Goddess Braids',
    brandLine: 'Royal Headmistress',
    category: 'braids',
    mediaType: 'image',
    /* <!-- ADD HAIRSTYLE PHOTO --> */
    src: '/src/assets/images/hair_royal_knotless_braids_1797206802998.jpg',
    specs: 'Waist length, featherweight, brushed gold cuffs',
    description:
      'Tension-free knotless braiding finished with soft curled ends and hand-placed gold cuffs that move lightly all day.',
  },
  {
    id: 'look-hd-silk-bob',
    title: 'Obsidian HD Lace Silk Bob',
    brandLine: 'Royal Empress',
    category: 'styling',
    mediaType: 'image',
    /* <!-- ADD HAIRSTYLE PHOTO --> */
    src: '/src/assets/images/hair_hd_lace_silk_press_1797206801886.jpg',
    specs: '13x4 HD frontal, 14 in, bone straight',
    description:
      'Sharp collarbone bob cut with a glass-smooth press, invisible ear-to-ear lace melt, and tailored side part.',
  },
];

/* ============================================================================
 * HAIR BRANDS & STYLES SHOWCASE
 * <!-- ADD HAIR BRAND OR STYLE -->
 * Add new house lines, partner hair collections, or signature installs here.
 * ============================================================================ */
export const HAIR_BRANDS_SHOWCASE: HairBrandShowcase[] = [
  {
    id: 'brand-headmistress-glueless',
    name: 'Royal Headmistress Glueless',
    subtitle: 'Ready-to-Wear Luxury Wigs',
    origin: 'Single-donor raw virgin',
    lengths: '12" to 30"',
    textureNote: 'Bone straight, silky fringe, loose wave',
    highlight: 'Pre-cut HD lace with an adjustable elastic band for 60-second installs without adhesive.',
  },
  {
    id: 'brand-empress-raw-bundles',
    name: 'Royal Empress Couture Bundles',
    subtitle: 'Raw Wefts & Custom Frontals',
    origin: 'Unprocessed raw hair',
    lengths: '16" to 32"',
    textureNote: 'Body wave, deep curly, kinky straight',
    highlight: 'Double-drawn thickness from root to end built to hold curls and last across years of installs.',
  },
  {
    id: 'brand-crown-braid-atelier',
    name: 'Crown Braiding Atelier',
    subtitle: 'Protective & Editorial Braids',
    origin: 'In-studio custom styling',
    lengths: 'Mid-back to floor',
    textureNote: 'Knotless, boho goddess, Fulani',
    highlight: 'Clean scalp-first parting paired with hand-selected brushed gold cuffs and soft curl blends.',
  },
  {
    id: 'brand-custom-color-vault',
    name: 'Empress Custom Color Studio',
    subtitle: 'Bespoke Toning & Unit Revamp',
    origin: 'Salon conditioning care',
    lengths: 'All unit lengths',
    textureNote: 'Espresso melt, honey bronze, jet black',
    highlight: 'Hand-painted dimensional color, gloss treatments, and full lace revitalization tailored to every unit.',
  },
];

/* ============================================================================
 * ROYAL AFRICAN KITCHEN - DISHES & CATERING
 * <!-- ADD KITCHEN DISH OR CATERING OFFERING -->
 * ============================================================================ */
export const KITCHEN_OFFERINGS: KitchenOffering[] = [
  {
    id: 'dish-smoky-jollof-suya',
    title: 'Smoky Party Jollof & Charred Beef Suya',
    category: 'signature',
    servingInfo: 'Single plate or family tray',
    priceNote: 'Signature Platter',
    image: '/src/assets/images/kitchen_royal_jollof_suya_1797206804852.jpg',
    description:
      'Long-grain Jollof simmered in roasted pepper reduction alongside yaji-crusted beef suya skewers and sweet fried plantains.',
    spiceLevel: 'Medium heat',
  },
  {
    id: 'dish-royal-banquet-catering',
    title: 'Royal Heritage Banquet & Event Catering',
    category: 'catering',
    servingInfo: '25 to 300 guests',
    priceNote: 'Private Events',
    image: '/src/assets/images/kitchen_catering_banquet_1797206804021.jpg',
    description:
      'Private dining and celebration tablescapes featuring melon-seed Egusi, grilled whole snapper with pepper sauce, puff-puff, and chilled Zobo.',
    spiceLevel: 'Tailored spice',
  },
  {
    id: 'dish-egusi-pounded-yam',
    title: 'Slow-Simmered Egusi & Pounded Yam',
    category: 'signature',
    servingInfo: 'Weekend chef special',
    priceNote: 'House Classic',
    image: '/src/assets/images/kitchen_egusi_pounded_yam_1797699075032.jpg',
    description:
      'Toasted melon seed stew folded with fresh leafy greens and tender braised beef, plated alongside warm velvety pounded yam.',
    spiceLevel: 'Warm & savory',
  },
  {
    id: 'dish-hibiscus-zobo-elixir',
    title: 'Spiced Hibiscus Zobo & Ginger Press',
    category: 'drinks',
    servingInfo: '750ml carafe or bar service',
    priceNote: 'Small Batch',
    image: '/src/assets/images/kitchen_hibiscus_zobo_1797699074785.jpg',
    description:
      'Cold-steeped hibiscus blossoms infused with sweet pineapple, whole cloves, star anise, and freshly pressed ginger root.',
    spiceLevel: 'Spiced, zero heat',
  },
];

/* ============================================================================
 * MODULAR SUB-BUSINESSES / EXPANDABLE VENTURES GRID
 * <!-- ADD SUB-BUSINESS -->
 * Append new objects here, or use the live Add Sub-Business builder on the page.
 * ============================================================================ */
export const INITIAL_SUB_BUSINESSES: SubBusiness[] = [
  {
    id: 'biz-royal-headmistress',
    slug: 'royal-headmistress',
    name: 'Royal Headmistress',
    division: 'Hair & Beauty',
    tagline: 'Premium Wigs & Luxury Hair',
    description:
      'Glueless HD lace units, raw virgin bundles, and studio video lookbooks crafted for effortless daily wear.',
    status: 'Active',
    ctaLabel: 'Explore Hair & Wigs',
    sectionHref: '#hair-beauty',
    accentNumeral: '01',
  },
  {
    id: 'biz-royal-kitchen',
    slug: 'royal-african-kitchen',
    name: 'Royal African Kitchen',
    division: 'Food & Culinary',
    tagline: 'Signature Dishes & Catering',
    description:
      'West African comfort classics, weekend trays, and full-service banquet catering prepared fresh to order.',
    status: 'Active',
    ctaLabel: 'Explore Royal Kitchen',
    sectionHref: '#royal-kitchen',
    accentNumeral: '02',
  },
  {
    id: 'biz-royal-attire',
    slug: 'royal-heritage-atelier',
    name: 'Royal Heritage Atelier',
    division: 'Fashion & Apparel',
    tagline: 'Modern Aso-Oke & Ceremonial Wear',
    description:
      'Tailored couture garments, modern Ankara capsules, and bespoke ceremonial styling from our fashion house.',
    status: 'Launching Soon',
    ctaLabel: 'Request Early Access',
    accentNumeral: '03',
  },
  {
    id: 'biz-royal-events',
    slug: 'royal-events-concierge',
    name: 'Royal Events & Decor',
    division: 'Experiences & Hospitality',
    tagline: 'Celebrations & Tablescape Styling',
    description:
      'End-to-end celebration curation uniting bridal hair prep, private banquet spreads, and warm cultural venue styling.',
    status: 'Concept',
    ctaLabel: 'Partner With Us',
    accentNumeral: '04',
  },
];

/* ============================================================================
 * FEATURED HOUSE PILLARS (3-PEDESTAL STONE SHELF + FULL-SCREEN DETAIL VIEW)
 * Mirrors the interactive 3-object collection plinth from the reference design.
 * ============================================================================ */
export interface HousePillar {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  story: string;
  mediaType: 'video' | 'image';
  mediaSrc: string;
  posterSrc?: string;
  logoOverlay?: string;
  sectionHref: string;
  themeBg: string;
  accentColor: string;
  specs: { label: string; value: string; note: string }[];
  footerNote: string;
}

export const HOUSE_PILLARS: HousePillar[] = [
  {
    id: 'pillar-royal-headmistress',
    title: 'Royal Headmistress',
    subtitle: 'Glueless Wigs, HD Lace, Studio Reels',
    summary: 'Flagship glueless units crafted for instant melt and mirror movement.',
    story:
      'Built for women who expect effortless polish in sixty seconds. Every Royal Headmistress unit pairs single-donor luster with breathable elastic security and natural hairline detailing.',
    mediaType: 'video',
    mediaSrc: '/assets/aistudio/VID-20261214-WA0012_b8f6809f.mp4',
    posterSrc: '/src/assets/images/hair_hd_lace_silk_press_1797206801886.jpg',
    logoOverlay: '/assets/aistudio/IMG-20261214-WA0009_18bbe9c5.jpg',
    sectionHref: '#hair-beauty',
    themeBg: '#16110B',
    accentColor: '#E5C170',
    specs: [
      { label: 'LACE', value: 'HD Transparent', note: 'pre-plucked natural hairline' },
      { label: 'FIT', value: 'Glueless Band', note: 'secure zero-adhesive install' },
      { label: 'FINISH', value: 'Mirror Silk', note: 'full cuticle virgin sheen' },
    ],
    footerNote: 'CUSTOM FITTINGS · STUDIO VIDEO VERIFIED',
  },
  {
    id: 'pillar-royal-empress',
    title: 'Royal Empress',
    subtitle: 'Raw Bundles, Knotless Braids, Styling',
    summary: 'Dimensional waves, sculptural braids, and bespoke salon artistry.',
    story:
      'From waist-length jet-black body waves to featherweight knotless braids adorned with brushed gold cuffs, Royal Empress celebrates crown craft rooted in modern African elegance.',
    mediaType: 'image',
    mediaSrc: '/src/assets/images/hair_empress_silk_waves_1797206801198.jpg',
    sectionHref: '#hair-beauty',
    themeBg: '#0E1412',
    accentColor: '#DFC384',
    specs: [
      { label: 'ORIGIN', value: 'Single-Donor Raw', note: 'double-drawn thickness' },
      { label: 'LENGTHS', value: '14 to 32 Inches', note: 'tailored custom density' },
      { label: 'ATELIER', value: 'Braids & Press', note: 'in-studio scalp care' },
    ],
    footerNote: 'RAW VIRGIN COLLECTION · MULTI-YEAR WEAR',
  },
  {
    id: 'pillar-royal-kitchen',
    title: 'Royal Kitchen',
    subtitle: 'Smoky Jollof, Suya, Event Banquets',
    summary: 'West African culinary warmth plated for tables big and small.',
    story:
      'Slow-simmered pepper reductions, charred yaji-crusted beef suya, rich melon-seed Egusi, and cold-steeped hibiscus Zobo brought together for weekend trays and full celebratory banquets.',
    mediaType: 'image',
    mediaSrc: '/src/assets/images/kitchen_royal_jollof_suya_1797206804852.jpg',
    sectionHref: '#royal-kitchen',
    themeBg: '#1A0F0E',
    accentColor: '#E4B169',
    specs: [
      { label: 'SIGNATURE', value: 'Smoky Jollof', note: 'fire-kissed pepper base' },
      { label: 'GRILL', value: 'Spiced Beef Suya', note: 'roasted yaji peanut crust' },
      { label: 'CATERING', value: '25 to 300 Guests', note: 'full banquet hospitality' },
    ],
    footerNote: 'PREPARED FRESH TO ORDER · PRIVATE DINING',
  },
];

