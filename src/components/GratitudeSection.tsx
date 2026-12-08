import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { BUDDHA_MEDITATION_IMG, EVENT_DETAILS } from '../config/event';
import { DhammachakraMotif, StupaHorizonDivider } from './Motifs';

interface GratitudeSectionProps {
  onApplicationClick: (e?: React.MouseEvent) => void;
}

export const GratitudeSection: React.FC<GratitudeSectionProps> = ({
  onApplicationClick,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="gratitude"
      aria-label="Gratitude Message from Monkhood Club"
      className="relative border-y border-[#C79A50]/25 bg-[#FDF6EE] py-20 text-[#071426] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Sincere Letter of Gratitude */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-[#8F5B16]">
                <span>A Note of Gratitude</span>
                <span aria-hidden="true" className="text-[#071426]/30">
                  ·
                </span>
                <span>{EVENT_DETAILS.brand}</span>
              </div>

              <h2 className="mt-4 font-serif text-[clamp(2rem,3.8vw,3.15rem)] font-semibold leading-[1.12] text-[#071426]">
                Thank You for Giving Us Such a Beautiful Response.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#1F2F47]">
                <p>
                  We are truly humbled and grateful for the love, trust, and overwhelming
                  response you have shown for{' '}
                  <strong className="font-semibold text-[#071426]">
                    {EVENT_DETAILS.eventName}
                  </strong>
                  . Because of your extraordinary enthusiasm, the show is now completely{' '}
                  <strong className="font-semibold text-[#071426]">houseful</strong>.
                </p>

                <p>
                  Every single seat for our Nagpur offline retreat on{' '}
                  <span className="font-semibold text-[#071426]">
                    {EVENT_DETAILS.date}
                  </span>{' '}
                  has been completely booked, and we are not remaining with any seats.
                  Applications have therefore been officially paused and closed.
                </p>

                <p>
                  To everyone who could not secure a seat this time — thank you sincerely
                  for your warmth and interest. Better luck next time, and we look forward
                  to welcoming you in future editions of Monkhood Club experiences.
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-[#071426]/12 pt-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-serif text-xl font-semibold text-[#071426]">
                    With Warmth &amp; Gratitude,
                  </p>
                  <p className="mt-0.5 text-sm text-[#3B4C66]">
                    {EVENT_DETAILS.brand} · {EVENT_DETAILS.brandTagline}
                  </p>
                </div>

                <a
                  href="#applications-closed"
                  onClick={onApplicationClick}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#071426]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#071426] transition-colors duration-150 hover:border-[#8F5B16] hover:bg-[#F7EBDC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071426]"
                >
                  <Lock className="h-3.5 w-3.5 shrink-0 text-[#8F5B16]" aria-hidden="true" />
                  <span>Application Link (Closed)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Mindful Visual Frame with Buddha Quote */}
          <div className="lg:col-span-5">
            <figure className="relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-2xl border border-[#C79A50]/35 bg-[#071426]">
              {!imgError ? (
                <img
                  src={BUDDHA_MEDITATION_IMG}
                  alt="Serene golden meditation imagery reflecting Monkhood Club mindfulness philosophy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full flex-1 object-cover object-center"
                />
              ) : (
                <div className="flex flex-1 items-center justify-center bg-gradient-to-b from-[#0E2445] to-[#071426] p-8">
                  <DhammachakraMotif className="h-16 w-16 text-[#E6B86A]" />
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071426] via-[#071426]/55 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <DhammachakraMotif className="h-7 w-7 text-[#E6B86A]" />
                <blockquote className="mt-3.5 font-serif text-xl font-medium italic leading-relaxed text-[#FEF5EB] sm:text-2xl">
                  &ldquo;All that we are is the result of what we have thought. The mind is
                  everything. What we think, we become.&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-xs font-semibold tracking-[0.16em] text-[#E6B86A]">
                  By Buddha
                </figcaption>
              </div>
            </figure>
          </div>
        </div>

        <StupaHorizonDivider className="mx-auto mt-14 h-8 max-w-xl text-[#8F5B16]/55" />
      </div>
    </section>
  );
};
