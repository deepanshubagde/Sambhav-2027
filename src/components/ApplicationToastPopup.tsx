import React, { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Compass,
  Flame,
  Heart,
  Sparkles,
  Star,
  Sun,
  X,
} from 'lucide-react';
import { APPLICATION_FORM_LINK } from '../config/event';

type CardStyleVariant = 'crimson-gold' | 'obsidian-amber' | 'ember-navy' | 'burgundy-gold';

type IconKey =
  | 'sparkles'
  | 'check'
  | 'flame'
  | 'heart'
  | 'star'
  | 'award'
  | 'compass'
  | 'sun';

interface ApplicantNotification {
  name: string;
  initials: string;
  action: string;
  quote: string;
  variant: CardStyleVariant;
  icon: IconKey;
}

const APPLICANT_NOTIFICATIONS: ApplicantNotification[] = [
  {
    name: 'Abhinav',
    initials: 'AB',
    action: 'just applied before 5 Dec',
    quote: 'Consider me in.',
    variant: 'crimson-gold',
    icon: 'flame',
  },
  {
    name: 'Rajiv',
    initials: 'RJ',
    action: 'submitted application',
    quote: "Glad I applied before closing!",
    variant: 'obsidian-amber',
    icon: 'sparkles',
  },
  {
    name: 'Siddharth',
    initials: 'SD',
    action: 'just applied for SAMBHAV',
    quote: 'I really wanted to get in.',
    variant: 'ember-navy',
    icon: 'compass',
  },
  {
    name: 'Priya',
    initials: 'PR',
    action: 'applied before deadline',
    quote: 'Thank you for this opportunity.',
    variant: 'burgundy-gold',
    icon: 'heart',
  },
  {
    name: 'Rohan',
    initials: 'RO',
    action: 'submitted application',
    quote: 'Ready to transform my 2027.',
    variant: 'crimson-gold',
    icon: 'sun',
  },
  {
    name: 'Bodhi',
    initials: 'BD',
    action: 'just applied before 5 Dec',
    quote: 'Looking forward to this retreat.',
    variant: 'obsidian-amber',
    icon: 'award',
  },
  {
    name: 'Ananya',
    initials: 'AN',
    action: 'submitted application',
    quote: "Didn't want to miss the 5th!",
    variant: 'ember-navy',
    icon: 'star',
  },
  {
    name: 'Vikram',
    initials: 'VK',
    action: 'applied for this event',
    quote: 'Please consider me inside.',
    variant: 'burgundy-gold',
    icon: 'check',
  },
  {
    name: 'Neha',
    initials: 'NH',
    action: 'just applied before 5 Dec',
    quote: 'Hoping to get selected!',
    variant: 'crimson-gold',
    icon: 'heart',
  },
  {
    name: 'Tathagat',
    initials: 'TG',
    action: 'submitted application',
    quote: 'Grateful for this event in Nagpur.',
    variant: 'obsidian-amber',
    icon: 'sun',
  },
  {
    name: 'Aditya',
    initials: 'AD',
    action: 'applied before deadline',
    quote: 'Ready to break my limits in 2027.',
    variant: 'ember-navy',
    icon: 'flame',
  },
  {
    name: 'Sneha',
    initials: 'SN',
    action: 'just applied for SAMBHAV',
    quote: 'Count me in for this journey.',
    variant: 'burgundy-gold',
    icon: 'sparkles',
  },
  {
    name: 'Karan',
    initials: 'KR',
    action: 'submitted application',
    quote: 'Applied just in time!',
    variant: 'crimson-gold',
    icon: 'compass',
  },
  {
    name: 'Pooja',
    initials: 'PJ',
    action: 'just applied before 5 Dec',
    quote: 'Exactly what I needed for 2027.',
    variant: 'obsidian-amber',
    icon: 'star',
  },
  {
    name: 'Nikhil',
    initials: 'NK',
    action: 'submitted application',
    quote: 'Applied! Fingers crossed.',
    variant: 'ember-navy',
    icon: 'check',
  },
];

const VARIANT_CLASSES: Record<
  CardStyleVariant,
  {
    card: string;
    avatar: string;
    name: string;
    action: string;
    quote: string;
    icon: string;
    close: string;
  }
