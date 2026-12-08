import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail, MessageCircle, Phone } from 'lucide-react';
import { EVENT_DETAILS } from '../config/event';
import { LotusEmblem } from './Motifs';

type CopyField = 'phone' | 'email';

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to legacy copy method below
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const SupportSection: React.FC = () => {
  const [copiedField, setCopiedField] = useState<CopyField | null>(null);
  const resetTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleCopy = async (field: CopyField, value: string) => {
    await copyTextToClipboard(value);
    setCopiedField(field);
    window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2000);
  };

  const phoneCopied = copiedField === 'phone';
  const emailCopied = copiedField === 'email';

  return (
    <section
      id="support"
      aria-label="Support and Contact Information"
      className="relative border-t border-[#E8C7A5]/15 bg-[#071426] py-20 text-[#FEF5EB] sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center text-[#E6B86A]">
            <LotusEmblem className="h-8 w-8" />
          </div>

          <p className="mt-3.5 text-xs font-semibold tracking-[0.16em] text-[#E6B86A]">
            Support &amp; Future Updates
          </p>

          <h2 className="mt-2.5 font-serif text-[clamp(1.9rem,3.6vw,2.85rem)] font-semibold leading-[1.15] text-[#FEF5EB]">
            Already Confirmed or Have a Question?
          </h2>

          <p className="mt-3.5 text-sm leading-relaxed text-[#E8C7A5]/85 sm:text-base">
            Confirmed participants needing event details—or anyone wishing to hear about
            future Monkhood Club retreats—can reach our team directly below.
          </p>
        </div>

        {/* Single-Line Phone & Email Support Cards with Inline Copy Buttons */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
          {/* Phone & WhatsApp Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E8C7A5]/18 bg-[#0D203C] p-5 sm:p-6">
            <div>
              <div className="flex items-center gap-2.5">
                <a
                  href={EVENT_DETAILS.supportPhoneHref}
                  aria-label="Call support"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#C79A50]/45 bg-[#071426] text-[#E6B86A] transition-colors hover:border-[#E6B86A]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#E8C7A5]">
                  Phone &amp; WhatsApp
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#E8C7A5]/16 bg-[#071426] px-3.5 py-2.5">
                <a
                  href={EVENT_DETAILS.supportPhoneHref}
                  className="whitespace-nowrap font-sans text-base font-semibold tracking-wide text-[#FEF5EB] tabular-nums transition-colors hover:text-[#E6B86A] sm:text-lg"
                >
                  {EVENT_DETAILS.supportPhone}
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('phone', EVENT_DETAILS.supportPhone)}
                  aria-label="Copy phone number"
                  className={`inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B86A] ${
                    phoneCopied
                      ? 'border-[#6D8353] bg-[#6D8353] text-[#FEF5EB]'
                      : 'border-[#C79A50]/45 bg-[#0D203C] text-[#F3D299] hover:border-[#E6B86A] hover:text-[#FEF5EB]'
                  }`}
                >
                  {phoneCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="mt-3.5 flex items-center gap-1.5 text-xs leading-relaxed text-[#E8C7A5]/80">
              <MessageCircle
                className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]"
                aria-hidden="true"
              />
              <span>
                You can{' '}
                <a
                  href={EVENT_DETAILS.supportPhoneHref}
                  className="font-semibold text-[#F3D299] underline decoration-[#C79A50] underline-offset-2 hover:text-[#FEF5EB]"
                >
                  call
                </a>{' '}
                or{' '}
                <a
                  href={EVENT_DETAILS.supportWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#F3D299] underline decoration-[#C79A50] underline-offset-2 hover:text-[#FEF5EB]"
                >
                  WhatsApp
                </a>{' '}
                on this number.
              </span>
            </p>
          </div>

          {/* Email Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E8C7A5]/18 bg-[#0D203C] p-5 sm:p-6">
            <div>
              <div className="flex items-center gap-2.5">
                <a
                  href={EVENT_DETAILS.supportEmailHref}
                  aria-label="Email support"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#C79A50]/45 bg-[#071426] text-[#E6B86A] transition-colors hover:border-[#E6B86A]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#E8C7A5]">
                  Email Support
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#E8C7A5]/16 bg-[#071426] px-3.5 py-2.5">
                <a
                  href={EVENT_DETAILS.supportEmailHref}
                  className="min-w-0 truncate whitespace-nowrap font-sans text-[13px] font-semibold text-[#FEF5EB] transition-colors hover:text-[#E6B86A] sm:text-[15px]"
                >
                  {EVENT_DETAILS.supportEmail}
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('email', EVENT_DETAILS.supportEmail)}
                  aria-label="Copy email address"
                  className={`inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B86A] ${
                    emailCopied
                      ? 'border-[#6D8353] bg-[#6D8353] text-[#FEF5EB]'
                      : 'border-[#C79A50]/45 bg-[#0D203C] text-[#F3D299] hover:border-[#E6B86A] hover:text-[#FEF5EB]'
                  }`}
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="mt-3.5 text-xs leading-relaxed text-[#E8C7A5]/80">
              Write to us anytime and our team will respond promptly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
