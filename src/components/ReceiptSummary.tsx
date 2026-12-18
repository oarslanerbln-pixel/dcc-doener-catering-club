import React from 'react';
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
    <aside className="dcc-sticky-summary" id="rechner-summary" aria-label={t.receipt.title}>
      <h3>{t.receipt.title}</h3>
      <small>{t.receipt.eyebrow} · {quoteId}</small>
      {isEnterprise && <p data-testid="receipt-enterprise-banner">{t.receipt.enterpriseBanner}</p>}
      {result.duoRequiresMinGuests && <p data-testid="receipt-duo-notice">{t.receipt.duoAppliedNotice}</p>}
      <dl>
        <dt>{t.calculator.steps.guests.eventTypes[input.eventType].label}</dt>
        <dd>{isEnterprise ? '800+' : result.effectiveGuests} {t.calculator.steps.guests.guestUnitPlural}</dd>
        <dt>{t.calculator.steps.spits.items[input.meatId].title}
          {discountPct > 0 && <small> −{discountPct}%</small>}
        </dt>
        <dd>{formatCurrency(result.meatTotalNet, locale)}</dd>
        <dt>{t.calculator.steps.setups.items[input.setupId].title}</dt>
        <dd>{formatCurrency(result.setupTotalNet, locale)}</dd>
        <dt>{t.receipt.extrasLabel}
          <small>{activeExtras.map(id => t.calculator.steps.extras.items[id].title).join(', ')}</small>
        </dt>
        <dd>{formatCurrency(result.extrasTotalNet, locale)}</dd>
      </dl>
      <dl>
        <dt>{t.receipt.perGuestNetLabel}</dt>
        <dd data-testid="summary-per-guest">{formatCurrency(result.perGuestNet, locale)}</dd>
        <dt>{t.receipt.perGuestGrossLabel}</dt>
        <dd>{formatCurrency(result.perGuestGross, locale)}</dd>
        <dt>{t.receipt.subtotalNetLabel}</dt>
        <dd data-testid="summary-net">{formatCurrency(result.subtotalNet, locale)}</dd>
        <dt>{t.receipt.vatLabel}</dt>
        <dd data-testid="summary-vat">{formatCurrency(result.vatAmount, locale)}</dd>
      </dl>
      <div className="total" aria-live="polite">
        {t.receipt.totalGrossLabel}
        <strong data-testid="summary-gross">{formatCurrency(result.totalGross, locale)}</strong>
      </div>
      <button className="outline-action" data-testid="quote-open-modal" onClick={onOpenModal}>{t.receipt.modalCta}</button>
      <button data-testid="quote-whatsapp" onClick={onDirectWhatsApp}>{t.receipt.whatsappCta}</button>
    </aside>
  );
}
