/**
 * SINGLE SOURCE OF TRUTH FOR SAMBHAV 2027 — HOUSEFUL / APPLICATIONS CLOSED NOTICE
 *
 * Applications are permanently paused and closed. No interactive element on this
 * page navigates to an external application form.
 */
import buddhaGoldenImg from '../assets/images/buddha_golden_meditation_1795042248377.jpg';

export const BUDDHA_MEDITATION_IMG = buddhaGoldenImg;

export const EVENT_DETAILS = {
  brand: 'Monkhood Club',
  brandTagline: 'Aim for Transformation Within.',
  eventName: 'SAMBHAV — BREAKING THE LIMITS 2027',
  shortTitle: 'SAMBHAV 2027',
  subtitle: 'BREAKING THE LIMITS',
  journeyTagline: 'A Journey of Healing, Believing and Rising.',
  date: '12 December 2026',
  shortDate: '12 Dec 2026',
  timings: '10:00 AM to 5:00 PM',
  locationShort: 'Nagpur',
  locationFull: 'Nagpur, Maharashtra, India',
  venueNote:
    'The exact venue address in Nagpur is being shared directly with confirmed participants.',
  statusLabel: 'Paused & Closed',
  availabilityLabel: 'Houseful · 0 Seats Remaining',
  formatDisplay: 'Offline 1-Day Retreat',
  supportPhone: '9545205982',
  supportPhoneHref: 'tel:+919545205982',
  supportWhatsAppHref: 'https://wa.me/919545205982',
  supportEmail: 'life.monkhood@gmail.com',
  supportEmailHref: 'mailto:life.monkhood@gmail.com',
} as const;

export const CLOSED_NOTICE = {
  eyebrow: 'SAMBHAV 2027 · Official Status',
  headline: 'Applications Have Been Officially Closed',
  primaryMessage:
    'The applications have been officially closed now for SAMBHAV 2027. The show is completely houseful and we are not remaining with any seats.',
  gratitudeMessage:
    'Thank you for giving us such a beautiful response. Better luck next time.',
  inlineConfirmation:
    'Applications have been officially closed now for SAMBHAV 2027. Better luck next time.',
} as const;

export interface CoachProfile {
  name: string;
  title: string;
  position: 'left' | 'right';
  focus: string;
  photoSrc?: string;
  photoPositionClass?: string;
  blendWhiteBg?: boolean;
  isMystery?: boolean;
}

export const COACHES: CoachProfile[] = [
  {
    name: 'Rahul Dongre',
    title: 'Manifestation Coach',
    position: 'left',
    focus: 'Conscious intention setting, vision creation, and aligned manifestation.',
    photoSrc: '/assets/aistudio/file__10__7388cf07.png',
    photoPositionClass: 'object-[50%_18%]',
    blendWhiteBg: false,
  },
  {
    name: 'Deepanshu Bagde',
    title: 'Mental Wellness Coach',
    position: 'right',
    focus: 'Mindfulness, limiting belief awareness, and inner emotional clarity.',
    photoSrc: '/assets/aistudio/png_04_f9615ec5.jpg',
    photoPositionClass: 'object-[50%_4%]',
    blendWhiteBg: true,
  },
  {
    name: 'Surprise Guest',
    title: 'Special Guest Appearance',
    position: 'left',
    focus:
      'Joining our confirmed SAMBHAV 2027 participants live in Nagpur — revealing soon.',
    isMystery: true,
  },
];

export interface ClosedFaqItem {
  question: string;
  answer: string;
}

export const CLOSED_FAQS: ClosedFaqItem[] = [
  {
    question: 'Are applications still open for SAMBHAV 2027?',
    answer:
      'No. Applications for SAMBHAV 2027 have been paused and officially closed. The event is completely booked and houseful, and we are not remaining with any seats. Better luck next time.',
  },
  {
    question: 'What happens when I click on the application link?',
    answer:
      'The application link has been deactivated and will not take you to any form. Clicking it simply confirms that applications have been officially closed now for SAMBHAV 2027.',
  },
  {
    question: 'Will any extra seats or walk-in registrations be accepted at the venue?',
    answer:
      'No. To maintain a deeply focused, guided in-person experience for every confirmed attendee, no additional seats or walk-in entries can be accommodated.',
  },
  {
    question: 'I already received confirmation from Monkhood Club — is my seat secure?',
    answer:
      'Yes. If you have already received your official confirmation from the Monkhood Club team, your seat for 12 December 2026 (10:00 AM to 5:00 PM in Nagpur) is fully reserved. Venue and check-in details are shared directly with confirmed participants.',
  },
  {
    question: 'How can I hear about future Monkhood Club retreats and editions?',
    answer:
      'We are deeply grateful for your interest. Feel free to stay connected with our team via phone, WhatsApp, or email in the Support section below so you receive early updates when our next experience opens.',
  },
];
