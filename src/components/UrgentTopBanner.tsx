import React from 'react';
import { ArrowRight, Flame } from 'lucide-react';
import { APPLICATION_FORM_LINK } from '../config/event';
import type { CountdownState } from '../hooks/useApplicationCountdown';

interface UrgentTopBannerProps {
  countdown: CountdownState;
}

export const UrgentTopBanner: React.FC<UrgentTopBannerProps> = ({ countdown }) => {
  return (
    <div
      role="region"
      aria-label="Application closing countdown"
      className="sticky top-0 z-40 border-b border-[#F59E0B]/45 bg-gradient-to-r from-[#7F1D1D] via-[#B91C1C] to-[#7F1D1D] text-[#FFF7F2] shadow-[0_8px_28px_-6px_rgba(0,0,0,0.65)] backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-3 py-2 text-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] font-bold tracking-[0.12em] uppercase sm:text-xs">
          <span className="inline-flex items-center gap-1.5 text-[#FDE68A]">
            <Flame className="h-3.5 w-3.5 shrink-0 animate-pulse text-[#FBBF24]" aria-hidden="true" />
            <span>{countdown.onlyLeftLabel}</span>
          </span>
          <span aria-hidden="true" className="text-white/45">
            ·
          </span>
          <span className="text-white">Applications Close Permanently on 5 Dec</span>
        </div>

        <div className="flex items-center gap-2.5">
          <div
            aria-label={`Time remaining: ${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes, ${countdown.seconds} seconds`}
            className="inline-flex items-center gap-1 rounded border border-[#FBBF24]/50 bg-[#18060A]/80 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#FDE68A] tabular-nums sm:text-xs"
          >
            <span>{countdown.days}d</span>
            <span className="text-[#EF4444]">:</span>
            <span>{countdown.hours}h</span>
            <span className="text-[#EF4444]">:</span>
            <span>{countdown.minutes}m</span>
            <span className="text-[#EF4444]">:</span>
            <span>{countdown.seconds}s</span>
          </div>

          <a
            href={APPLICATION_FORM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded bg-[#FDE68A] px-2.5 py-1 text-[10px] font-extrabold tracking-[0.12em] text-[#450A0A] uppercase touch-manipulation transition-colors hover:bg-white sm:px-3 sm:text-[11px]"
          >
            <span>Apply Fast</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
