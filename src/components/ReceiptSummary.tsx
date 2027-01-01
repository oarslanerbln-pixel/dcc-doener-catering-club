import React from 'react';
import { ArrowUpRight, MessageCircle, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '../domain/calculator';
import { useLocale } from '../i18n';
import type {
  CalculatorInput,
  CalculatorResult,
  ExtraId,
} from '../types/catering';
import type { Locale } from '../types/i18n';

export type TaxDisplayMode = 'gross' | 'net';

export interface ReceiptSummaryProps {
  quoteId: string;
  input: CalculatorInput;
  result: CalculatorResult;
  priceMode: TaxDisplayMode;
  onChangePriceMode: (mode: TaxDisplayMode) => void;
  onOpenModal: () => void;
  onDirectWhatsApp: () => void;
}

const EXTRA_ORDER: readonly ExtraId[] = ['drinks', 'mezze', 'dessert'];

const RECEIPT_UI: Record<
  Locale,
  {
    grossToggle: string;
    netToggle: string;
    toggleAria: string;
    netUnit: string;
    totalNetLabel: string;
    grossIncludedLine: string;
    staffSeparateLine: string;
    taxDetailsSummary: string;
    reassurance: string;
  }
> = {
  de: {
    grossToggle: 'Brutto',
    netToggle: 'Netto',
    toggleAria: 'Preisanzeige Brutto oder Netto wählen',
    netUnit: 'pro Gast zzgl. 19 % MwSt.',
    totalNetLabel: 'Gesamt netto',
    grossIncludedLine: 'inkl. 19 % MwSt.',
    staffSeparateLine: 'zzgl. Servicepersonal vor Ort (nach Einsatzdauer)',
    taxDetailsSummary: 'Preisdetails & MwSt. (19 %)',
    reassurance: 'Unverbindliche Terminprüfung · Antwort in < 2 Std.',
  },
  en: {
    grossToggle: 'Gross',
    netToggle: 'Net',
    toggleAria: 'Switch between gross and net pricing',
    netUnit: 'per guest excl. 19% VAT',
    totalNetLabel: 'Total net',
    grossIncludedLine: 'incl. 19% VAT',
    staffSeparateLine: 'excl. on-site service staff (quoted by event duration)',
    taxDetailsSummary: 'Price details & 19% VAT',
    reassurance: 'Non-binding date check · Reply in < 2 hrs',
  },
  tr: {
    grossToggle: 'KDV Dahil',
    netToggle: 'Net',
    toggleAria: 'KDV dahil veya net fiyat görünümünü seçin',
    netUnit: 'kişi başı, %19 KDV hariç',
    totalNetLabel: 'Toplam net',
    grossIncludedLine: '%19 KDV dahil',
    staffSeparateLine: 'yerinde servis personeli ücreti hariçtir (süreye göre eklenir)',
    taxDetailsSummary: 'Fiyat detayı ve %19 KDV',
    reassurance: 'Bağlayıcı olmayan tarih kontrolü · 2 saat içinde yanıt',
  },
};

export function ReceiptSummary({
  quoteId,
  input,
  result,
  priceMode,
  onChangePriceMode,
  onOpenModal,
  onDirectWhatsApp,
}: ReceiptSummaryProps): React.ReactElement {
  const { locale, t } = useLocale();
  const ui = RECEIPT_UI[locale];
  const isNet = priceMode === 'net';
  const isEnterprise = result.enterprise800Plus || input.enterprise800Plus;
  const discountPct = Math.round(result.discountRate * 100);
  const activeExtras = EXTRA_ORDER.filter((id) => input.extras[id]);

  return (
    <aside
      className="wiz-summary wiz-summary-dark"
      id="rechner-summary"
      aria-label={t.receipt.title}
    >
      <div className="wiz-summary-topline">
        <div>
          <span className="wiz-summary-eyebrow">{t.receipt.eyebrow}</span>
          <span className="wiz-summary-ref">
            {t.receipt.refLabel} · {quoteId}
          </span>
        </div>

        <div
          className="wiz-tax-switch"
          role="group"
          aria-label={ui.toggleAria}
        >
          <button
            type="button"
            data-testid="tax-mode-gross"
            aria-pressed={!isNet}
            onClick={() => onChangePriceMode('gross')}
          >
            {ui.grossToggle}
          </button>
          <button
            type="button"
            data-testid="tax-mode-net"
            aria-pressed={isNet}
            onClick={() => onChangePriceMode('net')}
          >
            {ui.netToggle}
          </button>
        </div>
      </div>

      {/* Approachable Per-Guest Hero Price */}
      <div className="wiz-summary-hero" aria-live="polite">
        <div className="wiz-summary-unit-row">
          <strong className="wiz-summary-unit">
            {formatCurrency(isNet ? result.perGuestNet : result.perGuestGross, locale)}
          </strong>
          <span className="wiz-summary-unit-label">
            {isNet ? ui.netUnit : t.calculator.grossUnit}
          </span>
        </div>

        <div className="wiz-summary-total-row">
          <span>
            {isEnterprise
              ? t.calculator.estimate
              : isNet
                ? ui.totalNetLabel
                : t.receipt.totalGrossLabel}
          </span>
          <strong data-testid={isNet ? 'summary-net-hero' : 'summary-gross'}>
            {formatCurrency(isNet ? result.subtotalNet : result.totalGross, locale)}
          </strong>
        </div>

        {isNet && (
          <div className="wiz-summary-sub-gross">
            <span>{t.receipt.totalGrossLabel} ({ui.grossIncludedLine})</span>
            <strong data-testid="summary-gross">
              {formatCurrency(result.totalGross, locale)}
            </strong>
          </div>
        )}
        {input.setupId !== 'buffet' && (
          <p className="wiz-summary-sub-gross">{ui.staffSeparateLine}</p>
        )}
      </div>

      {isEnterprise && (
        <p className="wiz-summary-banner" data-testid="receipt-enterprise-banner">
          {t.receipt.enterpriseBanner}
        </p>
      )}
      {result.duoRequiresMinGuests && (
        <p className="wiz-summary-banner" data-testid="receipt-duo-notice">
          {t.receipt.duoAppliedNotice}
        </p>
      )}

      {/* Clean Selection Specs */}
      <div className="wiz-summary-specs">
        <div>
          <small>{t.receipt.guestsLabel}</small>
          <strong>
            {isEnterprise ? '800+' : result.clampedGuests}{' '}
            {t.calculator.steps.guests.guestUnitPlural} ·{' '}
            {t.calculator.steps.guests.eventTypes[input.eventType].label}
          </strong>
        </div>
        <div>
          <small>{t.receipt.meatLabel}</small>
          <strong>
            {t.calculator.steps.spits.items[input.meatId].title}
            {discountPct > 0 ? ` (−${discountPct}%)` : ''}
          </strong>
        </div>
        <div>
          <small>{t.receipt.setupLabel}</small>
          <strong>{t.calculator.steps.setups.items[input.setupId].title}</strong>
        </div>
        <div>
          <small>{t.receipt.extrasLabel}</small>
          <strong>
            {activeExtras.length
              ? activeExtras
                  .map((id) => t.calculator.steps.extras.items[id].title)
                  .join(' · ')
              : t.receipt.extrasNone}
          </strong>
        </div>
      </div>

      {/* Collapsible Tax & Line-Item Ledger (Open by default for B2B Net mode, calm & tucked for Private) */}
      <details
        key={priceMode}
        className="wiz-summary-details"
        open={isNet}
      >
        <summary>{ui.taxDetailsSummary}</summary>
        <dl className="wiz-summary-positions">
          <dt>{t.calculator.steps.spits.items[input.meatId].title}</dt>
          <dd>{formatCurrency(result.meatTotalNet, locale)}</dd>
          <dt>{t.calculator.steps.setups.items[input.setupId].title}</dt>
          <dd>{formatCurrency(result.setupTotalNet, locale)}</dd>
          <dt>{t.receipt.extrasLabel}</dt>
          <dd>{formatCurrency(result.extrasTotalNet, locale)}</dd>
          <dt className="wiz-pos-sep">{t.receipt.perGuestNetLabel}</dt>
          <dd className="wiz-pos-sep" data-testid="summary-per-guest">
            {formatCurrency(result.perGuestNet, locale)}
          </dd>
          <dt>{t.receipt.subtotalNetLabel}</dt>
          <dd data-testid="summary-net">
            {formatCurrency(result.subtotalNet, locale)}
          </dd>
          <dt>{t.receipt.vatLabel}</dt>
          <dd data-testid="summary-vat">
            {formatCurrency(result.vatAmount, locale)}
          </dd>
        </dl>
      </details>

      {/* Primary Gold-Luminous & Secondary WhatsApp CTAs */}
      <div className="wiz-summary-actions">
        <button
          type="button"
          className="wiz-cta-primary"
          data-testid="quote-open-modal"
          onClick={onOpenModal}
        >
          <span>{t.receipt.modalCta}</span>
          <ArrowUpRight size={17} />
        </button>
        <button
          type="button"
          className="wiz-cta-whatsapp"
          data-testid="quote-whatsapp"
          onClick={onDirectWhatsApp}
        >
          <MessageCircle size={15} />
          <span>{t.receipt.whatsappCta}</span>
        </button>
      </div>

      <p className="wiz-summary-reassurance">
        <ShieldCheck size={14} aria-hidden="true" />
        <span>{ui.reassurance}</span>
      </p>
    </aside>
  );
}
