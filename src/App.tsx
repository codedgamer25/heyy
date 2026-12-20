/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Toaster, toast } from 'sonner';
import {
  HOUSE_PILLARS,
  INITIAL_HAIR_LOOKS,
  INITIAL_SUB_BUSINESSES,
  PRIMARY_NAV_ITEMS,
  type HairLookItem,
  type HousePillar,
  type SubBusiness,
} from './data/brandData';
import {
  createSubBusinessRecord,
  type SubBusinessDraftInput,
} from './utils/catalogLogic';
import { watchReveals } from './utils/scrollEngine';
import { Navbar } from './components/Navbar';
import { HeroHub } from './components/HeroHub';
import { HairBeautySection } from './components/HairBeautySection';
import { RoyalKitchenSection } from './components/RoyalKitchenSection';
import { SubBusinessesSection } from './components/SubBusinessesSection';
import {
  AddVentureModal,
  InquiryModal,
  MediaLightboxModal,
} from './components/Modals';
import { PillarDetailOverlay } from './components/PillarDetailOverlay';
import { Footer } from './components/Footer';

const STORAGE_KEY_VENTURES = 'rap_custom_sub_businesses_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [isLightSurface, setIsLightSurface] = useState<boolean>(false);
  const [activePillarIndex, setActivePillarIndex] = useState<number | null>(
    null
  );
  const [hairLooks, setHairLooks] = useState<HairLookItem[]>(INITIAL_HAIR_LOOKS);
  const [subBusinesses, setSubBusinesses] = useState<SubBusiness[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_VENTURES);
      if (saved) {
        const parsed = JSON.parse(saved) as SubBusiness[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fall back cleanly to starter registry
    }
    return INITIAL_SUB_BUSINESSES;
  });

  const [selectedMedia, setSelectedMedia] = useState<HairLookItem | null>(null);
  const [inquiryState, setInquiryState] = useState<{
    open: boolean;
    business: string;
  }>({ open: false, business: 'Royal African Pride' });
  const [addVentureOpen, setAddVentureOpen] = useState(false);

  // Progressive reveals + event-driven rAF-throttled scroll-spy (zero idle CPU loop)
  useEffect(() => {
    const stopReveals = watchReveals(document);
    const sectionIds = PRIMARY_NAV_ITEMS.map((item) => item.id);

    let lastLight: boolean | null = null;
    let lastSection: string | null = null;
    let rafId = 0;

    const checkScrollState = () => {
      rafId = 0;
      const lightSections = document.querySelectorAll<HTMLElement>(
        '[data-surface="light"]'
      );
      let overlappingLight = false;
      lightSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 48 && rect.bottom > 48) {
          overlappingLight = true;
        }
      });

      if (overlappingLight !== lastLight) {
        lastLight = overlappingLight;
        setIsLightSurface(overlappingLight);
      }

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }

      if (current !== lastSection) {
        lastSection = current;
        setActiveSection(current);
      }
    };

    const scheduleCheck = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(checkScrollState);
      }
    };

    checkScrollState();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      stopReveals();
    };
  }, []);

  // Persist modular sub-business additions locally
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY_VENTURES,
        JSON.stringify(subBusinesses)
      );
    } catch {
      // Ignore quota issues in private browsing
    }
  }, [subBusinesses]);

  const featuredVideo = useMemo(
    () =>
      hairLooks.find((item) => item.mediaType === 'video') ||
      INITIAL_HAIR_LOOKS[0],
    [hairLooks]
  );

  const businessOptions = useMemo(
    () => ['Royal African Pride', ...subBusinesses.map((biz) => biz.name)],
    [subBusinesses]
  );

  const activePillar: HousePillar | null =
    activePillarIndex !== null ? HOUSE_PILLARS[activePillarIndex] : null;

  const hasCustomAdditions =
    subBusinesses.length > INITIAL_SUB_BUSINESSES.length;

  const handleOpenInquiry = (businessName = 'Royal African Pride') => {
    setInquiryState({ open: true, business: businessName });
  };

  const handleSelectPillar = (pillar: HousePillar) => {
    const idx = HOUSE_PILLARS.findIndex((item) => item.id === pillar.id);
    setActivePillarIndex(idx >= 0 ? idx : 0);
  };

  const handleNextPillar = () => {
    setActivePillarIndex((prev) =>
      prev === null ? 0 : (prev + 1) % HOUSE_PILLARS.length
    );
  };

  const handleAddLocalMedia = (newItem: HairLookItem) => {
    setHairLooks((prev) => [newItem, ...prev]);
    toast.success('Lookbook preview added', {
      description: `"${newItem.title}" is now live in your Royal Headmistress gallery.`,
    });
  };

  const handleAddVenture = (draft: SubBusinessDraftInput) => {
    const created = createSubBusinessRecord(subBusinesses, draft);
    setSubBusinesses((prev) => [...prev, created]);
    toast.success('Sub-business added', {
      description: `${created.name} is now listed under Royal African Pride.`,
    });
  };

  const handleResetVentures = () => {
    setSubBusinesses(INITIAL_SUB_BUSINESSES);
    try {
      window.localStorage.removeItem(STORAGE_KEY_VENTURES);
    } catch {
      // Ignore
    }
    toast('Directory restored', {
      description: 'House directory has been restored to default divisions.',
    });
  };

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F2ECE1]">
      <Navbar
        activeSection={activeSection}
        isLightSurface={isLightSurface}
        onOpenInquiry={handleOpenInquiry}
      />

      <main>
        <HeroHub
          featuredVideo={featuredVideo}
          onSelectPillar={handleSelectPillar}
          onWatchReel={setSelectedMedia}
          onOpenInquiry={handleOpenInquiry}
        />

        <HairBeautySection
          looks={hairLooks}
          onAddLocalMedia={handleAddLocalMedia}
          onSelectMedia={setSelectedMedia}
          onInquireHair={handleOpenInquiry}
        />

        <RoyalKitchenSection onInquireKitchen={handleOpenInquiry} />

        <SubBusinessesSection
          subBusinesses={subBusinesses}
          hasCustomAdditions={hasCustomAdditions}
          onOpenAddVenture={() => setAddVentureOpen(true)}
          onResetVentures={handleResetVentures}
          onInquireVenture={handleOpenInquiry}
        />
      </main>

      <Footer onOpenInquiry={handleOpenInquiry} />

      <PillarDetailOverlay
        pillar={activePillar}
        onClose={() => setActivePillarIndex(null)}
        onNext={handleNextPillar}
        onInquire={handleOpenInquiry}
      />

      <MediaLightboxModal
        item={selectedMedia}
        onClose={() => setSelectedMedia(null)}
        onInquireLook={handleOpenInquiry}
      />

      <InquiryModal
        isOpen={inquiryState.open}
        defaultBusiness={inquiryState.business}
        businessOptions={businessOptions}
        onClose={() => setInquiryState((prev) => ({ ...prev, open: false }))}
      />

      <AddVentureModal
        isOpen={addVentureOpen}
        onClose={() => setAddVentureOpen(false)}
        onAddVenture={handleAddVenture}
      />

      <Toaster
        position="bottom-right"
        theme="dark"
        toastOptions={{
          style: {
            background: '#171512',
            color: '#F2ECE1',
            border: '1px solid rgba(242, 236, 225, 0.14)',
            borderRadius: '10px',
            boxShadow: '0 24px 48px rgba(0, 0, 0, 0.58)',
            fontFamily: 'var(--font-sans)',
          },
        }}
      />
    </div>
  );
}