> = {
  'crimson-gold': {
    card: 'border-[#F59E0B] bg-[#3B0A14] shadow-[0_14px_30px_-8px_rgba(220,38,38,0.65),0_0_16px_-4px_rgba(245,158,11,0.45)]',
    avatar:
      'bg-gradient-to-br from-[#FDE68A] via-[#F59E0B] to-[#DC2626] text-[#2A070E] ring-[#FFF7F2]/90',
    name: 'text-[#FDE68A]',
    action: 'text-[#FFF7F2]',
    quote: 'text-[#FCA5A5]',
    icon: 'text-[#FBBF24]',
    close: 'text-[#FDE68A]/75 hover:bg-[#FFF7F2]/10 hover:text-white',
  },
  'obsidian-amber': {
    card: 'border-[#EF4444] bg-[#16060B] shadow-[0_14px_30px_-8px_rgba(0,0,0,0.8),0_0_16px_-4px_rgba(239,68,68,0.45)]',
    avatar:
      'bg-gradient-to-br from-[#DC2626] to-[#991B1B] text-[#FDE68A] ring-[#F59E0B]/85',
    name: 'text-[#FDE68A]',
    action: 'text-[#FFF7F2]',
    quote: 'text-[#FBBF24]',
    icon: 'text-[#F97316]',
    close: 'text-[#FCA5A5]/75 hover:bg-[#FFF7F2]/10 hover:text-white',
  },
  'ember-navy': {
    card: 'border-[#F97316] bg-[#0B1224] shadow-[0_14px_30px_-8px_rgba(0,0,0,0.8),0_0_16px_-4px_rgba(249,115,22,0.42)]',
    avatar:
      'bg-gradient-to-br from-[#F97316] to-[#B91C1C] text-[#FFF7F2] ring-[#FDE68A]/85',
    name: 'text-[#FDE68A]',
    action: 'text-[#FFF7F2]',
    quote: 'text-[#FDBA74]',
    icon: 'text-[#FBBF24]',
    close: 'text-[#FDE68A]/75 hover:bg-[#FFF7F2]/10 hover:text-white',
  },
  'burgundy-gold': {
    card: 'border-[#FBBF24] bg-[#290811] shadow-[0_14px_30px_-8px_rgba(220,38,38,0.55),0_0_16px_-4px_rgba(251,191,36,0.38)]',
    avatar: 'bg-[#FDE68A] text-[#450A0A] ring-[#EF4444]/85',
    name: 'text-[#FDE68A]',
    action: 'text-[#FFF7F2]',
    quote: 'text-[#FCA5A5]',
    icon: 'text-[#F59E0B]',
    close: 'text-[#FDE68A]/75 hover:bg-[#FFF7F2]/10 hover:text-white',
  },
};

const renderNotificationIcon = (icon: IconKey, className: string) => {
  switch (icon) {
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'check':
      return <CheckCircle2 className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'heart':
      return <Heart className={className} aria-hidden="true" />;
    case 'star':
      return <Star className={className} aria-hidden="true" />;
    case 'award':
      return <Award className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'sun':
      return <Sun className={className} aria-hidden="true" />;
  }
};

const INITIAL_DELAY_MS = 4_000;
const VISIBLE_DURATION_MS = 7_000;
const POPUP_INTERVAL_MS = 90_000; // 1.5 minutes

export const ApplicationToastPopup: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let hideTimer: number | undefined;
    let intervalId: number | undefined;

    const showCurrentAndScheduleHide = () => {
      setIsVisible(true);
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        setIsVisible(false);
      }, VISIBLE_DURATION_MS);
    };

    const initialTimer = window.setTimeout(() => {
      showCurrentAndScheduleHide();

      intervalId = window.setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % APPLICANT_NOTIFICATIONS.length);
        showCurrentAndScheduleHide();
      }, POPUP_INTERVAL_MS);
    }, INITIAL_DELAY_MS);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearTimeout(hideTimer);
      window.clearInterval(intervalId);
    };
  }, []);

  const current = APPLICANT_NOTIFICATIONS[currentIndex];
  const theme = VARIANT_CLASSES[current.variant];

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={`fixed bottom-[70px] left-2.5 z-50 w-fit max-w-[242px] transition-all duration-500 ease-out sm:left-4 sm:max-w-[300px] md:bottom-5 md:left-5 ${
        isVisible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <div
        className={`relative flex items-center gap-2.5 rounded-xl border py-2 pl-2.5 pr-7 sm:gap-3 sm:rounded-2xl sm:border-[1.5px] sm:py-2.5 sm:pl-3 sm:pr-8 ${theme.card}`}
      >
        <a
          href={APPLICATION_FORM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isVisible ? 0 : -1}
          className="flex min-w-0 flex-1 items-center gap-2.5 touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A] sm:gap-3"
        >
          <div
            aria-hidden="true"
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold tracking-wide ring-1 sm:h-9 sm:w-9 sm:text-xs sm:ring-2 ${theme.avatar}`}
          >
            {current.initials}
          </div>

          <div className="min-w-0">
            <p className="truncate text-[11px] leading-tight sm:text-xs">
              <span className={`font-bold ${theme.name}`}>{current.name}</span>{' '}
              <span className={`font-medium ${theme.action}`}>{current.action}</span>
            </p>
            <p
              className={`mt-0.5 flex items-center gap-1 text-[10px] font-medium italic leading-tight sm:text-[11px] ${theme.quote}`}
            >
              {renderNotificationIcon(
                current.icon,
                `h-3 w-3 shrink-0 ${theme.icon}`,
              )}
              <span className="truncate">&ldquo;{current.quote}&rdquo;</span>
            </p>
          </div>
        </a>

        <button
          type="button"
          onClick={() => setIsVisible(false)}
          tabIndex={isVisible ? 0 : -1}
          aria-label="Dismiss notification"
          className={`absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md p-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A] ${theme.close}`}
        >
          <X className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
