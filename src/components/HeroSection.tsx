import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  ClipboardCheck,
  Clock,
  Flame,
  MapPin,
} from 'lucide-react';
import {
  APPLICATION_FORM_LINK,
  EVENT_BANNER_SRC,
  EVENT_DETAILS,
} from '../config/event';
import type { CountdownState } from '../hooks/useApplicationCountdown';
import { CountdownClock } from './CountdownClock';
import { DhammachakraMotif } from './Motifs';

const PILLARS = [
  { number: '01', label: 'HEALING', note: 'Mindfulness & inner clarity' },
  { number: '02', label: 'BELIEVING', note: 'Mindset & self-belief' },
  { number: '03', label: 'RISING', note: '2027 vision & aligned action' },
];

interface HeroSectionProps {
  countdown: CountdownState;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ countdown }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      aria-label="SAMBHAV 2027 Hero — Final 3 Days to Apply"
      className="relative overflow-hidden bg-gradient-to-b from-[#1D070D] via-[#15060B] to-[#0D050A] pt-8 pb-16 text-[#FFF7F2] sm:pt-12 sm:pb-24"
    >
      {/* Dramatic crimson-ember & molten-gold urgency atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[680px] bg-[radial-gradient(ellipse_85%_58%_at_50%_0%,rgba(220,38,38,0.32),rgba(180,83,9,0.16)_48%,transparent_82%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-[radial-gradient(ellipse_70%_55%_at_50%_100%,rgba(220,38,38,0.18),transparent_78%)]"
      />

      {/* Subtle architectural Dhammachakra accent in warm antique gold */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-12 -translate-x-1/2 text-[#F59E0B]/15"
      >
        <DhammachakraMotif className="h-36 w-36 sm:h-44 sm:w-44" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top Brand & Event Lockup */}
        <div className="mx-auto max-w-3xl text-center">
          {/* High-Impact Urgency Flag */}
          <div className="mb-4">
            <a
              href={APPLICATION_FORM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-md border border-[#F59E0B]/70 bg-gradient-to-r from-[#991B1B] via-[#DC2626] to-[#991B1B] px-4 py-2 text-[11px] font-extrabold tracking-[0.16em] text-white uppercase shadow-[0_12px_28px_-6px_rgba(220,38,38,0.65)] touch-manipulation transition-transform hover:scale-[1.01] sm:px-5 sm:text-xs"
            >
              <span className="inline-flex items-center gap-2">
                <Flame
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 animate-pulse text-[#FDE68A]"
                />
                <span>Final Call · Only 3 Days Remaining to Apply</span>
              </span>
            </a>
          </div>

          <p className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-[#FDE68A] uppercase">
            <span className="h-px w-6 bg-[#DC2626]" aria-hidden="true" />
            Monkhood Club Presents
            <span className="h-px w-6 bg-[#DC2626]" aria-hidden="true" />
          </p>

          <div className="mt-3.5">
            <span className="inline-block rounded-sm border border-[#F59E0B]/70 bg-[#2C0B13] px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#FDE68A] uppercase shadow-[0_8px_20px_-8px_rgba(0,0,0,0.6)] sm:text-[13px]">
              Offline 1 Day Retreat
            </span>
          </div>

          <div className="mt-4">
            <p className="font-serif text-3xl font-semibold tracking-tight text-[#FFF7F2] sm:text-4xl">
              {EVENT_DETAILS.shortTitle}
            </p>
            <p className="mt-1 text-xs font-semibold tracking-[0.28em] text-[#F97316] uppercase sm:text-sm">
              {EVENT_DETAILS.subtitle}
            </p>
          </div>

          <p className="mt-3 font-serif text-lg italic text-[#FDE6D8]/90 sm:text-xl">
            {EVENT_DETAILS.journeyTagline}
          </p>

          {/* Main Conversion Headline & Subheading */}
          <h1 className="mt-6 font-serif text-[clamp(2.15rem,4.5vw,3.65rem)] font-semibold leading-[1.12] tracking-tight text-[#FFF7F2]">
            Don&apos;t Enter 2027 With the Same Mindset That&apos;s Been Holding You Back.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-relaxed text-[#FDE6D8]/90 sm:text-lg">
            Release Your Inner Blockers. Manifest the Life You Desire Through the Timeless Wisdom of Buddha.
          </p>

          {/* Dedicated Final 3-Day Application Countdown Command Box */}
          <div className="mx-auto mt-7 max-w-xl rounded-2xl border border-[#EF4444]/60 bg-gradient-to-b from-[#2A0A12]/95 via-[#1C070D]/95 to-[#130509]/95 p-5 shadow-[0_24px_60px_-18px_rgba(220,38,38,0.45),inset_0_1px_0_rgba(253,230,138,0.16)] sm:p-6">
            <p className="inline-flex items-center justify-center gap-2 text-xs font-extrabold tracking-[0.18em] text-[#FCA5A5] uppercase">
              <AlertTriangle className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
              <span>Only 3 Days Remaining — Closing Permanently on 5 Dec</span>
            </p>

            <p className="mt-2 text-xs leading-relaxed text-[#FDE6D8]/85 sm:text-sm">
              Applications are reviewed in order of submission. Once the window closes on the{' '}
              <span className="font-bold text-[#FDE68A]">5th at 11:59 PM</span>, no new
              applications will be accepted.
            </p>

            <div className="mt-4">
              <CountdownClock countdown={countdown} />
            </div>
          </div>

          {/* Above-the-fold Event Info Strip */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-y border-[#EF4444]/35 py-3 text-sm text-[#FFF7F2]">
            <span className="inline-flex items-center gap-2 font-medium whitespace-nowrap">
              <Calendar className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
              <span className="tabular-nums">{EVENT_DETAILS.date}</span>
            </span>
            <span className="hidden text-[#F59E0B]/60 sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-2 font-medium whitespace-nowrap">
              <MapPin className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
              <span>{EVENT_DETAILS.locationShort}</span>
            </span>
            <span className="hidden text-[#F59E0B]/60 sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-2 font-medium whitespace-nowrap">
              <Clock className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
              <span className="tabular-nums">{EVENT_DETAILS.timings} (One Day Event)</span>
            </span>
            <span className="hidden text-[#F59E0B]/60 sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#FDE68A] whitespace-nowrap">
              <ClipboardCheck className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
              <span>Entry: {EVENT_DETAILS.entryMode}</span>
            </span>
          </div>
        </div>

        {/* Prominent 16:9 Approved SAMBHAV 2027 Banner (Clickable to Application Form) */}
        <div className="mt-7 sm:mt-9">
          <a
            href={APPLICATION_FORM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Apply for SAMBHAV 2027 — Only 3 days remaining before applications close on 5 Dec"
            className="group relative mx-auto block aspect-video w-full cursor-pointer overflow-hidden rounded-xl border-2 border-[#EF4444]/65 bg-[#1B080D] shadow-[0_28px_70px_-18px_rgba(220,38,38,0.42)] touch-manipulation transition-all duration-300 hover:border-[#FBBF24] hover:shadow-[0_32px_80px_-16px_rgba(220,38,38,0.58)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FBBF24]"
          >
            <span className="pointer-events-none absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1.5 rounded bg-[#DC2626]/95 px-2.5 py-1 text-[10px] font-extrabold tracking-[0.14em] text-white uppercase shadow-md backdrop-blur-sm sm:top-3.5 sm:right-3.5 sm:px-3 sm:text-[11px]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
              Closes 5 Dec · 3 Days Left
            </span>

            {!imageError ? (
              <img
                src={EVENT_BANNER_SRC}
                alt="SAMBHAV 2027 — A Guided Journey to Design, Manifest and Achieve Your Dream Life in 2027 featuring Manifestation Coach Rahul Dongre and Mental Wellness Coach Deepanshu Bagde"
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2B0A12] via-[#1B070C] to-[#08142B] p-6 text-center">
                <DhammachakraMotif className="h-12 w-12 text-[#F59E0B]" />
                <p className="mt-4 font-serif text-3xl font-semibold text-[#FFF7F2]">
                  {EVENT_DETAILS.eventName}
                </p>
                <p className="mt-2 text-sm text-[#FDE6D8]/80">
                  {EVENT_DETAILS.brand} — {EVENT_DETAILS.brandTagline}
                </p>
              </div>
            )}
          </a>
        </div>

        {/* Supporting Narrative, 3 Pillars & Primary High-Urgency Application CTA */}
        <div className="mx-auto mt-10 max-w-3xl text-center">
          <div className="space-y-4 text-base leading-relaxed text-[#FDE6D8]/90 sm:text-lg">
            <p>
              What if 2027 became the year you broke your limitations, discovered your true
              potential and started creating the life you desire?
            </p>
            <p>
              SAMBHAV is an immersive offline experience to transform your mindset, strengthen
              self-belief and create your vision for 2027.
            </p>
          </div>

          {/* Three Visual Highlights: HEALING · BELIEVING · RISING */}
          <div className="mt-10 grid grid-cols-1 divide-y divide-[#EF4444]/30 border-y border-[#EF4444]/35 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {PILLARS.map((pillar) => (
              <div key={pillar.label} className="px-4 py-5">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#F97316] tabular-nums">
                  {pillar.number}
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold tracking-wide text-[#FFF7F2]">
                  {pillar.label}
                </p>
                <p className="mt-1 text-xs text-[#FDE6D8]/75">{pillar.note}</p>
              </div>
            ))}
          </div>

          {/* Primary Molten-Crimson Urgent CTA */}
          <div className="mt-10 flex flex-col items-center">
            <a
              href={APPLICATION_FORM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-urgent-glow cta-shiny inline-flex min-h-[58px] items-center justify-center gap-3 rounded-lg border border-[#FBBF24]/75 bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#C2410C] px-7 py-4 text-center text-sm font-extrabold tracking-[0.08em] text-[#FFF7F2] uppercase transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FBBF24] sm:px-10 sm:text-base"
            >
              <span>APPLY NOW — ONLY 3 DAYS LEFT</span>
              <ArrowRight className="cta-arrow-glide h-4 w-4 shrink-0 text-[#FDE68A]" aria-hidden="true" />
            </a>

            <p className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-[#FDE6D8]/85">
              <span className="font-bold text-[#FCA5A5]">
                Don&apos;t miss the 5 December deadline.
              </span>{' '}
              Seats are curated and selection-based — submit your application now before the
              form closes permanently.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
