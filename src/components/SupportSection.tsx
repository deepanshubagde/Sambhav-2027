import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail, MessageCircle, Phone } from 'lucide-react';
import { EVENT_DETAILS } from '../config/event';
import { LotusEmblem } from './Motifs';

type CopyField = 'phone' | 'email';

const WHATSAPP_HREF = 'https://wa.me/919545205982';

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
      className="relative overflow-hidden border-t border-[#EF4444]/35 bg-gradient-to-b from-[#1B070D] to-[#0D0407] py-16 text-[#FFF7F2] sm:py-24"
    >
      {/* Subtle crimson-amber horizon illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_75%_60%_at_50%_0%,rgba(220,38,38,0.2),rgba(245,158,11,0.08)_55%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center text-[#F59E0B]">
            <LotusEmblem className="h-8 w-8" />
          </div>

          <p className="mt-3.5 text-xs font-bold tracking-[0.22em] text-[#FCA5A5] uppercase">
            Support
          </p>

          <h2 className="mt-2.5 font-serif text-[clamp(1.9rem,3.8vw,2.85rem)] font-semibold leading-[1.15] text-[#FFF7F2]">
            Need Help Before Applications Close on 5 Dec?
          </h2>

          <p className="mt-3.5 text-sm leading-relaxed text-[#FDE6D8]/85 sm:text-base">
            If you have any questions regarding your application, the selection process, or
            the SAMBHAV 2027 retreat, reach out to our team directly by phone, WhatsApp, or
            email.
          </p>
        </div>

        {/* Single-Line Phone & Email Support Cards with Inline Copy Buttons */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
          {/* Phone & WhatsApp Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#EF4444]/45 bg-gradient-to-b from-[#250A12] to-[#16060B] p-5 text-[#FFF7F2] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.65)] sm:p-6">
            <div>
              <div className="flex items-center gap-2.5">
                <a
                  href={EVENT_DETAILS.supportPhoneHref}
                  aria-label="Call support"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F59E0B]/55 bg-[#7F1D1D] text-[#FDE68A] touch-manipulation transition-colors hover:bg-[#991B1B]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="text-xs font-bold tracking-[0.18em] text-[#FCA5A5] uppercase">
                  Phone Support
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#EF4444]/35 bg-[#120408]/90 px-3.5 py-2.5">
                <a
                  href={EVENT_DETAILS.supportPhoneHref}
                  className="whitespace-nowrap font-sans text-base font-bold tracking-wide text-[#FDE68A] tabular-nums touch-manipulation transition-colors hover:text-white sm:text-lg"
                >
                  {EVENT_DETAILS.supportPhone}
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('phone', EVENT_DETAILS.supportPhone)}
                  aria-label="Copy phone number"
                  className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border px-2.5 py-1.5 text-[11px] font-semibold touch-manipulation transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A] ${
                    phoneCopied
                      ? 'border-[#6D8353] bg-[#6D8353] text-[#FFF7F2]'
                      : 'border-[#F59E0B]/55 bg-[#2B0A12] text-[#FDE68A] hover:border-[#FBBF24] hover:bg-[#3F101B]'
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

            <p className="mt-3 flex items-center gap-1.5 text-xs leading-relaxed text-[#FDE6D8]/80">
              <MessageCircle
                className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]"
                aria-hidden="true"
              />
              <span>
                You can{' '}
                <a
                  href={EVENT_DETAILS.supportPhoneHref}
                  className="font-semibold text-[#FDE68A] underline decoration-[#EF4444] underline-offset-2 hover:text-white"
                >
                  call
                </a>{' '}
                or{' '}
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#FDE68A] underline decoration-[#EF4444] underline-offset-2 hover:text-white"
                >
                  WhatsApp
                </a>{' '}
                on this number.
              </span>
            </p>
          </div>

          {/* Email Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#EF4444]/45 bg-gradient-to-b from-[#250A12] to-[#16060B] p-5 text-[#FFF7F2] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.65)] sm:p-6">
            <div>
              <div className="flex items-center gap-2.5">
                <a
                  href={EVENT_DETAILS.supportEmailHref}
                  aria-label="Email support"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F59E0B]/55 bg-[#7F1D1D] text-[#FDE68A] touch-manipulation transition-colors hover:bg-[#991B1B]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="text-xs font-bold tracking-[0.18em] text-[#FCA5A5] uppercase">
                  Email Support
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#EF4444]/35 bg-[#120408]/90 px-3.5 py-2.5">
                <a
                  href={EVENT_DETAILS.supportEmailHref}
                  className="min-w-0 truncate whitespace-nowrap font-sans text-[13px] font-semibold text-[#FDE68A] touch-manipulation transition-colors hover:text-white sm:text-[15px]"
                >
                  {EVENT_DETAILS.supportEmail}
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy('email', EVENT_DETAILS.supportEmail)}
                  aria-label="Copy email address"
                  className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border px-2.5 py-1.5 text-[11px] font-semibold touch-manipulation transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A] ${
                    emailCopied
                      ? 'border-[#6D8353] bg-[#6D8353] text-[#FFF7F2]'
                      : 'border-[#F59E0B]/55 bg-[#2B0A12] text-[#FDE68A] hover:border-[#FBBF24] hover:bg-[#3F101B]'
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

            <p className="mt-3 text-xs leading-relaxed text-[#FDE6D8]/80">
              Write to us anytime and our team will respond promptly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
