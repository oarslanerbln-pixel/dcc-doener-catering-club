import React from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { formatCurrency } from '../domain/calculator';
import { useLocale } from '../i18n';
import type {
  CalculatorInput,
  CalculatorResult,
  ExtraId,
} from '../types/catering';

export interface ReceiptSummaryProps {
  quoteId: string;
  input: CalculatorInput;
  result: CalculatorResult;
  onOpenModal: () => void;
  onDirectWhatsApp: () => void;
}

const EXTRA_ORDER: readonly ExtraId[] = ['bread_salad', 'drinks', 'dessert'];

export function ReceiptSummary({
  quoteId,
  input,
  result,
  onOpenModal,
  onDirectWhatsApp,
}: ReceiptSummaryProps): React.ReactElement {
  const { locale, t } = useLocale();
  const isEnterprise = result.enterprise800Plus || input.enterprise800Plus;
  const discountPct = Math.round(result.discountRate * 100);
  const activeExtras = EXTRA_ORDER.filter((id) => input.extras[id]);

  return (
    <aside
      className="dcc-sticky-summary"
      id="rechner-summary"
      aria-label={t.receipt.title}
    >
      <div className="receipt-topline">
        <span className="receipt-eyebrow">{t.receipt.eyebrow}</span>
        <span className="receipt-ref">
          {t.receipt.refLabel} · {quoteId}
        </span>
      </div>

      {/* Approachable Per-Guest Price First (zero sticker shock) */}
      <div className="receipt-hero" aria-live="polite">
        <div className="receipt-per-guest-hero">
          <strong className="receipt-unit-main">
            {formatCurrency(result.perGuestGross, locale)}
          </strong>
          <span className="receipt-unit-caption">
            {t.calculator.grossUnit}
          </span>
        </div>

        <div className="receipt-total-calm">
          <span>
            {isEnterprise ? t.calculator.estimate : t.receipt.totalGrossLabel}
          </span>
          <strong data-testid="summary-gross">
            {formatCurrency(result.totalGross, locale)}
          </strong>
        </div>
      </div>

      {isEnterprise && (
        <p className="receipt-banner" data-testid="receipt-enterprise-banner">
          {t.receipt.enterpriseBanner}
        </p>
      )}
      {result.duoRequiresMinGuests && (
        <p className="receipt-banner" data-testid="receipt-duo-notice">
          {t.receipt.duoAppliedNotice}
        </p>
      )}

      {/* Clean Selection Spec Grid */}
      <div className="receipt-specs">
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

      {/* Calm Transparent Net / VAT Ledger */}
      <dl className="receipt-ledger">
        <div>
          <dt>{t.receipt.perGuestNetLabel}</dt>
          <dd data-testid="summary-per-guest">
            {formatCurrency(result.perGuestNet, locale)}
          </dd>
        </div>
        <div>
          <dt>{t.receipt.subtotalNetLabel}</dt>
          <dd data-testid="summary-net">
            {formatCurrency(result.subtotalNet, locale)}
          </dd>
        </div>
        <div>
          <dt>{t.receipt.vatLabel}</dt>
          <dd data-testid="summary-vat">
            {formatCurrency(result.vatAmount, locale)}
          </dd>
        </div>
      </dl>

      {/* Expandable Position Breakdown */}
      <details className="receipt-details">
        <summary>{t.calculator.breakdown}</summary>
        <dl className="receipt-positions">
          <dt>{t.calculator.steps.spits.items[input.meatId].title}</dt>
          <dd>{formatCurrency(result.meatTotalNet, locale)}</dd>
          <dt>{t.calculator.steps.setups.items[input.setupId].title}</dt>
          <dd>{formatCurrency(result.setupTotalNet, locale)}</dd>
          <dt>{t.receipt.extrasLabel}</dt>
          <dd>{formatCurrency(result.extrasTotalNet, locale)}</dd>
        </dl>
      </details>

      {/* Action Buttons */}
      <div className="receipt-actions">
        <button
          type="button"
          className="receipt-cta-primary"
          data-testid="quote-open-modal"
          onClick={onOpenModal}
        >
          <span>{t.receipt.modalCta}</span>
          <ArrowUpRight size={17} />
        </button>
        <button
          type="button"
          className="receipt-cta-whatsapp"
          data-testid="quote-whatsapp"
          onClick={onDirectWhatsApp}
        >
          <MessageCircle size={15} />
          <span>{t.receipt.whatsappCta}</span>
        </button>
      </div>
    </aside>
  );
}
