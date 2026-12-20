import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { CheckCircle2, X } from 'lucide-react';
import type { HairLookItem, SubBusiness } from '../data/brandData';
import {
  validateInquiryInput,
  validateSubBusinessInput,
  type SubBusinessDraftInput,
} from '../utils/catalogLogic';
import { SafeMediaImage } from './Parallax3D';

function useModalEffects(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);
}

/* ============================================================================
 * 1. MEDIA LIGHTBOX MODAL (VIDEO REELS & HAIRSTYLE PHOTOS)
 * ============================================================================ */
interface MediaLightboxModalProps {
  item: HairLookItem | null;
  onClose: () => void;
  onInquireLook: (lookTitle: string) => void;
}

export function MediaLightboxModal({
  item,
  onClose,
  onInquireLook,
}: MediaLightboxModalProps) {
  useModalEffects(Boolean(item), onClose);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0B0A09]/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="modal-panel relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl border border-[#F2ECE1]/12 bg-[#11100E] shadow-[0_32px_80px_rgba(0,0,0,0.75)] md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close media viewer"
          className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#F2ECE1]/14 bg-[#171512]/90 text-[#F2ECE1] transition-[border-color,color] duration-150 hover:border-[#CFA34B] hover:text-[#E2BE72] cursor-pointer"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>

        <div className="flex items-center justify-center bg-[#0B0A09] md:col-span-7">
          {item.mediaType === 'video' ? (
            <video
              src={item.src}
              poster={item.poster}
              controls
              autoPlay
              playsInline
              className="max-h-[75vh] w-full object-contain"
            />
          ) : (
            <SafeMediaImage
              src={item.src}
              alt={item.title}
              fallbackTitle={item.title}
              className="max-h-[75vh] w-full object-contain"
            />
          )}
        </div>

        <div className="flex flex-col justify-between border-t border-[#F2ECE1]/10 p-6 md:col-span-5 md:border-l md:border-t-0 md:p-7">
          <div>
            <p className="text-xs font-medium text-[#E2BE72]">
              {item.brandLine} ·{' '}
              {item.mediaType === 'video' ? 'Studio video reel' : 'Lookbook portrait'}
            </p>
            <h3
              id="lightbox-title"
              className="mt-2 font-display text-3xl font-medium leading-tight text-[#F2ECE1]"
            >
              {item.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#B5ACA0]">
              {item.description}
            </p>
            <div className="mt-6 border-t border-[#F2ECE1]/10 pt-4 text-sm text-[#B5ACA0]">
              {item.specs}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquireLook(`${item.brandLine}: ${item.title}`);
              }}
              className="h-11 w-full rounded-md bg-[#CFA34B] px-5 text-sm font-medium text-[#0B0A09] transition-[background-color,transform] duration-150 hover:bg-[#DFB763] active:scale-[0.97] cursor-pointer"
            >
              Request this look
            </button>
            <button
              type="button"
              onClick={onClose}
              className="h-10 w-full rounded-md border border-[#F2ECE1]/18 px-4 text-sm font-medium text-[#B5ACA0] transition-[border-color,color] duration-150 hover:border-[#F2ECE1]/36 hover:text-[#F2ECE1] cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. INQUIRY & BOOKING MODAL
 * ============================================================================ */
interface InquiryModalProps {
  isOpen: boolean;
  defaultBusiness: string;
  businessOptions: string[];
  onClose: () => void;
}

