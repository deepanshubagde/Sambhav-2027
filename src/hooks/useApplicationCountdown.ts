import { useEffect, useState } from 'react';

export interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  totalMs: number;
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
    // 5th of the current month at 23:59:59 IST
    const targetUtcMs =
      Date.UTC(istYear, istMonth, 5, 23, 59, 59) - istOffsetMs;
    if (targetUtcMs > nowMs) {
      return targetUtcMs;
    }
  }

  // Fallback for dates past the 5th: persistent live 3-day window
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
    totalMs: diff,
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
