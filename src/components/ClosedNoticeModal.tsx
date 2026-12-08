import React, { useEffect, useRef } from 'react';
import { Lock, X } from 'lucide-react';
import { CLOSED_NOTICE, EVENT_DETAILS } from '../config/event';
import { LotusEmblem } from './Motifs';

interface ClosedNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ClosedNoticeModal: React.FC<ClosedNoticeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="closed-notice-title"
      aria-describedby="closed-notice-desc"
      className="modal-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#030A14]/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-panel-in relative w-full max-w-lg rounded-2xl border border-[#C79A50]/45 bg-[#0B1D36] p-6 text-[#FEF5EB] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Action */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close notice"
          className="absolute right-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#E8C7A5]/75 transition-colors hover:bg-[#132B4E] hover:text-[#FEF5EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B86A]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Ceremonial Header */}
        <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-[#E6B86A]">
          <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{CLOSED_NOTICE.eyebrow}</span>
        </div>

        <h2
          id="closed-notice-title"
          className="mt-4 pr-8 font-serif text-3xl font-semibold leading-[1.15] text-[#FEF5EB] sm:text-[2.1rem]"
        >
          {CLOSED_NOTICE.headline}
        </h2>

        <div
          id="closed-notice-desc"
          className="mt-4 space-y-3 text-sm leading-relaxed text-[#E8C7A5]/90 sm:text-base"
        >
          <p className="font-medium text-[#FEF5EB]">{CLOSED_NOTICE.primaryMessage}</p>
          <p>{CLOSED_NOTICE.gratitudeMessage}</p>
        </div>

        {/* Quiet Metadata Divider */}
        <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[#E8C7A5]/15 pt-4 text-xs text-[#E8C7A5]/75">
          <span>{EVENT_DETAILS.brand}</span>
          <span aria-hidden="true">·</span>
          <span>{EVENT_DETAILS.date}</span>
          <span aria-hidden="true">·</span>
          <span>{EVENT_DETAILS.locationShort}</span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-[#E6B86A]">Houseful</span>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="#support"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#E8C7A5] underline decoration-[#C79A50]/60 underline-offset-4 transition-colors hover:text-[#FEF5EB]"
          >
            <LotusEmblem className="h-4 w-4 text-[#C79A50]" />
            <span>Already confirmed? Reach Support</span>
          </a>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-[#C79A50] px-6 py-2.5 text-sm font-semibold text-[#071426] transition-colors duration-150 hover:bg-[#E6B86A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B86A]"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};
