import React from 'react';
import type { CountdownState } from '../hooks/useApplicationCountdown';

interface CountdownClockProps {
  countdown: CountdownState;
  compact?: boolean;
}

export const CountdownClock: React.FC<CountdownClockProps> = ({
  countdown,
  compact = false,
}) => {
  const units = [
    { value: countdown.days, label: 'Days' },
    { value: countdown.hours, label: 'Hours' },
    { value: countdown.minutes, label: 'Minutes' },
    { value: countdown.seconds, label: 'Seconds' },
  ];

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label={`Applications close in ${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes, ${countdown.seconds} seconds`}
      className={`mx-auto grid grid-cols-4 ${
        compact ? 'max-w-sm gap-2' : 'max-w-md gap-2.5 sm:gap-3.5'
      }`}
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className={`flex flex-col items-center justify-center rounded-xl border border-[#EF4444]/55 bg-gradient-to-b from-[#2B0A12] to-[#120408] shadow-[inset_0_1px_0_rgba(253,230,138,0.18),0_10px_24px_-10px_rgba(220,38,38,0.5)] ${
            compact ? 'px-2 py-2.5' : 'px-2 py-3 sm:px-3 sm:py-4'
          }`}
        >
          <span
            className={`font-serif font-bold leading-none tracking-tight text-[#FDE68A] tabular-nums ${
              compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'
            }`}
          >
            {unit.value}
          </span>
          <span className="mt-1.5 text-[9px] font-bold tracking-[0.18em] text-[#FCA5A5] uppercase sm:text-[10px]">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
};