export function InquiryModal({
  isOpen,
  defaultBusiness,
  businessOptions,
  onClose,
}: InquiryModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [businessInterest, setBusinessInterest] = useState(defaultBusiness);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const resetAndClose = () => {
    setFullName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  useModalEffects(isOpen, resetAndClose);

  useEffect(() => {
    setBusinessInterest(defaultBusiness || 'Royal African Pride');
    setSubmitted(false);
    setErrors({});
  }, [defaultBusiness, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryInput({
      fullName,
      email,
      businessInterest,
      message,
    });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    toast.success(`Inquiry received for ${businessInterest}`, {
      description: `Thank you, ${fullName.trim()}. Our house concierge will follow up shortly.`,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0B0A09]/85 p-4 backdrop-blur-md"
      onClick={resetAndClose}
    >
      <div
        className="modal-panel relative w-full max-w-lg rounded-2xl border border-[#F2ECE1]/12 bg-[#11100E] p-6 shadow-[0_32px_80px_rgba(0,0,0,0.75)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#F2ECE1]/10 pb-5">
          <div>
            <p className="text-xs font-medium text-[#E2BE72]">
              House concierge
            </p>
            <h3
              id="inquiry-modal-title"
              className="mt-1 font-display text-3xl font-medium text-[#F2ECE1]"
            >
              Send an inquiry
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close inquiry modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#F2ECE1]/14 bg-[#171512] text-[#B5ACA0] transition-[border-color,color] duration-150 hover:border-[#CFA34B] hover:text-[#F2ECE1] cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-xl border border-[#F2ECE1]/10 bg-[#171512] p-7 text-center">
            <CheckCircle2
              className="mx-auto h-9 w-9 text-[#CFA34B]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <h4 className="mt-4 font-display text-2xl font-medium text-[#F2ECE1]">
              Inquiry received
            </h4>
            <p className="mt-2 text-sm text-[#B5ACA0]">
              Thank you, {fullName}. Your note regarding{' '}
              <span className="text-[#F2ECE1]">{businessInterest}</span> has
              been recorded.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 h-11 rounded-md bg-[#CFA34B] px-7 text-sm font-medium text-[#0B0A09] transition-[background-color,transform] duration-150 hover:bg-[#DFB763] active:scale-[0.97] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="inquiry-name"
                className="block text-sm font-medium text-[#F2ECE1]"
              >
                Full name
              </label>
              <input
                id="inquiry-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 h-11 w-full rounded-md border border-[#F2ECE1]/14 bg-[#0B0A09] px-3.5 text-sm text-[#F2ECE1] placeholder:text-[#847C70] focus:border-[#CFA34B]"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-[#E56B6F]">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="inquiry-email"
                className="block text-sm font-medium text-[#F2ECE1]"
              >
                Email address
              </label>
              <input
                id="inquiry-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 h-11 w-full rounded-md border border-[#F2ECE1]/14 bg-[#0B0A09] px-3.5 text-sm text-[#F2ECE1] placeholder:text-[#847C70] focus:border-[#CFA34B]"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-[#E56B6F]">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="inquiry-business"
                className="block text-sm font-medium text-[#F2ECE1]"
              >
                Business division
              </label>
              <select
                id="inquiry-business"
                value={businessInterest}
                onChange={(e) => setBusinessInterest(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-md border border-[#F2ECE1]/14 bg-[#0B0A09] px-3.5 text-sm text-[#F2ECE1] focus:border-[#CFA34B]"
              >
                <option value={defaultBusiness}>{defaultBusiness}</option>
                {businessOptions
                  .filter((opt) => opt !== defaultBusiness)
                  .map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
              </select>
              {errors.businessInterest && (
                <p className="mt-1 text-xs text-[#E56B6F]">
                  {errors.businessInterest}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="inquiry-message"
                className="block text-sm font-medium text-[#F2ECE1]"
              >
                How can we help
              </label>
              <textarea
                id="inquiry-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your wig order details, catering date, or partnership idea"
                className="mt-1.5 w-full rounded-md border border-[#F2ECE1]/14 bg-[#0B0A09] px-3.5 py-2.5 text-sm text-[#F2ECE1] placeholder:text-[#847C70] focus:border-[#CFA34B]"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-[#E56B6F]">{errors.message}</p>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={resetAndClose}
                className="h-11 rounded-md border border-[#F2ECE1]/18 px-5 text-sm font-medium text-[#B5ACA0] transition-[border-color,color] duration-150 hover:border-[#F2ECE1]/36 hover:text-[#F2ECE1] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-11 rounded-md bg-[#CFA34B] px-6 text-sm font-medium text-[#0B0A09] transition-[background-color,transform] duration-150 hover:bg-[#DFB763] active:scale-[0.97] cursor-pointer"
              >
                Send inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. ADD MODULAR SUB-BUSINESS MODAL
 * ============================================================================ */
interface AddVentureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddVenture: (input: SubBusinessDraftInput) => void;
}

export function AddVentureModal({
  isOpen,
  onClose,
  onAddVenture,
}: AddVentureModalProps) {
  const [name, setName] = useState('');
  const [division, setDivision] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<SubBusiness['status']>('Launching Soon');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useModalEffects(isOpen, onClose);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateSubBusinessInput({
      name,
      division,
      tagline,
      description,
      status,
    });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    onAddVenture({ name, division, tagline, description, status });
    setName('');
    setDivision('');
    setTagline('');
    setDescription('');
    setStatus('Launching Soon');
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-venture-title"
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0B0A09]/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="modal-panel relative w-full max-w-lg rounded-2xl border border-[#F2ECE1]/12 bg-[#11100E] p-6 shadow-[0_32px_80px_rgba(0,0,0,0.75)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#F2ECE1]/10 pb-5">
          <div>
            <p className="text-xs font-medium text-[#E2BE72]">
              House directory
            </p>
            <h3
              id="add-venture-title"
              className="mt-1 font-display text-3xl font-medium text-[#F2ECE1]"
            >
              Add a new sub-business
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close add sub-business modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#F2ECE1]/14 bg-[#171512] text-[#B5ACA0] transition-[border-color,color] duration-150 hover:border-[#CFA34B] hover:text-[#F2ECE1] cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="venture-name"
                className="block text-sm font-medium text-[#F2ECE1]"
              >
                Business name
              </label>
              <input
                id="venture-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Royal Shea Apothecary"
                className="mt-1.5 h-11 w-full rounded-md border border-[#F2ECE1]/14 bg-[#0B0A09] px-3.5 text-sm text-[#F2ECE1] placeholder:text-[#847C70] focus:border-[#CFA34B]"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-[#E56B6F]">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="venture-division"
                className="block text-sm font-medium text-[#F2ECE1]"
              >
                Division or category
              </label>
              <input
                id="venture-division"
                type="text"
                value={division}
                onChange={(e) => setDivision(e.target.value)}
                placeholder="Skincare & Body"
                className="mt-1.5 h-11 w-full rounded-md border border-[#F2ECE1]/14 bg-[#0B0A09] px-3.5 text-sm text-[#F2ECE1] placeholder:text-[#847C70] focus:border-[#CFA34B]"
              />
              {errors.division && (
                <p className="mt-1 text-xs text-[#E56B6F]">{errors.division}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="venture-tagline"
                className="block text-sm font-medium text-[#F2ECE1]"
              >
                Short tagline
              </label>
              <input
                id="venture-tagline"
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="Raw Botanical Glow"
                className="mt-1.5 h-11 w-full rounded-md border border-[#F2ECE1]/14 bg-[#0B0A09] px-3.5 text-sm text-[#F2ECE1] placeholder:text-[#847C70] focus:border-[#CFA34B]"
              />
              {errors.tagline && (
                <p className="mt-1 text-xs text-[#E56B6F]">{errors.tagline}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="venture-status"
                className="block text-sm font-medium text-[#F2ECE1]"
              >
                Launch stage
              </label>
              <select
                id="venture-status"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as SubBusiness['status'])
                }
                className="mt-1.5 h-11 w-full rounded-md border border-[#F2ECE1]/14 bg-[#0B0A09] px-3.5 text-sm text-[#F2ECE1] focus:border-[#CFA34B]"
              >
                <option value="Active">Active</option>
                <option value="Launching Soon">Launching Soon</option>
                <option value="Concept">Concept</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="venture-description"
              className="block text-sm font-medium text-[#F2ECE1]"
            >
              Description
            </label>
            <textarea
              id="venture-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Briefly describe what this Royal African Pride business offers"
              className="mt-1.5 w-full rounded-md border border-[#F2ECE1]/14 bg-[#0B0A09] px-3.5 py-2.5 text-sm text-[#F2ECE1] placeholder:text-[#847C70] focus:border-[#CFA34B]"
            />
            {errors.description && (
              <p className="mt-1 text-xs text-[#E56B6F]">
                {errors.description}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-11 rounded-md border border-[#F2ECE1]/18 px-5 text-sm font-medium text-[#B5ACA0] transition-[border-color,color] duration-150 hover:border-[#F2ECE1]/36 hover:text-[#F2ECE1] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-11 rounded-md bg-[#CFA34B] px-6 text-sm font-medium text-[#0B0A09] transition-[background-color,transform] duration-150 hover:bg-[#DFB763] active:scale-[0.97] cursor-pointer"
            >
              Add venture
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
