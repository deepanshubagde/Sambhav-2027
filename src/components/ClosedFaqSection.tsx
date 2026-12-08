import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CLOSED_FAQS } from '../config/event';

export const ClosedFaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions About Closed Applications"
      className="border-t border-[#E8C7A5]/14 bg-[#0A1B34] py-20 text-[#FEF5EB] sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#E6B86A]">
            Questions &amp; Answers
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.9rem,3.6vw,2.85rem)] font-semibold leading-[1.15] text-[#FEF5EB]">
            Regarding SAMBHAV 2027 Applications
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#E8C7A5]/15 border-y border-[#E8C7A5]/15">
          {CLOSED_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#E6B86A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B86A]"
                >
                  <span className="font-serif text-xl font-semibold leading-snug text-[#FEF5EB] sm:text-[1.35rem]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#E6B86A] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <p className="pb-5 pr-8 text-sm leading-relaxed text-[#E8C7A5]/85 sm:text-[15px]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
