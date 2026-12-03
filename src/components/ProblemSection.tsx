import React from 'react';
import { ArrowRight } from 'lucide-react';
import { APPLICATION_FORM_LINK } from '../config/event';
import type { CountdownState } from '../hooks/useApplicationCountdown';
import { StupaHorizonDivider } from './Motifs';

const YEARLY_PROMISES = [
  "This year, I'll become healthier.",
  "This year, I'll grow my business.",
  "This year, I'll take my career seriously.",
  "This year, I'll become financially stronger.",
  "This year, I'll build better relationships.",
  "This year, I'll finally prioritise myself.",
];

interface ProblemSectionProps {
  countdown: CountdownState;
}

export const ProblemSection: React.FC<ProblemSectionProps> = ({ countdown }) => {
  return (
    <section
      aria-label="Why Resolutions Fade"
      className="relative overflow-hidden border-t border-[#EF4444]/25 bg-[#0A0A14] py-20 text-[#FFF7F2] sm:py-28"
    >
      {/* Dramatic crimson-ember glow at top and bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_75%_60%_at_50%_0%,rgba(220,38,38,0.18),transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(ellipse_75%_60%_at_50%_100%,rgba(245,158,11,0.14),transparent_75%)]"
      />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.22em] text-[#FCA5A5] uppercase">
            A Quiet Truth Before Applications Close on 5 Dec
          </p>

          <h2 className="mt-4 font-serif text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.15] tracking-wide text-[#FFF7F2]">
            Another Year Is Coming. But Will Anything Really Change?
          </h2>
        </div>

        {/* Yearly Promises Editorial List */}
        <div className="mx-auto mt-12 max-w-2xl">
          <p className="text-base font-medium tracking-wide text-[#FDE68A] sm:text-lg">
            Every year, we make promises to ourselves.
          </p>

          <ul className="mt-6 divide-y divide-[#EF4444]/20 border-y border-[#EF4444]/30">
            {YEARLY_PROMISES.map((promise, idx) => (
              <li
                key={promise}
                className="flex items-baseline gap-4 py-4 font-serif text-xl font-medium tracking-wide text-[#FFF7F2]/95 sm:text-2xl"
              >
                <span className="font-sans text-xs font-bold tracking-[0.18em] text-[#F97316] tabular-nums">
                  0{idx + 1}
                </span>
                <span>{promise}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contrast & Realization Copy */}
        <div className="mx-auto mt-12 max-w-2xl space-y-5 text-base leading-relaxed tracking-wide text-[#FDE6D8]/85 sm:text-lg">
          <p>
            But somewhere between our intentions and everyday life, those promises
            slowly fade away.
          </p>
          <p className="font-medium text-[#FDE68A]">Not because we lack potential.</p>
          <p>
            Sometimes, we lack clarity. Sometimes, our beliefs hold us back. Sometimes,
            we don&apos;t know where to begin or how to stay consistent.
          </p>
          <p>
            And sometimes, we keep telling ourselves &ldquo;I&apos;ll apply tomorrow&rdquo; —
            until the opportunity is gone.
          </p>

          <p className="pt-2 font-serif text-2xl font-semibold text-[#FDE68A] sm:text-3xl">
            What if you stopped waiting and decided right now?
          </p>
        </div>

        {/* Highlighted Core Statement with 3-Day Urgency Nudge */}
        <div className="mx-auto mt-12 max-w-3xl rounded-xl border border-[#EF4444]/50 bg-gradient-to-b from-[#250910]/90 to-[#140509]/95 px-6 py-8 text-center shadow-[0_20px_50px_-20px_rgba(220,38,38,0.4)] sm:px-10 sm:py-10">
          <div className="mx-auto mb-5 max-w-xs text-[#F59E0B]">
            <StupaHorizonDivider className="h-6 w-full" />
          </div>
          <p className="font-serif text-2xl font-semibold leading-snug tracking-wide text-[#FFF7F2] sm:text-3xl">
            2027 doesn&apos;t need another resolution. It deserves a new vision, a
            stronger mindset and meaningful action.
          </p>
          <p className="mt-4 text-xs font-bold tracking-[0.16em] text-[#FCA5A5] uppercase sm:text-sm">
            {countdown.remainSentenceLabel} — Applications close permanently on 5 December.
          </p>
          <div className="mt-6">
            <a
              href={APPLICATION_FORM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.16em] text-[#FDE68A] uppercase underline decoration-[#EF4444] underline-offset-4 transition-colors hover:text-white"
            >
              <span>Submit Your Application Before the 5th</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
