import React, { useState } from 'react';
import {
  BUDDHA_FRAMEWORK_BG,
  CORE_EXPERIENCE_THEMES,
  FRAMEWORK_STAGES,
  type FrameworkStage,
} from '../config/event';
import { DhammachakraMotif } from './Motifs';

export const FrameworkSection: React.FC = () => {
  const [activeId, setActiveId] = useState<FrameworkStage['id']>('healing');
  const [bgError, setBgError] = useState(false);
  const activeStage =
    FRAMEWORK_STAGES.find((stage) => stage.id === activeId) ?? FRAMEWORK_STAGES[0];

  return (
    <section
      aria-label="Core Transformation Framework"
      className="border-t border-[#EF4444]/25 bg-[#120509] pb-20 text-[#FFF7F2] sm:pb-28"
    >
      {/* Full-clarity Golden Meditating Buddha Header Band */}
      <div className="relative overflow-hidden bg-[#16060B] text-[#FFF7F2]">
        {!bgError ? (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <img
              src={BUDDHA_FRAMEWORK_BG}
              alt="Serene meditating Gautama Buddha illuminated in warm golden light"
              referrerPolicy="no-referrer"
              onError={() => setBgError(true)}
              className="h-full w-full object-cover object-[50%_22%]"
            />
            {/* Scrim concentrated only at the bottom edge so Buddha's face, eyes, smile, and hands remain crystal clear */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#120509] via-[#120509]/35 to-transparent" />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_30%,rgba(220,38,38,0.24),#120509_75%)]"
          />
        )}

        <div className="relative mx-auto max-w-4xl px-5 pt-56 pb-12 text-center sm:px-6 sm:pt-72 sm:pb-14 lg:px-8">
          <p className="text-xs font-bold tracking-[0.22em] text-[#FDE68A] uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]">
            The Core Framework
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.15rem)] font-semibold leading-[1.15] text-[#FFF7F2] drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            Healing. Believing. Rising.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#FFF7F2]/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] sm:text-lg">
            Three deliberate stages designed to move you from quiet inner reflection to
            grounded self-belief and an actionable vision for 2027.
          </p>
        </div>
      </div>

      {/* Interactive 3-Pillar Buttons & Detail Panel on Deep Obsidian-Crimson */}
      <div className="mx-auto max-w-5xl px-5 pt-12 sm:px-6 sm:pt-14 lg:px-8">
        <div>
          <div
            role="tablist"
            aria-label="Framework stages"
            className="mx-auto grid max-w-2xl grid-cols-3 gap-2 rounded-xl border border-[#EF4444]/40 bg-[#1F080F] p-1.5"
          >
            {FRAMEWORK_STAGES.map((stage) => {
              const isSelected = stage.id === activeId;
              return (
                <button
                  key={stage.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(stage.id)}
                  className={`flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold tracking-[0.12em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FBBF24] sm:text-sm whitespace-nowrap ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#B91C1C] to-[#DC2626] text-[#FFF7F2] shadow-md'
                      : 'text-[#FDE6D8]/75 hover:bg-[#EF4444]/15 hover:text-[#FFF7F2]'
                  }`}
                >
                  <span
                    className={`tabular-nums ${
                      isSelected ? 'text-[#FDE68A]' : 'text-[#F97316]'
                    }`}
                  >
                    {stage.stepNumber}
                  </span>
                  <span>{stage.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail Card */}
          <div
            role="tabpanel"
            aria-label={activeStage.name}
            className="mx-auto mt-6 max-w-4xl rounded-xl border border-[#EF4444]/40 bg-gradient-to-b from-[#230911] to-[#17060C] p-6 shadow-[0_22px_50px_-24px_rgba(220,38,38,0.35)] sm:p-10"
          >
            <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="text-xs font-bold tracking-[0.2em] text-[#FCA5A5] tabular-nums">
                  STAGE {activeStage.stepNumber} · {activeStage.name}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#FFF7F2] sm:text-3xl">
                  {activeStage.headline}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#FDE6D8]/85">
                  {activeStage.summary}
                </p>
              </div>

              <div className="border-t border-[#EF4444]/30 pt-6 md:col-span-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <p className="text-xs font-bold tracking-[0.18em] text-[#FDE68A] uppercase">
                  Focus Areas
                </p>
                <ul className="mt-4 space-y-3">
                  {activeStage.themes.map((theme) => (
                    <li
                      key={theme}
                      className="flex items-start gap-3 text-sm font-medium leading-snug text-[#FFF7F2]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]"
                      />
                      <span>{theme}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Complete Core Experience Themes Index */}
        <div className="mx-auto mt-16 max-w-4xl border-t border-[#EF4444]/30 pt-14">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#FCA5A5] uppercase">
                What You Will Explore
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#FFF7F2] sm:text-3xl">
                Core Experience Themes
              </h3>
            </div>
            <DhammachakraMotif className="hidden h-9 w-9 text-[#F59E0B] sm:block" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-0 divide-y divide-[#EF4444]/20 border-y border-[#EF4444]/30 sm:grid-cols-2">
            {CORE_EXPERIENCE_THEMES.map((theme, index) => {
              const isOddLastItem =
                CORE_EXPERIENCE_THEMES.length % 2 === 1 &&
                index === CORE_EXPERIENCE_THEMES.length - 1;
              return (
                <div
                  key={theme}
                  className={`flex items-baseline gap-4 py-4 text-base text-[#FDE6D8]/90 ${
                    isOddLastItem ? 'sm:col-span-2' : ''
                  }`}
                >
                  <span className="text-xs font-bold text-[#F97316] tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="font-medium text-[#FFF7F2]">{theme}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
