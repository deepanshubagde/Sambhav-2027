import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { COACHES, EVENT_DETAILS } from '../config/event';
import { LotusEmblem } from './Motifs';

interface StatusGuidanceSectionProps {
  onApplicationClick: (e?: React.MouseEvent) => void;
}

const CoachPortraitBackdrop: React.FC<{ mirror?: boolean }> = ({ mirror = false }) => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-[#F3D7BA] via-[#FCEEE0] to-[#E9C59F]" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_64%_at_50%_46%,#FFFDF9_0%,#FFF8F0_48%,rgba(246,216,184,0.35)_76%,rgba(220,115,16,0.14)_100%)]" />
    <div className="absolute inset-x-0 bottom-0 h-2/5 bg-[radial-gradient(ellipse_90%_85%_at_50%_100%,rgba(199,154,80,0.22),rgba(199,154,80,0.12)_52%,transparent_80%)]" />
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`absolute inset-0 h-full w-full ${mirror ? '-scale-x-100' : ''}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M28 398V176C28 84 104 24 200 24C296 24 372 84 372 176V398"
        stroke="#C79A50"
        strokeOpacity="0.42"
        strokeWidth="1.2"
      />
      <g opacity="0.26" stroke="#C79A50">
        <circle cx="200" cy="148" r="112" strokeWidth="0.9" strokeDasharray="3 5" />
        <circle cx="200" cy="148" r="90" strokeWidth="0.8" />
      </g>
    </svg>
  </div>
);

const MysteryGuestPortrait: React.FC = () => (
  <div className="relative z-10 flex h-full w-full items-end justify-center">
    <svg
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full drop-shadow-[0_14px_26px_rgba(3,36,83,0.18)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="closedMysterySilhouette"
          x1="180"
          y1="68"
          x2="180"
          y2="360"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#052E6B" />
          <stop offset="55%" stopColor="#032453" />
          <stop offset="100%" stopColor="#02193B" />
        </linearGradient>
        <linearGradient
          id="closedMysteryRim"
          x1="180"
          y1="64"
          x2="180"
          y2="300"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F6C86E" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#C79A50" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <path
        d="M180 76C209 76 230 98 230 128C230 156 211 178 180 178C149 178 130 156 130 128C130 98 151 76 180 76Z"
        fill="url(#closedMysterySilhouette)"
        stroke="url(#closedMysteryRim)"
        strokeWidth="1.4"
      />
      <path
        d="M66 360C72 284 102 228 148 210C158 206 168 204 180 204C192 204 202 206 212 210C258 228 288 284 294 360H66Z"
        fill="url(#closedMysterySilhouette)"
        stroke="url(#closedMysteryRim)"
        strokeWidth="1.4"
      />
    </svg>

    <span className="pointer-events-none absolute bottom-7 z-30 rounded border border-[#E6B86A]/70 bg-[#071426]/92 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#F3D299]">
      Revealing Soon
    </span>
  </div>
);

export const StatusGuidanceSection: React.FC<StatusGuidanceSectionProps> = ({
  onApplicationClick,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="event-details"
      aria-label="Event Details, Guidance, and Coaches"
      className="bg-[#071426] py-20 text-[#FEF5EB] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Part 1: Clear Guidance for Visitors & Confirmed Participants */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#E6B86A]">
            Event Details · Important Notice
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.14] text-[#FEF5EB]">
            What You Need to Know Now That SAMBHAV 2027 Is Full
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 01: Late Visitors */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E8C7A5]/18 bg-[#0D203C] p-6 sm:p-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#E6B86A] tabular-nums">
                01. For Visitors Hoping to Apply
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#FEF5EB] sm:text-[1.75rem]">
                Applications Are Paused &amp; Officially Closed
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-[#E8C7A5]/85 sm:text-[15px]">
                All seats for SAMBHAV 2027 have been completely booked and there are no
                seats remaining. We are unable to accept new applications, waitlist entries,
                or walk-in registrations at the venue.
              </p>
            </div>

            <div className="mt-6 border-t border-[#E8C7A5]/12 pt-5">
              <button
                type="button"
                onClick={onApplicationClick}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#C79A50]/55 bg-[#071426] px-4 py-2.5 text-xs font-semibold text-[#F3D299] transition-colors duration-150 hover:border-[#E6B86A] hover:text-[#FEF5EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B86A]"
              >
                <Lock className="h-3.5 w-3.5 shrink-0 text-[#E6B86A]" aria-hidden="true" />
                <span>Application Link — Officially Closed</span>
              </button>
            </div>
          </div>

          {/* Card 02: Confirmed Attendees */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E8C7A5]/18 bg-[#0D203C] p-6 sm:p-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#E6B86A] tabular-nums">
                02. For Confirmed Participants
              </p>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#FEF5EB] sm:text-[1.75rem]">
                We Look Forward to Welcoming You in Nagpur
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-[#E8C7A5]/85 sm:text-[15px]">
                If you have already received confirmation from Monkhood Club, your seat for{' '}
                <strong className="font-semibold text-[#FEF5EB]">
                  {EVENT_DETAILS.date}
                </strong>{' '}
                ({EVENT_DETAILS.timings}) is reserved. {EVENT_DETAILS.venueNote}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E8C7A5]/12 pt-5 text-xs font-medium text-[#E8C7A5]/80">
              <span>{EVENT_DETAILS.formatDisplay}</span>
              <span aria-hidden="true" className="text-[#E8C7A5]/35">
                ·
              </span>
              <span className="tabular-nums">{EVENT_DETAILS.timings}</span>
              <span aria-hidden="true" className="text-[#E8C7A5]/35">
                ·
              </span>
              <span>{EVENT_DETAILS.locationFull}</span>
            </div>
          </div>
        </div>

        {/* Part 2: Coaches & Hosts Gratitude Strip */}
        <div className="mt-20 border-t border-[#E8C7A5]/14 pt-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#E6B86A]">
              SAMBHAV 2027 · Retreat Guides
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.15] text-[#FEF5EB]">
              Hosted by Your Transformation Coaches
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#E8C7A5]/80 sm:text-base">
              Thank you from our entire team for making this Nagpur gathering houseful.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COACHES.map((coach, idx) => {
              const hasError = Boolean(failedImages[coach.name]);

              return (
                <article
                  key={coach.name}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E8C7A5]/16 bg-[#0D203C]"
                >
                  <button
                    type="button"
                    onClick={onApplicationClick}
                    aria-label={`${coach.name} — applications for SAMBHAV 2027 are officially closed`}
                    className="group relative block aspect-square w-full cursor-pointer overflow-hidden border-b border-[#E8C7A5]/14 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B86A]"
                  >
                    <CoachPortraitBackdrop mirror={coach.position === 'right'} />

                    {coach.isMystery ? (
                      <>
                        <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]">
                          <MysteryGuestPortrait />
                        </div>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#0D203C] via-[#0D203C]/45 to-transparent"
                        />
                      </>
                    ) : !hasError && coach.photoSrc ? (
                      <>
                        <img
                          src={coach.photoSrc}
                          alt={`${coach.name} — ${coach.title}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [coach.name]: true }))
                          }
                          className={`relative z-10 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
                            coach.photoPositionClass ?? ''
                          } ${
                            coach.blendWhiteBg
                              ? 'mix-blend-multiply'
                              : 'drop-shadow-[0_12px_24px_rgba(3,36,83,0.14)]'
                          }`}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#0D203C] via-[#0D203C]/45 to-transparent"
                        />
                      </>
                    ) : (
                      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-6 text-center">
                        <LotusEmblem className="h-10 w-10 text-[#C79A50]" />
                        <p className="mt-3 font-serif text-2xl font-semibold text-[#032453]">
                          {coach.name}
                        </p>
                      </div>
                    )}
                  </button>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between border-b border-[#E8C7A5]/14 pb-3">
                      <span className="text-xs font-medium text-[#E6B86A] tabular-nums">
                        0{idx + 1} · {coach.title}
                      </span>
                      <LotusEmblem className="h-4 w-4 shrink-0 text-[#C79A50]" />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-[#FEF5EB]">
                      {coach.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#E8C7A5]/80">
                      {coach.focus}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
