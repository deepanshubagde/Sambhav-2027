import { useEffect, useState } from 'react';

export interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  daysNumber: number;
  hoursNumber: number;
  totalMs: number;
  /** e.g. "2 Days Left", "1 Day Left", "Last Day · 14h Left" */
  shortLeftLabel: string;
  /** e.g. "Only 2 Days Left", "Only 1 Day Left", "Final Day · Only 14h Left" */
  onlyLeftLabel: string;
  /** e.g. "Only 2 days remain to apply", "Only 1 day remains to apply" */
  remainSentenceLabel: string;
  /** e.g. "Final 2 days", "Final day", "Closing today" */
  finalPeriodLabel: string;
}

const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;
const FALLBACK_STORAGE_KEY = 'sambhav_2027_final_deadline_v1';

/**
 * Resolves the application closing timestamp:
 * - When the current IST calendar day is between the 1st and the 5th (inclusive),
 *   targets the 5th of the current month at 11:59:59 PM IST (e.g. 5 Dec 2026 23:59:59 IST).
 * - If previewed after the 5th of a month, anchors a persistent 3-day closing window
 *   so the urgency countdown remains live and never stalls at 00:00:00:00.
 */
function resolveClosingTimestamp(): number {
  const nowMs = Date.now();
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  const istNow = new Date(nowMs + istOffsetMs);
  const istYear = istNow.getUTCFullYear();
  const istMonth = istNow.getUTCMonth(); // 0-indexed
  const istDay = istNow.getUTCDate();

  if (istDay >= 1 && istDay <= 5) {
    const targetUtcMs =
      Date.UTC(istYear, istMonth, 5, 23, 59, 59) - istOffsetMs;
    if (targetUtcMs > nowMs) {
      return targetUtcMs;
    }
  }

  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(FALLBACK_STORAGE_KEY);
      if (saved) {
        const parsed = Number(saved);
        if (Number.isFinite(parsed) && parsed > nowMs + 60_000) {
          return parsed;
        }
      }
      const freshTarget = nowMs + THREE_DAYS_MS;
      window.localStorage.setItem(FALLBACK_STORAGE_KEY, String(freshTarget));
      return freshTarget;
    } catch {
      return nowMs + THREE_DAYS_MS;
    }
  }

  return nowMs + THREE_DAYS_MS;
}

function buildDynamicLabels(days: number, hours: number, totalMs: number) {
  if (days >= 2) {
    return {
      shortLeftLabel: `${days} Days Left`,
      onlyLeftLabel: `Only ${days} Days Left`,
      remainSentenceLabel: `Only ${days} days remain to apply`,
      finalPeriodLabel: `Final ${days} days`,
    };
  }

  if (days === 1) {
    return {
      shortLeftLabel: '1 Day Left',
      onlyLeftLabel: 'Only 1 Day Left',
      remainSentenceLabel: 'Only 1 day remains to apply',
      finalPeriodLabel: 'Final day',
    };
  }

  if (hours >= 1) {
    return {
      shortLeftLabel: `Last Day · ${hours}h Left`,
      onlyLeftLabel: `Final Day · Only ${hours}h Left`,
      remainSentenceLabel: `Only ${hours} ${hours === 1 ? 'hour remains' : 'hours remain'} to apply`,
      finalPeriodLabel: 'Closing today',
    };
  }

  if (totalMs > 0) {
    return {
      shortLeftLabel: 'Closing Tonight',
      onlyLeftLabel: 'Final Minutes Left',
      remainSentenceLabel: 'Final minutes remain to apply',
      finalPeriodLabel: 'Closing now',
    };
  }

  return {
    shortLeftLabel: 'Closing Now',
    onlyLeftLabel: 'Applications Closing',
    remainSentenceLabel: 'Applications are closing now',
    finalPeriodLabel: 'Closing now',
  };
}

function formatCountdown(targetMs: number): CountdownState {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    daysNumber: days,
    hoursNumber: hours,
    totalMs: diff,
    ...buildDynamicLabels(days, hours, diff),
  };
}

export function useApplicationCountdown(): CountdownState {
  const [targetMs] = useState<number>(() => resolveClosingTimestamp());
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    formatCountdown(targetMs),
  );

  useEffect(() => {
    setCountdown(formatCountdown(targetMs));
    const timer = window.setInterval(() => {
      setCountdown(formatCountdown(targetMs));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetMs]);

  return countdown;
}
