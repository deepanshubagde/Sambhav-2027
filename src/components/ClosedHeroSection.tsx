import React from 'react';
import { Lock } from 'lucide-react';
import { CLOSED_NOTICE, EVENT_DETAILS } from '../config/event';
import { DhammachakraMotif } from './Motifs';

interface ClosedHeroSectionProps {
  onApplicationClick: (e?: React.MouseEvent) => void;
  hasAttemptedApply: boolean;
}

export const ClosedHeroSection: React.FC<ClosedHeroSectionProps> = ({
  onApplicationClick,
  hasAttemptedApply,
}) => {
  return (
    <section
      id="announcement"
      aria-label="SAMBHAV 2027 Application Closed Banner"
      className="relative overflow-hidden bg-gradient-to-b from-[#071426] via-[#091930] to-[#071426] pb-16 pt-8 sm:pb-24 sm:pt-12 lg:pt-16"
    >
      {/* Subtle temple-gold ambient illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(199,154,80,0.18),rgba(13,32,60,0.08)_58%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Big Pure-Typographic & Architectural "Application Closed" Banner (Zero Photos) */}
        <div className="relative overflow-hidden rounded-2xl border border-[#C79A50]/45 bg-gradient-to-b from-[#0F2749] via-[#0B1D38] to-[#081529] px-6 py-12 text-center shadow-[0_28px_80px_-24px_rgba(0,0,0,0.75)] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          {/* Architectural temple-arch & inner hairline framing */}
          <svg
            viewBox="0 0 1000 460"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M70 460V215C70 86 245 24 500 24C755 24 930 86 930 215V460"
              stroke="#C79A50"
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
            <path
              d="M110 460V222C110 108 272 52 500 52C728 52 890 108 890 222V460"
              stroke="#E8C7A5"
              strokeOpacity="0.1"
              strokeWidth="1"
            />
            <circle
              cx="500"
              cy="220"
              r="210"
              stroke="#C79A50"
              strokeOpacity="0.1"
              strokeDasharray="4 8"
            />
          </svg>

          {/* Subtle golden sunrise glow behind headline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_38%,rgba(230,184,106,0.14),transparent_72%)]"
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <DhammachakraMotif className="mx-auto h-10 w-10 text-[#E6B86A] sm:h-12 sm:w-12" />

            {/* Clean unboxed brand & event metadata */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-semibold tracking-[0.16em] text-[#E8C7A5] sm:text-sm">
              <span>{EVENT_DETAILS.brand} Presents</span>
              <span aria-hidden="true" className="text-[#E8C7A5]/40">
                ·
              </span>
              <span className="text-[#E6B86A]">{EVENT_DETAILS.eventName}</span>
            </div>

            {/* Big Dominant "Application Closed" Display Headline */}
            <h1 className="mt-5 font-serif text-[clamp(3rem,8vw,5.75rem)] font-bold leading-[1.02] tracking-tight text-[#FEF5EB]">
              Application Closed
            </h1>

            {/* Ceremonial Gold Divider */}
            <div
              aria-hidden="true"
              className="mx-auto mt-6 h-px w-28 bg-gradient-to-r from-transparent via-[#E6B86A] to-transparent"
            />

            {/* Unmistakable Houseful Subtitle */}
            <p className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm font-semibold tracking-[0.14em] text-[#E6B86A] sm:text-base">
              <span>Officially Houseful</span>
              <span aria-hidden="true" className="text-[#E8C7A5]/45">
                ·
              </span>
              <span>Completely Booked</span>
              <span aria-hidden="true" className="text-[#E8C7A5]/45">
                ·
              </span>
              <span className="tabular-nums">0 Seats Remaining</span>
            </p>

            {/* Sincere Gratitude Lead Message */}
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#E8C7A5]/92 sm:text-lg">
              Thank you for giving us such a beautiful response. Applications for{' '}
              <span className="font-semibold text-[#FEF5EB]">
                {EVENT_DETAILS.shortTitle}
              </span>{' '}
              have been paused and officially closed — the show is completely booked, and
              we are not remaining with any seats.
            </p>

            {/* Non-Navigating Application Link Controls */}
            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-5">
              <button
                type="button"
                onClick={onApplicationClick}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-lg border border-[#E6B86A]/75 bg-[#C79A50] px-7 py-3 text-sm font-semibold text-[#071426] transition-colors duration-150 hover:bg-[#E6B86A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B86A] sm:w-auto"
              >
                <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Application Form — Closed</span>
              </button>

              <a
                href="#applications-closed"
                onClick={onApplicationClick}
                className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap px-3 py-2 text-sm font-medium text-[#E8C7A5] underline decoration-[#C79A50]/70 underline-offset-4 transition-colors duration-150 hover:text-[#FEF5EB] hover:decoration-[#E6B86A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B86A]"
              >
                Open Application Link
              </a>
            </div>

            {/* Official Closed Confirmation Line */}
            <div
              role="status"
              aria-live="polite"
              className={`mx-auto mt-7 max-w-xl rounded-xl border px-5 py-3.5 transition-colors duration-200 ${
                hasAttemptedApply
                  ? 'border-[#E6B86A]/75 bg-[#132C50] text-[#FEF5EB]'
                  : 'border-[#E8C7A5]/18 bg-[#071426]/65 text-[#E8C7A5]/88'
              }`}
            >
              <p className="text-sm font-medium leading-relaxed">
                {CLOSED_NOTICE.inlineConfirmation}
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Event Status Strip Below Banner */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-[#E8C7A5]/15 rounded-2xl border border-[#E8C7A5]/18 bg-[#0D203C]/85 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          <div className="p-5 sm:p-6">
            <p className="text-xs font-medium text-[#E8C7A5]/70">Application Status</p>
            <p className="mt-1.5 font-serif text-xl font-semibold text-[#E6B86A] sm:text-2xl">
              {EVENT_DETAILS.statusLabel}
            </p>
          </div>

          <div className="border-[#E8C7A5]/15 p-5 sm:border-l sm:p-6 lg:border-l-0">
            <p className="text-xs font-medium text-[#E8C7A5]/70">Seat Availability</p>
            <p className="mt-1.5 font-serif text-xl font-semibold tabular-nums text-[#FEF5EB] sm:text-2xl">
              0 Seats Remaining
            </p>
          </div>

          <div className="border-[#E8C7A5]/15 p-5 sm:border-t sm:p-6 lg:border-t-0">
            <p className="text-xs font-medium text-[#E8C7A5]/70">Event Date</p>
            <p className="mt-1.5 font-serif text-xl font-semibold tabular-nums text-[#FEF5EB] sm:text-2xl">
              {EVENT_DETAILS.date}
            </p>
          </div>

          <div className="border-[#E8C7A5]/15 p-5 sm:border-l sm:border-t sm:p-6 lg:border-l-0 lg:border-t-0">
            <p className="text-xs font-medium text-[#E8C7A5]/70">Location &amp; Timings</p>
            <p className="mt-1.5 font-serif text-xl font-semibold tabular-nums text-[#FEF5EB] sm:text-2xl">
              {EVENT_DETAILS.locationShort} · 10 AM – 5 PM
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
