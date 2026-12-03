import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Clock,
  Flame,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { APPLICATION_FORM_LINK, EVENT_DETAILS } from '../config/event';
import type { CountdownState } from '../hooks/useApplicationCountdown';
import { CountdownClock } from './CountdownClock';
import { DhammachakraMotif } from './Motifs';

interface TicketSectionProps {
  countdown: CountdownState;
}

export const TicketSection: React.FC<TicketSectionProps> = ({ countdown }) => {
  return (
    <section
      id="apply"
      aria-label={`Apply for SAMBHAV 2027 — ${countdown.onlyLeftLabel}`}
      className="relative overflow-hidden border-t border-[#EF4444]/35 bg-gradient-to-b from-[#1E070E] via-[#2A0912] to-[#120509] py-20 text-[#FFF7F2] sm:py-28"
    >
      {/* Dramatic crimson spotlight behind final application vault card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_80%_65%_at_50%_0%,rgba(220,38,38,0.34),rgba(245,158,11,0.14)_55%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        <div className="rounded-2xl border-2 border-[#EF4444]/65 bg-gradient-to-b from-[#230911] via-[#19060C] to-[#120408] p-7 text-[#FFF7F2] shadow-[0_32px_80px_-20px_rgba(220,38,38,0.48),inset_0_1px_0_rgba(253,230,138,0.16)] sm:p-12">
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-md border border-[#FBBF24]/60 bg-[#DC2626] px-4 py-1.5 text-[11px] font-extrabold tracking-[0.18em] text-white uppercase shadow-md">
              <Flame className="h-3.5 w-3.5 animate-pulse text-[#FDE68A]" aria-hidden="true" />
              <span>Final Call · {countdown.onlyLeftLabel}</span>
            </span>

            <DhammachakraMotif className="mt-5 h-10 w-10 text-[#F59E0B]" />

            <p className="mt-3 text-xs font-bold tracking-[0.22em] text-[#FCA5A5] uppercase">
              {EVENT_DETAILS.brand} · {EVENT_DETAILS.brandTagline}
            </p>

            <h2 className="mt-3 font-serif text-[clamp(1.9rem,3.8vw,2.9rem)] font-semibold leading-[1.14] text-[#FFF7F2]">
              Don&apos;t Wait Until the 5th — Submit Your Application Today
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#FDE6D8]/85 sm:text-base">
              Once applications close permanently on{' '}
              <span className="font-bold text-[#FDE68A]">5 December at 11:59 PM</span>, the
              form will be shut down and no further entries will be accepted.
            </p>
          </div>

          {/* Live Synced Countdown Inside the Final Application Card */}
          <div className="mt-7 rounded-xl border border-[#EF4444]/45 bg-[#120408]/80 px-4 py-5 text-center sm:px-6">
            <p className="mb-3.5 text-[11px] font-extrabold tracking-[0.2em] text-[#FCA5A5] uppercase">
              Application Window Closes Permanently In
            </p>
            <CountdownClock countdown={countdown} compact />
          </div>

          {/* Application-Based Entry Highlight */}
          <div className="mt-7 border-y border-[#EF4444]/35 py-5 text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-[#FCA5A5] uppercase">
              Entry Mode
            </p>
            <p className="mt-1.5 font-serif text-4xl font-semibold tracking-tight text-[#FDE68A] sm:text-5xl">
              {EVENT_DETAILS.entryMode}
            </p>
            <p className="mt-2 text-sm font-medium text-[#FDE6D8]/80">
              {EVENT_DETAILS.entrySubtext}
            </p>
          </div>

          {/* Verified Event & Deadline Logistics */}
          <dl className="mt-6 divide-y divide-[#EF4444]/25 text-sm sm:text-base">
            <div className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center">
              <dt className="inline-flex items-center gap-2.5 font-medium text-[#FCA5A5]">
                <AlertTriangle className="h-4 w-4 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                <span>Application Deadline</span>
              </dt>
              <dd className="font-extrabold text-[#FDE68A] tabular-nums">
                {EVENT_DETAILS.applicationDeadline} ({countdown.onlyLeftLabel})
              </dd>
            </div>

            <div className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center">
              <dt className="inline-flex items-center gap-2.5 font-medium text-[#FDE6D8]/75">
                <Calendar className="h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                <span>Event Date</span>
              </dt>
              <dd className="font-semibold text-[#FFF7F2] tabular-nums">
                {EVENT_DETAILS.date}
              </dd>
            </div>

            <div className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-start">
              <dt className="inline-flex items-center gap-2.5 font-medium text-[#FDE6D8]/75">
                <MapPin className="h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                <span>Location</span>
              </dt>
              <dd className="text-left sm:text-right">
                <span className="block font-semibold text-[#FFF7F2]">
                  {EVENT_DETAILS.locationFull}
                </span>
                <span className="mt-0.5 block text-xs text-[#FDE6D8]/70">
                  {EVENT_DETAILS.venueNote}
                </span>
              </dd>
            </div>

            <div className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center">
              <dt className="inline-flex items-center gap-2.5 font-medium text-[#FDE6D8]/75">
                <Clock className="h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                <span>Timings</span>
              </dt>
              <dd className="font-semibold text-[#FFF7F2] tabular-nums">
                {EVENT_DETAILS.timings}
              </dd>
            </div>

            <div className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center">
              <dt className="inline-flex items-center gap-2.5 font-medium text-[#FDE6D8]/75">
                <Users className="h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                <span>Seats</span>
              </dt>
              <dd className="font-bold text-[#FCA5A5]">
                {EVENT_DETAILS.capacityDisplay} · {countdown.finalPeriodLabel}
              </dd>
            </div>
          </dl>

          {/* Primary High-Urgency Application CTA */}
          <div className="mt-8 flex flex-col items-center">
            <a
              href={APPLICATION_FORM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-urgent-glow cta-shiny inline-flex min-h-[58px] w-full items-center justify-center gap-3 rounded-lg border border-[#FBBF24]/75 bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#C2410C] px-6 py-4 text-center text-sm font-extrabold tracking-[0.1em] text-[#FFF7F2] uppercase transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FBBF24] sm:text-base"
            >
              <span>Apply Now — Closes on 5 Dec</span>
              <ArrowRight className="cta-arrow-glide h-4 w-4 shrink-0 text-[#FDE68A]" aria-hidden="true" />
            </a>

            <p className="mt-4 inline-flex items-center gap-2 text-center text-xs text-[#FDE6D8]/80">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-[#F59E0B]"
                aria-hidden="true"
              />
              <span>
                Participation is selection-based. Apply now so our team can review your
                application before the 5 December cutoff.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
