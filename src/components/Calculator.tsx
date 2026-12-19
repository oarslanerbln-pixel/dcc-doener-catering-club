import React, { useEffect, useState } from 'react';
import {
  EXTRAS_CATALOG,
  MEAT_CATALOG,
  SETUP_CATALOG,
} from '../data/catalog';
import {
  calculateCateringQuote,
  formatCurrency,
  getDiscountRate,
  MAX_GUESTS,
  MIN_GUESTS,
  roundHalfUp2,
  sanitizeGuestCount,
} from '../domain/calculator';
import { useLocale } from '../i18n';
import type {
  CalculatorInput,
  CalculatorResult,
  EventType,
  ExtraId,
  SetupId,
} from '../types/catering';
import { ReceiptSummary } from './ReceiptSummary';
import { SmartPicture } from './SmartPicture';

export interface CalculatorProps {
  quoteId: string;
  input: CalculatorInput;
  result: CalculatorResult;
  onChangeInput: React.Dispatch<React.SetStateAction<CalculatorInput>>;
  onOpenModal: () => void;
  onDirectWhatsApp: () => void;
}

const EVENT_TYPES: readonly EventType[] = ['corporate', 'private', 'festival'];
const QUICK_GUESTS: readonly number[] = [30, 60, 100, 200, 400];

const PRESET_MENUS = [
  {
    id: 'buffet',
    meatId: 'kalb',
    setupId: 'buffet',
    extras: { bread_salad: false, drinks: false, dessert: false },
  },
  {
    id: 'live',
    meatId: 'scheiben',
    setupId: 'station',
    extras: { bread_salad: true, drinks: true, dessert: false },
  },
  {
    id: 'seitan',
    meatId: 'vegan',
    setupId: 'buffet',
    extras: { bread_salad: true, drinks: false, dessert: false },
  },
] as const;

