import React from 'react';
import { ArrowRight, Flame } from 'lucide-react';
import { APPLICATION_FORM_LINK } from '../config/event';
import type { CountdownState } from '../hooks/useApplicationCountdown';

interface MobileStickyCtaProps {
  countdown: CountdownState;
}

export const MobileStickyCta: React.FC<MobileStickyCtaProps> = ({ countdown }) => {
  return (
    <div
      aria-label={`Quick application — ${countdown.onlyLeftLabel}`}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#EF4444]/65 bg-[#1B060C]/95 px-3.5 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-8px_rgba(0,0,0,0.7)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-2.5">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 truncate text-xs font-extrabold tracking-wide text-[#FDE68A] uppercase">
            <Flame className="h-3.5 w-3.5 shrink-0 animate-pulse text-[#F97316]" aria-hidden="true" />
            <span className="truncate">{countdown.onlyLeftLabel}</span>
          </p>
          <p className="mt-0.5 truncate font-mono text-[11px] font-bold text-[#FCA5A5] tabular-nums">
            Closes 5 Dec · {countdown.days}d:{countdown.hours}h:{countdown.minutes}m:{countdown.seconds}s
          </p>
        </div>

        <a
          href={APPLICATION_FORM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-sticky-btn cta-shiny inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#FBBF24]/70 bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#C2410C] px-4 py-2.5 text-xs font-extrabold tracking-wide text-[#FFF7F2] uppercase shadow-[0_8px_22px_-4px_rgba(220,38,38,0.65)] transition-all duration-200 hover:brightness-110 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A] whitespace-nowrap"
        >
          <span>Apply Now</span>
          <ArrowRight className="cta-arrow-glide h-3.5 w-3.5 text-[#FDE68A]" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
