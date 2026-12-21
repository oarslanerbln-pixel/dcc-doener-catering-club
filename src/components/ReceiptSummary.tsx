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
      className="wiz-summary"
      id="rechner-summary"
      aria-label={t.receipt.title}
    >
      <div className="wiz-summary-topline">
        <span className="wiz-summary-eyebrow">{t.receipt.eyebrow}</span>
        <span className="wiz-summary-ref">
          {t.receipt.refLabel} · {quoteId}
        </span>
      </div>

      {/* Approachable Per-Guest Price First */}
      <div className="wiz-summary-hero" aria-live="polite">
        <div className="wiz-summary-unit-row">
          <strong className="wiz-summary-unit">
            {formatCurrency(result.perGuestGross, locale)}
          </strong>
          <span className="wiz-summary-unit-label">
            {t.calculator.grossUnit}
          </span>
        </div>

        <div className="wiz-summary-total-row">
          <span>
            {isEnterprise ? t.calculator.estimate : t.receipt.totalGrossLabel}
          </span>
          <strong data-testid="summary-gross">
            {formatCurrency(result.totalGross, locale)}
          </strong>
        </div>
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

      {/* Selection Summary */}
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

      {/* Net / VAT Transparent Ledger */}
      <dl className="wiz-summary-ledger">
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

      <details className="wiz-summary-details">
        <summary>{t.calculator.breakdown}</summary>
        <dl className="wiz-summary-positions">
          <dt>{t.calculator.steps.spits.items[input.meatId].title}</dt>
          <dd>{formatCurrency(result.meatTotalNet, locale)}</dd>
          <dt>{t.calculator.steps.setups.items[input.setupId].title}</dt>
          <dd>{formatCurrency(result.setupTotalNet, locale)}</dd>
          <dt>{t.receipt.extrasLabel}</dt>
          <dd>{formatCurrency(result.extrasTotalNet, locale)}</dd>
        </dl>
      </details>

      {/* Primary Charcoal+Gold & Secondary Sage WhatsApp CTAs */}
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
    </aside>
  );
}
