import React, { useEffect, useRef } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { useLocale } from '../i18n';
import type { Locale } from '../types/i18n';

export type LegalDocId = 'impressum' | 'datenschutz' | 'ifs';

export interface LegalModalProps {
  activeDoc: LegalDocId | null;
  onClose: () => void;
}

const DRAFT_NOTICE: Record<Locale, { heading: string; body: string }> = {
  de: {
    heading: 'Status: In Bearbeitung',
    body: 'Diese rechtlichen Angaben befinden sich derzeit in der juristischen Finalisierung vor dem Regelbetrieb. Unverbindliche Voranfragen und Kalkulationen werden bereits entgegengenommen.',
  },
  en: {
    heading: 'Status: In Preparation',
    body: 'These legal disclosures are currently being finalized ahead of formal company incorporation. Non-binding inquiries and catering estimates are already available.',
  },
  tr: {
    heading: 'Durum: Hazırlık Aşamasında',
    body: 'Bu yasal bilgiler şirket kuruluş süreci tamamlanırken son haline getirilmektedir. Bağlayıcı olmayan ön talepler ve fiyat hesaplamaları şimdiden alınmaktadır.',
  },
};

export function LegalModal({
  activeDoc,
  onClose,
}: LegalModalProps): React.ReactElement | null {
  const { locale, t } = useLocale();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeDoc) return;

    const opener = document.activeElement;
    dialogRef.current?.focus({ preventScroll: true });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
      document.body.style.overflow = prevOverflow || '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const doc = t.legal[activeDoc];
  const draftNotice = DRAFT_NOTICE[locale];

  return (
    <div
      className="fixed inset-0 z-[48] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={doc.title}
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--bg-card)',
          color: 'var(--text-primary)',
        }}
        className="relative my-auto w-full max-w-2xl border border-[var(--border-strong)] shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#D4A853] to-transparent" />
        <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-main)] pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 bg-[var(--badge-bg)] px-2.5 py-0.5 font-mono text-sm font-semibold text-[var(--badge-text)]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{doc.badge}</span>
            </div>
            <h2 className="font-monument text-2xl font-bold text-[var(--text-primary)]">
              {doc.title}
            </h2>
            <p className="font-mono text-sm text-[var(--text-muted)]">
              {doc.updatedAt}
            </p>
          </div>

          <button
            type="button"
            aria-label={`${doc.closeLabel} (Close)`}
            onClick={onClose}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Localized In-Progress Legal Status Notice */}
        {(activeDoc === 'impressum' || activeDoc === 'datenschutz') && (
          <div className="mt-4 flex items-start gap-3 border-l-2 border-[#D4A853] bg-[#D4A853]/10 p-3.5 text-sm leading-relaxed">
            <div>
              <strong className="font-mono font-bold text-[#E6BE6A]">
                {draftNotice.heading}
              </strong>
              <p className="mt-1 text-[var(--text-secondary)]">
                {draftNotice.body}
              </p>
            </div>
          </div>
        )}

        <div className="mt-5 space-y-5">
          {doc.sections.map((sec, idx) => (
            <div key={idx} className="space-y-1.5">
              <h3 className="font-monument text-base font-bold text-[var(--brand-primary)]">
                {sec.heading}
              </h3>
              {sec.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end border-t border-[var(--border-main)] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="outline-action"
          >
            {doc.closeLabel}
          </button>
        </div>
        </div>
      </div>
    </div>
  );
}
