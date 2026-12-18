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

const menus = [
  { id: 'buffet', meatId: 'chicken', setupId: 'buffet',
    extras: { bread_salad: false, drinks: false, dessert: false } },
  { id: 'live', meatId: 'scheiben', setupId: 'station',
    extras: { bread_salad: true, drinks: true, dessert: false } },
  { id: 'seitan', meatId: 'vegan', setupId: 'buffet',
    extras: { bread_salad: true, drinks: false, dessert: false } },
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
  const [notice, setNotice] = useState<'clampedMinNotice' | 'clampedMaxNotice' | null>(null);

  useEffect(() => {
    setRawGuests(String(input.guests));
  }, [input.guests]);

  function updateGuests(value: string | number) {
    const next = sanitizeGuestCount(value, input.guests);
    const enterprise = next.reason === 'above_max';
    setNotice(enterprise ? 'clampedMaxNotice' : next.reason === 'below_min' ? 'clampedMinNotice' : null);
    setRawGuests(String(next.value));
    onChangeInput(prev => ({ ...prev, guests: next.value, enterprise800Plus: enterprise }));
  }

  function editGuests(value: string) {
    setRawGuests(value);
    if (/^\d+$/.test(value) && Number(value) >= MIN_GUESTS && Number(value) <= MAX_GUESTS) {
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
      <h2>{t.calculator.title}</h2>
      <p>{t.calculator.subtitle}</p>
      <div className="dcc-configurator-grid">
        <div className="options">
          <div className="mini-total" data-testid="mobile-calculator-sticky-bar">
            <a href="#rechner-summary">
              <strong>{formatCurrency(result.totalGross, locale)} ↓</strong>
              <small>{result.enterprise800Plus ? copy.estimate : copy.grossTotal}</small>
            </a>
            <button className="outline-action" onClick={onOpenModal}>{t.receipt.modalCta}</button>
          </div>
          <fieldset>
            <legend>{guests.title}</legend>
            <div className="guest-controls">
              <button data-testid="guest-minus" aria-label={guests.decreaseAria}
                onClick={() => updateGuests(input.guests - 10)}>−</button>
              <input inputMode="numeric" data-testid="guest-input" aria-label={guests.inputLabel}
                value={rawGuests} onChange={event => editGuests(event.target.value)}
                onKeyDown={event => { if (event.key === 'Enter') event.currentTarget.blur(); }}
                onBlur={() => {
                  if (rawGuests !== String(input.guests)) updateGuests(rawGuests);
                }}/>
              <button data-testid="guest-plus" aria-label={guests.increaseAria}
                onClick={() => updateGuests(input.guests + 10)}>+</button>
              <input type="range" min={MIN_GUESTS} max={MAX_GUESTS} value={input.guests}
                aria-label={guests.sliderAria} data-testid="guest-slider"
                onChange={event => updateGuests(event.target.value)}/>
            </div>
            <div className="guest-hints">
              <button data-testid="enterprise-800-plus" aria-pressed={input.enterprise800Plus}
                onClick={() => updateGuests(input.enterprise800Plus ? MAX_GUESTS : MAX_GUESTS + 1)}>
                {guests.enterpriseToggle}
              </button>
              <span data-testid="active-discount-badge">
                {discountPct ? guests.activeDiscountPrefix + ' ' + discountPct + '%' : guests.tiers.tier5}
              </span>
            </div>
            {notice && <p role="status">{guests[notice]}</p>}
            <div className="event-types">
              {EVENT_TYPES.map(id => (
                <button key={id} data-testid={'event-type-' + id} aria-pressed={input.eventType === id}
                  onClick={() => handleSelectEvent(id)}>{guests.eventTypes[id].label}</button>
              ))}
            </div>
          </fieldset>
          <fieldset className="menu-list">
            <legend>{copy.menus}</legend>
            {menus.map(({ id, meatId, setupId, extras }) => {
              const menu = { meatId, setupId, extras };
              const price = calculateCateringQuote({ ...input, ...menu });
              const selected = input.meatId === meatId && input.setupId === setupId &&
                EXTRAS_CATALOG.every(extra => input.extras[extra.id] === extras[extra.id]);
              return (
                <Choice key={id} testId={'menu-' + id} selected={selected}
                  image={MEAT_CATALOG.find(item => item.id === meatId)?.image}
                  title={copy[id]} detail={copy[`${id}Detail`]}
                  price={formatCurrency(price.perGuestGross, locale)} suffix={copy.grossUnit}
                  onSelect={() => onChangeInput(prev => ({ ...prev, ...menu }))} />
              );
            })}
          </fieldset>
          <div id="custom-menu">
            <h3>{copy.customize}</h3>
            <p>{copy.taxNote}</p>
          </div>
          <fieldset>
            <legend>{spits.title}</legend>
            {result.duoRequiresMinGuests && <p data-testid="duo-min-warning">{spits.duoFloorWarning}</p>}
            {MEAT_CATALOG.map(meat => {
              const price = roundHalfUp2(meat.pricePerGuest * (1 - getDiscountRate(Math.max(input.guests, meat.minGuests))));
              return (
                <Choice key={meat.id} testId={'meat-' + meat.id} image={meat.image}
                  title={spits.items[meat.id].title}
                  detail={meat.id === 'duo' ? copy.minimum : spits.items[meat.id].dietaryTag}
                  price={formatCurrency(price, locale)} suffix={spits.perGuestSuffix}
                  selected={input.meatId === meat.id} onSelect={() => onChangeInput(prev => ({ ...prev, meatId: meat.id }))}/>
              );
            })}
          </fieldset>
          <fieldset>
            <legend>{setups.title}</legend>
            {SETUP_CATALOG.map(setup => (
              <Choice key={setup.id} testId={'setup-' + setup.id} image={setup.image}
                title={setups.items[setup.id].title} detail={setups.items[setup.id].badge}
                price={formatCurrency(setup.flatFeeNet, locale)} suffix={setups.flatFeeLabel}
                selected={input.setupId === setup.id} onSelect={() => handleSelectSetup(setup.id)}/>
            ))}
          </fieldset>
          <fieldset>
            <legend>{extras.title}</legend>
            {EXTRAS_CATALOG.map(extra => (
              <Choice key={extra.id} testId={'extra-' + extra.id}
                title={extras.items[extra.id].title} detail={extras.items[extra.id].spec}
                price={formatCurrency(extra.pricePerGuest, locale)} suffix={extras.perGuestSuffix}
                selected={input.extras[extra.id]} onSelect={() => handleToggleExtra(extra.id)}/>
            ))}
          </fieldset>
        </div>
        <ReceiptSummary {...{quoteId, input, result, onOpenModal, onDirectWhatsApp}} />
      </div>
    </section>
  );
}

interface ChoiceProps {
  testId: string;
  image?: string;
  title: string;
  detail: string;
  price: string;
  suffix: string;
  selected: boolean;
  onSelect: () => void;
}

function Choice({ testId, image, title, detail, price, suffix, selected, onSelect }: ChoiceProps) {
  return (
    <button className="choice" data-testid={testId} aria-pressed={selected} onClick={onSelect}>
      {image && <SmartPicture src={image} alt="" loading="lazy" />}
      <span>{title}<small>{detail}</small></span>
      <span>{price}<small>{suffix}</small></span>
      <i aria-hidden="true">{selected ? '✓' : ''}</i>
    </button>
  );
}
