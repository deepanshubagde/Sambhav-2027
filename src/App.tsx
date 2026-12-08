import React, { useCallback, useState } from 'react';
import { ClosedHeroSection } from './components/ClosedHeroSection';
import { GratitudeSection } from './components/GratitudeSection';
import { StatusGuidanceSection } from './components/StatusGuidanceSection';
import { ClosedFaqSection } from './components/ClosedFaqSection';
import { SupportSection } from './components/SupportSection';
import { ClosedNoticeModal } from './components/ClosedNoticeModal';

export default function App() {
  const [isClosedModalOpen, setIsClosedModalOpen] = useState(false);
  const [hasAttemptedApply, setHasAttemptedApply] = useState(false);

  const handleApplicationLinkClick = useCallback((event?: React.MouseEvent) => {
    event?.preventDefault();
    setHasAttemptedApply(true);
    setIsClosedModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsClosedModalOpen(false);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#071426] text-[#FEF5EB]">
      <main>
        <ClosedHeroSection
          onApplicationClick={handleApplicationLinkClick}
          hasAttemptedApply={hasAttemptedApply}
        />
        <GratitudeSection onApplicationClick={handleApplicationLinkClick} />
        <StatusGuidanceSection onApplicationClick={handleApplicationLinkClick} />
        <ClosedFaqSection />
        <SupportSection />
      </main>
      <ClosedNoticeModal isOpen={isClosedModalOpen} onClose={handleCloseModal} />
    </div>
  );
}
