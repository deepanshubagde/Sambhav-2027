import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { DhammachakraMotif } from './Motifs';

interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    number: '01',
    question: 'What is SAMBHAV 2027?',
    answer:
      'SAMBHAV — BREAKING THE LIMITS 2027 is a one-day, offline transformation experience by Monkhood Club, focused on healing, self-belief, manifestation and creating your vision for 2027.',
  },
  {
    id: 'faq-2',
    number: '02',
    question: 'When and where will the event take place?',
    answer:
      'The event will take place on 12 December 2026, from 10:00 AM to 5:00 PM, in Nagpur, Maharashtra. The exact venue address will be shared with confirmed participants.',
  },
  {
    id: 'faq-3',
    number: '03',
    question: 'Who can apply for SAMBHAV 2027?',
    answer:
      'Anyone aged 16 years and above who is interested in personal growth and transformation can apply. Beginners are welcome; no prior experience is required.',
  },
  {
    id: 'faq-4',
    number: '04',
    question: 'How can I participate in SAMBHAV 2027?',
    answer:
      'Click on Apply Now before applications close permanently on 5 December, complete the application form and submit your responses. Our team will review your application and personally contact selected applicants.',
  },
  {
    id: 'faq-5',
    number: '05',
    question: 'Does submitting the application confirm my participation?',
    answer:
      'No. Participation is selection-based. Only selected applicants will receive a personal call with further details. Your participation is confirmed after completing the payment process.',
  },
  {
    id: 'faq-6',
    number: '06',
    question: 'What is the participation fee?',
    answer:
      'The participation details will be shared personally during the selection call. If selected, our team will guide you through the payment process.',
  },
  {
    id: 'faq-7',
    number: '07',
    question: 'Can I bring my friends or family members?',
    answer:
      'Absolutely! You can encourage your friends and family members to apply before 5 December as well. Each person must submit a separate application and go through the selection process.',
  },
  {
    id: 'faq-8',
    number: '08',
    question: 'Will food and refreshments be provided?',
    answer:
      'Yes! Lunch, high tea and refreshments will be provided. Drinking water and refreshments will also be available throughout the event.',
  },
  {
    id: 'faq-9',
    number: '09',
    question: 'Do I need to bring anything for the activities?',
    answer:
      'No. All essential materials required for the activities, meditation and vision board creation will be provided by Monkhood Club.',
  },
  {
    id: 'faq-10',
    number: '10',
    question: 'Is accommodation or stay included?',
    answer:
      'No, accommodation is not included. You can contact our team for guidance regarding stay arrangements in Nagpur.',
  },
  {
    id: 'faq-11',
    number: '11',
    question: 'Can I cancel or transfer my participation?',
    answer:
      'Participation fees are non-refundable. However, you can request a transfer to another person at least 7 days before the event by contacting our team.',
  },
  {
    id: 'faq-12',
    number: '12',
    question: 'Will the event be recorded, and will I receive a certificate?',
    answer:
      'No, the event will not be recorded. Every participant will receive a certificate of participation and digital resources after the event.',
  },
];

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="relative overflow-hidden border-t border-[#EF4444]/25 bg-[#120509] py-20 text-[#FFF7F2] sm:py-28"
    >
      {/* Subtle crimson-gold glow at top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_75%_60%_at_50%_0%,rgba(220,38,38,0.16),transparent_80%)]"
      />

      <div className="relative mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center text-[#F59E0B]">
            <DhammachakraMotif className="h-9 w-9" />
          </div>

          <h2 className="mt-4 font-serif text-[clamp(2rem,4vw,3.15rem)] font-semibold leading-[1.15] text-[#FFF7F2]">
            Frequently Asked Questions
          </h2>

          <p className="mt-3 font-serif text-lg italic text-[#FDE68A] sm:text-xl">
            Everything you need to know before applications close on 5 December.
          </p>
        </div>

        {/* Expandable FAQ Accordion Cards */}
        <div className="mt-12 space-y-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#F59E0B]/70 bg-[#250A12] shadow-[0_14px_34px_-18px_rgba(220,38,38,0.45)]'
                    : 'border-[#EF4444]/30 bg-[#1B070D]/80 hover:border-[#EF4444]/60 hover:bg-[#230911]'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#FDE68A] sm:px-7 sm:py-5"
                  >
                    <span className="flex items-baseline gap-3.5 pr-2">
                      <span className="shrink-0 font-sans text-xs font-bold tracking-[0.14em] text-[#F97316] tabular-nums">
                        {item.number}
                      </span>
                      <span className="font-serif text-xl font-semibold leading-snug text-[#FFF7F2] sm:text-[1.35rem]">
                        {item.question}
                      </span>
                    </span>

                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#FDE68A] transition-transform duration-200 ease-out ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[#EF4444]/25 px-5 pt-4 pb-5 sm:px-7 sm:pb-6">
                      <p className="pl-7 text-sm leading-relaxed text-[#FDE6D8]/85 sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
