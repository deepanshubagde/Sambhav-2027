import { UrgentTopBanner } from './components/UrgentTopBanner';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { IntroducingSection } from './components/IntroducingSection';
import { FrameworkSection } from './components/FrameworkSection';
import { WhatYouGetSection } from './components/WhatYouGetSection';
import { SessionInclusionsSection } from './components/SessionInclusionsSection';
import { CoachesSection } from './components/CoachesSection';
import { TicketSection } from './components/TicketSection';
import { FaqSection } from './components/FaqSection';
import { SupportSection } from './components/SupportSection';
import { MobileStickyCta } from './components/MobileStickyCta';
import { ApplicationToastPopup } from './components/ApplicationToastPopup';
import { useApplicationCountdown } from './hooks/useApplicationCountdown';

export default function App() {
  const countdown = useApplicationCountdown();

  return (
    <div className="min-h-screen overflow-x-clip bg-[#14060A] text-[#FFF7F2]">
      <UrgentTopBanner countdown={countdown} />
      <main className="pb-20 md:pb-0">
        <HeroSection countdown={countdown} />
        <ProblemSection countdown={countdown} />
        <IntroducingSection />
        <FrameworkSection />
        <WhatYouGetSection countdown={countdown} />
        <SessionInclusionsSection />
        <CoachesSection />
        <TicketSection countdown={countdown} />
        <FaqSection />
        <SupportSection />
      </main>
      <ApplicationToastPopup />
      <MobileStickyCta countdown={countdown} />
    </div>
  );
}
