import type {
  HairCategory,
  HairLookItem,
  KitchenCategory,
  KitchenOffering,
  SubBusiness,
} from '../data/brandData';

export interface SubBusinessDraftInput {
  name: string;
  division: string;
  tagline: string;
  description: string;
  status: SubBusiness['status'];
}

export interface InquiryInput {
  fullName: string;
  email: string;
  businessInterest: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

/**
 * Filters hair lookbook items by media type ("video") or hair category.
 */
export function filterHairLooks(
  looks: HairLookItem[],
  category: HairCategory
): HairLookItem[] {
  if (category === 'all') return looks;
  if (category === 'video') {
    return looks.filter((item) => item.mediaType === 'video');
  }
  return looks.filter((item) => item.category === category);
}

/**
 * Filters Royal Kitchen offerings by menu category.
 */
export function filterKitchenOfferings(
  offerings: KitchenOffering[],
  category: KitchenCategory
): KitchenOffering[] {
  if (category === 'all') return offerings;
  return offerings.filter((item) => item.category === category);
}

/**
 * Creates a clean URL-safe slug from a business name.
 */
export function createSlug(name: string): string {
  const normalized = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return normalized || 'venture';
}

/**
 * Validates input when adding a new modular sub-business card.
 */
export function validateSubBusinessInput(
  input: SubBusinessDraftInput
): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Enter a business name (at least 2 characters).';
  }
  if (!input.division.trim()) {
    errors.division = 'Specify a division or category (e.g., Skincare, Fashion).';
  }
  if (!input.tagline.trim()) {
    errors.tagline = 'Add a short tagline describing the focus.';
  }
  if (!input.description.trim() || input.description.trim().length < 12) {
    errors.description = 'Add a brief description (at least 12 characters).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Appends a newly created sub-business with automatic sequential editorial numeral.
 */
export function createSubBusinessRecord(
  existing: SubBusiness[],
  input: SubBusinessDraftInput
): SubBusiness {
  const nextIndex = existing.length + 1;
  const accentNumeral = String(nextIndex).padStart(2, '0');
  const slug = createSlug(input.name);
  return {
    id: `biz-${slug}-${nextIndex}`,
    slug,
    name: input.name.trim(),
    division: input.division.trim(),
    tagline: input.tagline.trim(),
    description: input.description.trim(),
    status: input.status,
    ctaLabel: input.status === 'Active' ? 'Inquire Now' : 'Join Waitlist',
    accentNumeral,
  };
}

/**
 * Validates booking/partnership inquiry form fields.
 */
export function validateInquiryInput(input: InquiryInput): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your name.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.businessInterest.trim()) {
    errors.businessInterest = 'Select a Royal African Pride business.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Tell us a bit about your request (at least 10 characters).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Computes bounded 3D tilt rotations (in degrees) from normalized pointer coordinates (-0.5..0.5).
 */
export function computeTiltAngles(
  normX: number,
  normY: number,
  maxDeg = 7
): { rotateX: number; rotateY: number } {
  const clampedX = Math.max(-0.5, Math.min(0.5, normX));
  const clampedY = Math.max(-0.5, Math.min(0.5, normY));
  return {
    rotateX: Number((-clampedY * 2 * maxDeg).toFixed(2)) || 0,
    rotateY: Number((clampedX * 2 * maxDeg).toFixed(2)) || 0,
  };
}
