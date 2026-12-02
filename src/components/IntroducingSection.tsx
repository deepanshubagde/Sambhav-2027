import React from 'react';
import { LotusEmblem } from './Motifs';
import { EVENT_DETAILS } from '../config/event';

export const IntroducingSection: React.FC = () => {
  return (
    <section
      aria-label="Introducing SAMBHAV 2027"
      className="relative overflow-hidden border-t border-[#EF4444]/25 bg-gradient-to-b from-[#1E080E] via-[#17060C] to-[#120509] py-20 text-[#FFF7F2] sm:py-28"
    >
      {/* Dramatic Crimson & Molten Amber Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-[radial-gradient(ellipse_75%_55%_at_50%_100%,rgba(220,38,38,0.22),rgba(245,158,11,0.12)_50%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center text-[#F59E0B]">
            <LotusEmblem className="h-10 w-10" />
          </div>

          <p className="mt-4 text-xs font-bold tracking-[0.22em] text-[#FCA5A5] uppercase">
            Introducing an Experience by Monkhood Club
          </p>

          <h2 className="mt-3 font-serif text-[clamp(2rem,4.2vw,3.35rem)] font-semibold leading-[1.12] tracking-tight text-[#FFF7F2]">
            {EVENT_DETAILS.eventName}
          </h2>

          <p className="mt-4 font-serif text-xl font-semibold text-[#FDE68A] sm:text-2xl">
            A Guided Journey to Design, Manifest and Achieve Your Dream Life in 2027.
          </p>
        </div>

        {/* Narrative Editorial Container */}
        <div className="mx-auto mt-10 max-w-2xl space-y-5 border-t border-[#EF4444]/35 pt-9 text-base leading-relaxed text-[#FDE6D8]/90 sm:text-lg">
          <p className="font-semibold text-[#FDE68A]">
            SAMBHAV is more than a goal-setting session.
          </p>
          <p>
            It is an opportunity to pause, reflect, reconnect with yourself and
            consciously design the direction you want your life to take in 2027.
          </p>
          <p>
            Through guided mindfulness practices, mindset work, manifestation
            exercises, vision creation and actionable planning, you will explore what
            you truly want, identify what may be holding you back and begin creating a
            path towards your desired future.
          </p>
          <p>
            Inspired by the timeless wisdom of Buddha and supported by practical personal
            transformation methods, SAMBHAV brings together inner clarity.
          </p>
        </div>
      </div>
    </section>
  );
};
