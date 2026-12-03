import React, { useState } from 'react';
import { ArrowRight, Flame } from 'lucide-react';
import { APPLICATION_FORM_LINK, SAMBHAV_RESOURCES } from '../config/event';
import type { CountdownState } from '../hooks/useApplicationCountdown';
import { DhammachakraMotif, LotusEmblem, StupaHorizonDivider } from './Motifs';

const FallbackVisual: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2A0B13] via-[#1B070D] to-[#110408] p-6 text-center">
    <DhammachakraMotif className="h-10 w-10 text-[#F59E0B]" />
    <p className="mt-3 font-serif text-xl font-semibold text-[#FFF7F2]">{title}</p>
  </div>
);

interface WhatYouGetSectionProps {
  countdown: CountdownState;
}

export const WhatYouGetSection: React.FC<WhatYouGetSectionProps> = ({ countdown }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      aria-label="What Are You Going to Get"
      className="relative overflow-hidden border-t border-[#EF4444]/30 bg-gradient-to-b from-[#0A0B16] via-[#16070D] to-[#1E080F] py-20 text-[#FFF7F2] sm:py-28"
    >
      {/* Dramatic crimson-gold glow along upper horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_75%_60%_at_50%_0%,rgba(220,38,38,0.22),rgba(245,158,11,0.12)_55%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center text-[#F59E0B]">
            <DhammachakraMotif className="h-9 w-9" />
          </div>

          <p className="mt-4 text-xs font-bold tracking-[0.22em] text-[#FCA5A5] uppercase">
            Curated SAMBHAV 2027 Collection
          </p>

          <h2 className="mt-3 font-serif text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.14] tracking-wide text-[#FFF7F2]">
            What Are You Going to Get?
          </h2>

          <p className="mt-4 font-serif text-xl font-semibold text-[#FDE68A] sm:text-2xl">
            Thoughtfully Designed Resources to Bring Your 2027 Vision to Life.
          </p>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed tracking-wide text-[#FDE6D8]/85 sm:text-lg">
            Specially designed resources to help you reflect, visualise your goals and
            carry your SAMBHAV 2027 journey beyond the event.
          </p>
        </div>

        {/* Symmetrical 6-Card Resource Collection Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {SAMBHAV_RESOURCES.map((item) => (
            <article
              key={item.id}
              className={`flex flex-col overflow-hidden rounded-2xl border bg-gradient-to-b from-[#250A12] to-[#16060B] text-[#FFF7F2] shadow-[0_22px_48px_-20px_rgba(0,0,0,0.65)] ${
                item.featured ? 'border-[#F59E0B]/70' : 'border-[#EF4444]/40'
              }`}
            >
              <a
                href={APPLICATION_FORM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Apply for SAMBHAV 2027 — ${item.title}`}
                className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-[#EF4444]/30 bg-[#1B080D] touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A]"
              >
                {!failedImages[item.id] ? (
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(item.id)}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <FallbackVisual title={item.title} />
                )}
              </a>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-[#EF4444]/25 pb-3.5">
                  <span className="text-xs font-bold tracking-[0.2em] text-[#F97316] uppercase tabular-nums">
                    {item.number} · {item.label}
                  </span>
                  <LotusEmblem className="h-4 w-4 text-[#F59E0B]" />
                </div>

                <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-[#FFF7F2]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#FDE6D8]/80 sm:text-[15px]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Closing Editorial Statement & High-Urgency Apply CTA */}
        <div className="mx-auto mt-14 max-w-2xl text-center">
          <div className="mx-auto mb-5 max-w-xs text-[#F59E0B]">
            <StupaHorizonDivider className="h-6 w-full" />
          </div>
          <p className="font-serif text-2xl font-semibold leading-snug tracking-wide text-[#FDE68A] sm:text-[1.75rem]">
            Everything thoughtfully designed to help you carry your SAMBHAV experience
            into your everyday life.
          </p>

          <p className="mt-4 inline-flex items-center justify-center gap-2 text-xs font-extrabold tracking-[0.16em] text-[#FCA5A5] uppercase sm:text-sm">
            <Flame className="h-4 w-4 shrink-0 animate-pulse text-[#FBBF24]" aria-hidden="true" />
            <span>{countdown.onlyLeftLabel} — Applications Close Permanently on 5 Dec</span>
          </p>

          <div className="mt-6 flex flex-col items-center">
            <a
              href={APPLICATION_FORM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-urgent-glow cta-shiny inline-flex min-h-[54px] items-center justify-center gap-3 rounded-lg border border-[#FBBF24]/75 bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#C2410C] px-9 py-3.5 text-sm font-extrabold tracking-[0.1em] text-[#FFF7F2] uppercase transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FDE68A] sm:px-11 sm:text-base whitespace-nowrap"
            >
              <span>Apply Now Before 5 Dec</span>
              <ArrowRight className="cta-arrow-glide h-4 w-4 shrink-0 text-[#FDE68A]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