export function Calculator({
  quoteId,
  input,
  result,
  onChangeInput,
  onOpenModal,
  onDirectWhatsApp,
}: CalculatorProps): React.ReactElement {
  const { locale, t } = useLocale();
  const { guests, spits, setups, extras } = t.calculator.steps;
  const [rawGuests, setRawGuests] = useState(String(input.guests));
  const [notice, setNotice] = useState<
    'clampedMinNotice' | 'clampedMaxNotice' | null
  >(null);

  useEffect(() => {
    setRawGuests(String(input.guests));
  }, [input.guests]);

  function updateGuests(value: string | number) {
    const next = sanitizeGuestCount(value, input.guests);
    const enterprise = next.reason === 'above_max';
    setNotice(
      enterprise
        ? 'clampedMaxNotice'
        : next.reason === 'below_min'
          ? 'clampedMinNotice'
          : null
    );
    setRawGuests(String(next.value));
    onChangeInput((prev) => ({
      ...prev,
      guests: next.value,
      enterprise800Plus: enterprise,
    }));
  }

  function editGuests(value: string) {
    setRawGuests(value);
    if (
      /^\d+$/.test(value) &&
      Number(value) >= MIN_GUESTS &&
      Number(value) <= MAX_GUESTS
    ) {
      updateGuests(value);
    }
  }

  const handleSelectEvent = (ev: EventType) => {
    onChangeInput((prev) => ({ ...prev, eventType: ev }));
  };

  const handleSelectSetup = (setupId: SetupId) => {
    onChangeInput((prev) => ({ ...prev, setupId }));
  };

  const handleToggleExtra = (extraId: ExtraId) => {
    onChangeInput((prev) => ({
      ...prev,
      extras: {
        ...prev.extras,
        [extraId]: !prev.extras[extraId],
      },
    }));
  };

  const copy = t.calculator;
  const discountPct = Math.round(result.discountRate * 100);

  return (
    <section id="rechner" className="shell">
      {/* Compact Header + Quick-Select Packages */}
      <div className="calc-header">
        <div className="calc-heading">
          <p className="calc-eyebrow">{copy.eyebrow}</p>
          <h2>{copy.title}</h2>
          <p className="calc-subtitle">{copy.subtitle}</p>
        </div>

        <fieldset className="calc-presets" aria-label={copy.menus}>
          <legend className="calc-presets-label">{copy.menus}</legend>
          <div className="calc-presets-row">
            {PRESET_MENUS.map(({ id, meatId, setupId, extras: presetExtras }) => {
              const menu = { meatId, setupId, extras: presetExtras };
              const price = calculateCateringQuote({ ...input, ...menu });
              const selected =
                input.meatId === meatId &&
                input.setupId === setupId &&
                EXTRAS_CATALOG.every(
                  (extra) => input.extras[extra.id] === presetExtras[extra.id]
                );
              return (
                <button
                  key={id}
                  type="button"
                  data-testid={'menu-' + id}
                  aria-pressed={selected}
                  className="dcc-lux-card calc-preset-chip"
                  onClick={() => onChangeInput((prev) => ({ ...prev, ...menu }))}
                >
                  <span className="calc-preset-title">{copy[id]}</span>
                  <span className="calc-preset-price">
                    {formatCurrency(price.perGuestGross, locale)}
                    <small>{spits.perGuestSuffix}</small>
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="dcc-configurator-grid">
        <div className="calc-board" id="custom-menu">
          {/* Mobile & Tablet Sticky Per-Guest Mini-Bar */}
          <div className="mini-total" data-testid="mobile-calculator-sticky-bar">
            <a href="#rechner-summary">
              <strong>
                {formatCurrency(result.perGuestGross, locale)}{' '}
                <span>{spits.perGuestSuffix}</span>
              </strong>
              <small>
                {copy.grossTotal}: {formatCurrency(result.totalGross, locale)} ↓
              </small>
            </a>
            <button type="button" className="outline-action" onClick={onOpenModal}>
              {t.receipt.modalCta}
            </button>
          </div>

          {/* STEP 01: Guests (with 1-tap quick pills) & Event Type */}
          <fieldset className="calc-panel calc-panel-guests">
            <div className="calc-step-head">
              <legend className="calc-step-title">
                <em>01</em> {guests.title}
              </legend>
              <div className="calc-guest-badges">
                <span
                  className="calc-discount-pill"
                  data-testid="active-discount-badge"
                >
                  {discountPct
                    ? `${guests.activeDiscountPrefix} ${discountPct}%`
                    : guests.tiers.tier5}
                </span>
                <button
                  type="button"
                  className="calc-enterprise-btn"
                  data-testid="enterprise-800-plus"
                  aria-pressed={input.enterprise800Plus}
                  onClick={() =>
                    updateGuests(
                      input.enterprise800Plus ? MAX_GUESTS : MAX_GUESTS + 1
                    )
                  }
                >
                  {guests.enterpriseToggle}
                </button>
              </div>
            </div>

            <div className="calc-top-split">
              <div className="calc-guests-col">
                <div className="guest-controls">
                  <button
                    type="button"
                    data-testid="guest-minus"
                    aria-label={guests.decreaseAria}
                    onClick={() => updateGuests(input.guests - 10)}
                  >
                    −
                  </button>
                  <input
                    inputMode="numeric"
                    data-testid="guest-input"
                    aria-label={guests.inputLabel}
                    value={rawGuests}
                    onChange={(event) => editGuests(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') event.currentTarget.blur();
                    }}
                    onBlur={() => {
                      if (rawGuests !== String(input.guests)) {
                        updateGuests(rawGuests);
                      }
                    }}
                  />
                  <button
                    type="button"
                    data-testid="guest-plus"
                    aria-label={guests.increaseAria}
                    onClick={() => updateGuests(input.guests + 10)}
                  >
                    +
                  </button>
                  <input
                    type="range"
                    min={MIN_GUESTS}
                    max={MAX_GUESTS}
                    value={input.guests}
                    aria-label={guests.sliderAria}
                    data-testid="guest-slider"
                    onChange={(event) => updateGuests(event.target.value)}
                  />
                </div>

                {/* 1-Tap Quick Guest Pills for effortless Tablet/Mobile/Mouse input */}
                <div className="calc-quick-guests" aria-label={guests.inputLabel}>
                  {QUICK_GUESTS.map((n) => (
                    <button
                      key={n}
                      type="button"
                      className="calc-quick-pill"
                      aria-pressed={!input.enterprise800Plus && input.guests === n}
                      onClick={() => updateGuests(n)}
                    >
                      {n} {guests.guestUnitPlural}
                    </button>
                  ))}
                </div>
                {notice && (
                  <p className="calc-status-note" role="status">
                    {guests[notice]}
                  </p>
                )}
              </div>

              <div className="calc-events-col">
                <span className="calc-sub-label">{guests.eventTypeLabel}</span>
                <div className="event-types">
                  {EVENT_TYPES.map((id) => (
                    <button
                      key={id}
                      type="button"
                      data-testid={'event-type-' + id}
                      aria-pressed={input.eventType === id}
                      onClick={() => handleSelectEvent(id)}
                    >
                      {guests.eventTypes[id].label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </fieldset>

          {/* STEP 02: Döner Varieties & Service Setup */}
          <fieldset className="calc-panel">
            <div className="calc-step-head">
              <legend className="calc-step-title">
                <em>02</em> {spits.title}
              </legend>
              <span className="calc-tax-hint">{copy.taxNote}</span>
            </div>
            {result.duoRequiresMinGuests && (
              <p className="calc-duo-warning" data-testid="duo-min-warning">
                {spits.duoFloorWarning}
              </p>
            )}
            <div className="calc-grid-spits">
              {MEAT_CATALOG.map((meat) => {
                const price = roundHalfUp2(
                  meat.pricePerGuest *
                    (1 - getDiscountRate(Math.max(input.guests, meat.minGuests)))
                );
                return (
                  <ChoiceTile
                    key={meat.id}
                    testId={'meat-' + meat.id}
                    image={meat.image}
                    title={spits.items[meat.id].title}
                    detail={
                      meat.id === 'duo'
                        ? spits.duoMinBadge
                        : spits.items[meat.id].dietaryTag
                    }
                    price={formatCurrency(price, locale)}
                    suffix={spits.perGuestSuffix}
                    selected={input.meatId === meat.id}
                    onSelect={() =>
                      onChangeInput((prev) => ({ ...prev, meatId: meat.id }))
                    }
                  />
                );
              })}
            </div>

            <div className="calc-divider-head">
              <span className="calc-sub-label">{setups.title}</span>
              <span className="calc-tax-hint">{setups.flatFeeLabel}</span>
            </div>
            <div className="calc-grid-three">
              {SETUP_CATALOG.map((setup) => (
                <ChoiceTile
                  key={setup.id}
                  testId={'setup-' + setup.id}
                  image={setup.image}
                  title={setups.items[setup.id].title}
                  detail={setups.items[setup.id].badge}
                  price={formatCurrency(setup.flatFeeNet, locale)}
                  selected={input.setupId === setup.id}
                  onSelect={() => handleSelectSetup(setup.id)}
                />
              ))}
            </div>
          </fieldset>

          {/* STEP 03: Optional Extras */}
          <fieldset className="calc-panel">
            <div className="calc-step-head">
              <legend className="calc-step-title">
                <em>03</em> {extras.title}
              </legend>
              <span className="calc-tax-hint">{extras.perGuestSuffix}</span>
            </div>
            <div className="calc-grid-three">
              {EXTRAS_CATALOG.map((extra) => (
                <ChoiceTile
                  key={extra.id}
                  testId={'extra-' + extra.id}
                  title={extras.items[extra.id].title}
                  detail={
                    input.extras[extra.id]
                      ? extras.activeLabel
                      : extras.inactiveLabel
                  }
                  price={`+${formatCurrency(extra.pricePerGuest, locale)}`}
                  suffix={spits.perGuestSuffix}
                  selected={input.extras[extra.id]}
                  onSelect={() => handleToggleExtra(extra.id)}
                  compact
                />
              ))}
            </div>
          </fieldset>
        </div>

        <ReceiptSummary
          quoteId={quoteId}
          input={input}
          result={result}
          onOpenModal={onOpenModal}
          onDirectWhatsApp={onDirectWhatsApp}
        />
      </div>
    </section>
  );
}

interface ChoiceTileProps {
  testId: string;
  image?: string;
  title: string;
  detail: string;
  price: string;
  suffix?: string;
  selected: boolean;
  compact?: boolean;
  onSelect: () => void;
}

function ChoiceTile({
  testId,
  image,
  title,
  detail,
  price,
  suffix,
  selected,
  compact = false,
  onSelect,
}: ChoiceTileProps) {
  return (
    <button
      type="button"
      className={`dcc-lux-card choice-tile${compact ? ' choice-tile-compact' : ''}`}
      data-testid={testId}
      aria-pressed={selected}
      onClick={onSelect}
    >
      {image && (
        <SmartPicture
          src={image}
          alt=""
          loading="lazy"
          className="choice-thumb"
        />
      )}
      <span className="choice-copy">
        <strong className="choice-title">{title}</strong>
        <small className="choice-detail">{detail}</small>
      </span>
      <span className="choice-meta">
        <strong className="choice-price">{price}</strong>
        {suffix && <small className="choice-suffix">{suffix}</small>}
      </span>
      <i className="choice-check" aria-hidden="true">
        {selected ? '✓' : ''}
      </i>
    </button>
  );
}
