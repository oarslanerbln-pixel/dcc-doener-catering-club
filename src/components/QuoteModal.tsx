import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Printer,
  Sparkles,
  X,
} from 'lucide-react';
import { BRAND_METADATA } from '../data/catalog';
import {
  buildQuoteText,
  buildWhatsAppUrl,
  formatCurrency,
  validateQuoteContact,
} from '../domain/calculator';
import { useLocale } from '../i18n';
import type {
  CalculatorInput,
  CalculatorResult,
  ExtraId,
  QuoteBuildLabels,
  QuoteContactField,
  QuoteContactInput,
  ValidationErrorKey,
} from '../types/catering';

export interface QuoteModalProps {
  isOpen: boolean;
  quoteId: string;
  input: CalculatorInput;
  result: CalculatorResult;
  onClose: () => void;
}

const EXTRA_KEYS: readonly ExtraId[] = ['bread_salad', 'drinks', 'dessert'];

const EMAIL_ACTION_LABEL = {
  de: 'Per E-Mail senden',
  en: 'Send via Email',
  tr: 'E-posta ile Gönder',
} as const;

function getTodayIso(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

const INPUT_CLASS =
  'w-full bg-[#141816] border border-[var(--border-strong)] px-3.5 py-2.5 text-base text-[var(--text-primary)] transition-colors duration-200 focus:border-[var(--brand-primary)] focus:bg-[#191F1D] focus:outline-none aria-[invalid=true]:border-[var(--status-error)]';

export function QuoteModal({
  isOpen,
  quoteId,
  input,
  result,
  onClose,
}: QuoteModalProps): React.ReactElement | null {
  const { locale, t } = useLocale();
  const dialog = useRef<HTMLDivElement>(null);
  const [contact, setContact] = useState<QuoteContactInput>({
    name: '',
    company: '',
    email: '',
    phone: '',
    eventDate: '',
    vatId: '',
    notes: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<QuoteContactField, ValidationErrorKey>>
  >({});
  const [manualCopy, setManualCopy] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setErrors({});
      setCopied(false);
      setManualCopy(false);
      return;
    }

    const opener = document.activeElement;
    dialog.current?.focus({ preventScroll: true });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab' && dialog.current) {
        const controls = Array.from(dialog.current.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), textarea, select, a[href], summary')).filter(el => el.getClientRects().length);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isEnterprise = result.enterprise800Plus || input.enterprise800Plus;

  const labels: QuoteBuildLabels = {
    meatName: t.calculator.steps.spits.items[input.meatId].title,
    setupName: t.calculator.steps.setups.items[input.setupId].title,
    extraNames: EXTRA_KEYS.filter((k) => input.extras[k]).map(
      (k) => t.calculator.steps.extras.items[k].title
    ),
    eventTypeName: t.calculator.steps.guests.eventTypes[input.eventType].label,
    enterpriseLabel: t.quoteModal.enterpriseBadge,
    quoteTitle: t.quoteTemplates.header,
    billingNote: t.receipt.duoAppliedNotice,
    guestsLabel: t.quoteTemplates.guestsLine,
    spitLabel: t.quoteTemplates.spitLine,
    setupLabel: t.quoteTemplates.setupLine,
    extrasLabel: t.quoteTemplates.extrasLine,
    noneLabel: t.quoteTemplates.noExtras,
    netLabel: t.quoteTemplates.subtotalNetLine,
    vatLabel: t.quoteTemplates.vatLine,
    grossLabel: t.quoteTemplates.totalGrossLine,
    perGuestLabel: t.quoteTemplates.perGuestNetLine,
    discountLabel: t.quoteTemplates.discountLine,
    contactHeading: t.quoteTemplates.contactHeader,
    nameLabel: t.quoteTemplates.nameLine,
    companyLabel: t.quoteTemplates.companyLine,
    emailLabel: t.quoteTemplates.emailLine,
    phoneLabel: t.quoteTemplates.phoneLine,
    dateLabel: t.quoteTemplates.eventDateLine,
    vatIdLabel: t.quoteTemplates.ustIdLine,
    notesLabel: t.quoteTemplates.notesLine,
    footerNote: t.quoteTemplates.closingLine,
  };

  const assembleQuoteText = (): string =>
    buildQuoteText({
      quoteId,
      locale,
      input,
      result,
      labels,
      contact,
    });

  const handleFieldChange = (field: keyof QuoteContactInput, value: string) => {
    setContact((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as QuoteContactField];
        return next;
      });
    }
  };

  function validateFields() {
    const validation = validateQuoteContact(contact, getTodayIso());
    if (!validation.valid) {
      setErrors(validation.errors);
      requestAnimationFrame(() => {
        document
          .querySelector<HTMLInputElement>('[role="dialog"] input[aria-invalid="true"]')
          ?.focus();
      });
      return false;
    }
    setErrors({});
    return true;
  }

  const handleWhatsAppSubmit = () => {
    if (!validateFields()) return;
    const text = assembleQuoteText();
    const waUrl = buildWhatsAppUrl(text);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleEmailSubmit = () => {
    if (!validateFields()) return;
    const text = assembleQuoteText();
    const subject = `${t.quoteTemplates.header} (${quoteId})`;
    const mailtoUrl = `mailto:${BRAND_METADATA.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    window.location.href = mailtoUrl;
  };

  const handleCopyQuote = async () => {
    const text = assembleQuoteText();
    try {
      setManualCopy(false);
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      setManualCopy(true);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        ref={dialog}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={t.quoteModal.title}
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--bg-card)',
          color: 'var(--text-primary)',
        }}
        className="relative my-auto w-full max-w-2xl border border-[var(--border-strong)] shadow-2xl max-h-[92vh] overflow-y-auto"
      >
        <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-white/80 to-transparent shadow-[0_0_16px_rgba(255,255,255,0.45)]" />
        <div className="p-5 sm:p-7">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-main)] pb-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-sm text-[#D4A853]">
                  {t.quoteModal.eyebrow} · {quoteId}
                </span>
                {isEnterprise && (
                  <span className="inline-flex items-center gap-1 bg-[var(--badge-bg)] px-2 py-0.5 font-mono text-sm font-bold text-[var(--badge-text)]">
                    <Sparkles className="h-3 w-3" />
                    {t.quoteModal.enterpriseBadge}
                  </span>
                )}
              </div>
              <h2 className="font-monument text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {t.quoteModal.title}
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                {t.quoteModal.subtitle}
              </p>
            </div>

            <button
              type="button"
              aria-label={t.quoteModal.closeAria}
              onClick={onClose}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--brand-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Calm Per-Guest-First Summary Strip */}
          <div className="my-4 border border-[var(--border-main)] bg-[#0A0C0B] p-3.5 space-y-1.5 text-sm text-neutral-300">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <strong className="font-monument text-xl font-extrabold text-white">
                  {formatCurrency(result.perGuestGross, locale)}
                </strong>
                <span className="font-mono text-sm text-[#73E8BA]">
                  {t.calculator.grossUnit}
                </span>
              </div>
              <span className="font-mono text-sm text-[var(--brand-hover)]">
                {isEnterprise ? t.calculator.estimate : t.calculator.grossTotal}:{' '}
                <strong>{formatCurrency(result.totalGross, locale)}</strong>
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              {isEnterprise ? '800+' : result.clampedGuests}{' '}
              {t.calculator.steps.guests.guestUnitPlural} ·{' '}
              {t.calculator.steps.spits.items[input.meatId].title} ·{' '}
              {t.calculator.steps.setups.items[input.setupId].title}
              {labels.extraNames.length > 0 ? ` · ${labels.extraNames.join(' · ')}` : ''}
            </p>
            {result.duoRequiresMinGuests && (
              <p className="text-sm text-[#D4A853]">{t.receipt.duoAppliedNotice}</p>
            )}
          </div>

          {/* Form Error Banner */}
          {hasErrors && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 bg-[var(--status-error-bg)] shadow-[inset_3px_0_0_0_var(--status-error)] p-3 text-sm font-semibold text-[var(--text-primary)]"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-[var(--status-error)]" />
              <span>{t.quoteModal.errors.formBanner}</span>
            </div>
          )}

          {/* Contact Form Fields */}
          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="dcc-quote-name"
                className="block text-sm font-semibold text-[var(--text-primary)] mb-1"
              >
                {t.quoteModal.fields.name.label} *
              </label>
              <input
                id="dcc-quote-name"
                aria-invalid={Boolean(errors.name)}
                data-testid="quote-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder={t.quoteModal.fields.name.placeholder}
                value={contact.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                className={INPUT_CLASS}
              />
              {errors.name && (
                <p data-testid="error-name" className="mt-1 text-sm text-[var(--status-error)]">
                  {t.quoteModal.errors[errors.name]}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="dcc-quote-email"
                className="block text-sm font-semibold text-[var(--text-primary)] mb-1"
              >
                {t.quoteModal.fields.email.label} *
              </label>
              <input
                id="dcc-quote-email"
                aria-invalid={Boolean(errors.email)}
                data-testid="quote-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={t.quoteModal.fields.email.placeholder}
                value={contact.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                className={INPUT_CLASS}
              />
              {errors.email && (
                <p data-testid="error-email" className="mt-1 text-sm text-[var(--status-error)]">
                  {t.quoteModal.errors[errors.email]}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="dcc-quote-phone"
                className="block text-sm font-semibold text-[var(--text-primary)] mb-1"
              >
                {t.quoteModal.fields.phone.label} *
              </label>
              <input
                id="dcc-quote-phone"
                aria-invalid={Boolean(errors.phone)}
                data-testid="quote-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder={t.quoteModal.fields.phone.placeholder}
                value={contact.phone}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
                className={INPUT_CLASS}
              />
              {errors.phone && (
                <p data-testid="error-phone" className="mt-1 text-sm text-[var(--status-error)]">
                  {t.quoteModal.errors[errors.phone]}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="dcc-quote-date"
                className="block text-sm font-semibold text-[var(--text-primary)] mb-1"
              >
                {t.quoteModal.fields.eventDate.label} *
              </label>
              <input
                id="dcc-quote-date"
                aria-invalid={Boolean(errors.eventDate)}
                data-testid="quote-date"
                name="date"
                type="date"
                min={getTodayIso()}
                value={contact.eventDate}
                onChange={(e) => handleFieldChange('eventDate', e.target.value)}
                className={INPUT_CLASS}
              />
              {errors.eventDate && (
                <p data-testid="error-date" className="mt-1 text-sm text-[var(--status-error)]">
                  {t.quoteModal.errors[errors.eventDate]}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="dcc-quote-notes"
                className="block text-sm font-semibold text-[var(--text-primary)] mb-1"
              >
                {t.quoteModal.fields.notes.label}
              </label>
              <textarea
                id="dcc-quote-notes"
                data-testid="quote-notes"
                name="notes"
                rows={2}
                placeholder={t.quoteModal.fields.notes.placeholder}
                value={contact.notes ?? ''}
                onChange={(e) => handleFieldChange('notes', e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <details
            className="my-3 text-sm text-neutral-300"
            open={input.eventType === 'corporate' || Boolean(errors.vatId)}
          >
            <summary className="cursor-pointer py-2 text-sm font-mono text-[var(--text-muted)] hover:text-white">
              {t.calculator.business}
            </summary>
            <div className="grid gap-3 pt-1 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="dcc-quote-company"
                  className="block text-sm font-semibold text-[var(--text-primary)] mb-1"
                >
                  {t.quoteModal.fields.company.label}
                </label>
                <input
                  id="dcc-quote-company"
                  data-testid="quote-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder={t.quoteModal.fields.company.placeholder}
                  value={contact.company ?? ''}
                  onChange={(e) => handleFieldChange('company', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label
                  htmlFor="dcc-quote-vat"
                  className="block text-sm font-semibold text-[var(--text-primary)] mb-1"
                >
                  {t.quoteModal.fields.vatId.label}
                </label>
                <input
                  id="dcc-quote-vat"
                  aria-invalid={Boolean(errors.vatId)}
                  data-testid="quote-vat-id"
                  name="vatId"
                  type="text"
                  placeholder={t.quoteModal.fields.vatId.placeholder}
                  value={contact.vatId ?? ''}
                  onChange={(e) => handleFieldChange('vatId', e.target.value)}
                  className={INPUT_CLASS}
                />
                {errors.vatId && (
                  <p data-testid="error-vat" className="mt-1 text-sm text-[var(--status-error)]">
                    {t.quoteModal.errors[errors.vatId]}
                  </p>
                )}
              </div>
            </div>
          </details>

          {/* Clear 2-Tier Action Hierarchy */}
          <div className="mt-5 space-y-3 border-t border-[var(--border-main)] pt-4">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                data-testid="modal-whatsapp"
                onClick={handleWhatsAppSubmit}
                className="dcc-btn-primary w-full"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.quoteModal.actions.whatsapp}</span>
              </button>

              <button
                type="button"
                data-testid="modal-email"
                onClick={handleEmailSubmit}
                className="outline-action min-h-[44px]"
              >
                <Mail className="h-4 w-4" />
                <span>{EMAIL_ACTION_LABEL[locale]}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--text-muted)]">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  data-testid="modal-copy"
                  onClick={handleCopyQuote}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#2BC48A]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? t.quoteModal.actions.copied : t.quoteModal.actions.copy}</span>
                </button>
                <button
                  type="button"
                  data-testid="modal-print"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>{t.quoteModal.actions.print}</span>
                </button>
              </div>
              <span className="text-sm">{t.quoteModal.privacyHint}</span>
            </div>
          </div>

          {manualCopy && (
            <textarea
              readOnly
              autoFocus
              rows={6}
              className="mt-3 w-full bg-[#141816] border border-[var(--border-strong)] p-2 text-sm text-white"
              aria-label={t.quoteModal.actions.copy}
              onFocus={(e) => e.currentTarget.select()}
              value={assembleQuoteText()}
            />
          )}
        </div>
      </div>
    </div>
  );
}
