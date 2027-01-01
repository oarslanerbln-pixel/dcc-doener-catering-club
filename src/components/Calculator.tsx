import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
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
  VAT_RATE,
} from '../domain/calculator';
import { useLocale } from '../i18n';
import type {
  CalculatorInput,
  CalculatorResult,
  EventType,
  ExtraId,
  SetupId,
} from '../types/catering';
import type { Locale } from '../types/i18n';
import { ReceiptSummary } from './ReceiptSummary';
import { SmartPicture } from './SmartPicture';

export interface CalculatorProps {
  quoteId: string;
  input: CalculatorInput;
  result: CalculatorResult;
  presetJumpVersion?: number;
  onChangeInput: React.Dispatch<React.SetStateAction<CalculatorInput>>;
  onOpenModal: () => void;
  onDirectWhatsApp: () => void;
}

const EVENT_TYPES: readonly EventType[] = ['corporate', 'private', 'festival'];
function grossPrice(net: number, locale: Locale): string {
  return formatCurrency(roundHalfUp2(net * (1 + VAT_RATE)), locale);
}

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

const WIZARD_COPY: Record<
  Locale,
  {
    steps: [string, string, string];
    stepPrefix: string;
    step1Ask: string;
    step2Ask: string;
    step3Ask: string;
    back: string;
  }
> = {
  de: {
    steps: ['Gäste & Anlass', 'Döner & Service', 'Extras & Angebot'],
    stepPrefix: 'Schritt',
    step1Ask: 'Wie viele Gäste erwarten Sie?',
    step2Ask: 'Döner-Auswahl & Aufbau',
    step3Ask: 'Optionale Extras & Ihr Angebot',
    back: 'Zurück',
  },
  en: {
    steps: ['Guests & Event', 'Döner & Service', 'Extras & Quote'],
    stepPrefix: 'Step',
    step1Ask: 'How many guests are you hosting?',
    step2Ask: 'Döner Selection & Setup',
    step3Ask: 'Optional Extras & Your Quote',
    back: 'Back',
  },
  tr: {
    steps: ['Misafir & Davet', 'Döner & Servis', 'Ekstralar & Teklif'],
    stepPrefix: 'Adım',
    step1Ask: 'Kaç misafir ağırlıyorsunuz?',
    step2Ask: 'Döner çeşidi ve servis şekli',
    step3Ask: 'İsteğe bağlı ekstralar ve teklifiniz',
    back: 'Geri',
  },
};

export function Calculator({
  quoteId,
  input,
  result,
  presetJumpVersion = 0,
  onChangeInput,
  onOpenModal,
  onDirectWhatsApp,
}: CalculatorProps): React.ReactElement {
  const { locale, t } = useLocale();
  const { guests, spits, setups, extras } = t.calculator.steps;
  const wiz = WIZARD_COPY[locale];

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [rawGuests, setRawGuests] = useState(String(input.guests));
  const [notice, setNotice] = useState<
    'clampedMinNotice' | 'clampedMaxNotice' | null
  >(null);

  useEffect(() => {
    setRawGuests(String(input.guests));
  }, [input.guests]);

  useEffect(() => {
    if (presetJumpVersion > 0) {
      setStep(3);
    }
  }, [presetJumpVersion]);

  const stepHeading = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(step);
  useEffect(() => {
    if (previousStep.current !== step) {
      previousStep.current = step;
      stepHeading.current?.focus({ preventScroll: true });
      stepHeading.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, [step]);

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
  const sliderPct = Math.max(
    0,
    Math.min(100, Math.round(((input.guests - MIN_GUESTS) / (MAX_GUESTS - MIN_GUESTS)) * 100))
  );

  return (
    <section id="rechner" className="shell">

      <div className="wiz-outer-head">
        <div className="wiz-heading">
          <p className="wiz-eyebrow">{copy.eyebrow}</p>
          <h2>{copy.title}</h2>
          <p className="wiz-subtitle">{copy.subtitle}</p>
        </div>


      </div>

      {/* Main Sage & Charcoal + Antique Gold 3-Step Concierge Card */}
      <div className="wiz-shell" id="custom-menu">
        <div className="wiz-gold-bar" aria-hidden="true" />

        {/* Stepper Navigation Header */}
        <nav className="wiz-steps" aria-label={copy.title}>
          {([1, 2, 3] as const).map((n, idx) => {
            const active = step === n;
            const completed = step > n;
            return (
              <React.Fragment key={n}>
                <button
                  type="button"
                  data-testid={`wizard-step-${n}`}
                  aria-current={active ? 'step' : undefined}
                  className={`wiz-step-tab${active ? ' is-active' : ''}${completed ? ' is-done' : ''}`}
                  onClick={() => setStep(n)}
                >
                  <span className="wiz-step-badge">
                    {completed ? <Check size={13} strokeWidth={3} /> : `0${n}`}
                  </span>
                  <span className="wiz-step-label">{wiz.steps[idx]}</span>
                </button>
                {n < 3 && (
                  <span
                    className={`wiz-step-line${step > n ? ' is-filled' : ''}`}
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* STEP 1: Guests & Event Type */}
        {step === 1 && (
          <div className="wiz-body wiz-step1" data-testid="wizard-panel-1">
            <div className="wiz-step-intro">
              <span className="wiz-step-kicker">
                {wiz.stepPrefix} 01 / 03
              </span>
              <h3 ref={stepHeading} tabIndex={-1}>{wiz.step1Ask}</h3>
            </div>

            {/* Gold-Bordered + / - Stepper */}
            <div className="wiz-stepper-row">
              <button
                type="button"
                className="wiz-stepper-btn"
                disabled={input.guests === MIN_GUESTS}
                data-testid="guest-minus"
                aria-label={guests.decreaseAria}
                onClick={() => updateGuests(input.guests - 10)}
              >
                −
              </button>
              <input
                inputMode="numeric"
                className="wiz-guest-input"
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
                className="wiz-stepper-btn"
                data-testid="guest-plus"
                aria-label={guests.increaseAria}
                onClick={() => updateGuests(input.guests + 10)}
              >
                +
              </button>
            </div>

            {/* Custom Draggable Gold→Sage Range Slider */}
            <div className="wiz-slider-wrap">
              <input
                type="range"
                className="wiz-slider"
                min={MIN_GUESTS}
                max={MAX_GUESTS}
                value={input.guests}
                style={{ '--slider-pct': `${sliderPct}%` } as React.CSSProperties}
                aria-label={guests.sliderAria}
                data-testid="guest-slider"
                onChange={(event) => updateGuests(event.target.value)}
              />
              <div className="wiz-slider-scale">
                <span>30</span>
                <span>{MAX_GUESTS}</span>
              </div>
            </div>


            <div className="wiz-quick-row">
              <button
                type="button"
                className="wiz-pill"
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

            <div className="wiz-discount-line">
              <span data-testid="active-discount-badge">
                {discountPct
                  ? `${guests.activeDiscountPrefix} ${discountPct}%`
                  : guests.tiers.tier5}
              </span>
            </div>

            {notice && (
              <p className="wiz-alert" role="status">
                {guests[notice]}
              </p>
            )}

            {/* Event Type Selector */}
            <div className="wiz-events-block">
              <span className="wiz-sub-kicker">{guests.eventTypeLabel}</span>
              <div className="wiz-events-grid">
                {EVENT_TYPES.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className="wiz-event-card"
                    data-testid={'event-type-' + id}
                    aria-pressed={input.eventType === id}
                    onClick={() => handleSelectEvent(id)}
                  >
                    <strong>{guests.eventTypes[id].label}</strong>
                    <small>{guests.eventTypes[id].hint}</small>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Döner Varieties & Service Setup */}
        {step === 2 && (
          <div className="wiz-body wiz-step2" data-testid="wizard-panel-2">
            <div className="wiz-step-intro wiz-step-intro-split">
              <div>
                <span className="wiz-step-kicker">
                  {wiz.stepPrefix} 02 / 03
                </span>
                <h3 ref={stepHeading} tabIndex={-1}>{wiz.step2Ask}</h3>
              </div>
              <span className="wiz-tax-note">{copy.taxNote}</span>
            </div>

            <fieldset className="wiz-presets" aria-label={copy.menus}>
              <legend className="wiz-presets-label">{copy.menus}</legend>
              <div className="wiz-presets-row">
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
                      className="wiz-preset-chip"
                      onClick={() => onChangeInput((prev) => ({ ...prev, ...menu }))}
                    >
                      <span className="wiz-preset-title">{copy[id]}</span>
                      <span className="wiz-preset-price">
                        {formatCurrency(price.perGuestGross, locale)}
                        <small>{spits.perGuestSuffix}</small>
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <details className="wiz-custom">
              <summary>{copy.customize}</summary>
              {result.duoRequiresMinGuests && (
                <p className="wiz-alert" data-testid="duo-min-warning">
                  {spits.duoFloorWarning}
                </p>
              )}

              <div className="wiz-spits-grid">
                {MEAT_CATALOG.map((meat) => {
                  const price = roundHalfUp2(
                    meat.pricePerGuest *
                      (1 - getDiscountRate(Math.max(input.guests, meat.minGuests)))
                  );
                  return (
                    <ChoiceCard
                      key={meat.id}
                      testId={'meat-' + meat.id}
                      image={meat.image}
                      title={spits.items[meat.id].title}
                      detail={
                        meat.id === 'duo'
                          ? spits.duoMinBadge
                          : spits.items[meat.id].dietaryTag
                      }
                      price={grossPrice(price, locale)}
                      suffix={spits.perGuestSuffix}
                      selected={input.meatId === meat.id}
                      onSelect={() =>
                        onChangeInput((prev) => ({ ...prev, meatId: meat.id }))
                      }
                    />
                  );
                })}
              </div>

              <div className="wiz-sub-divider">
                <span className="wiz-sub-kicker">{setups.title}</span>
                <span className="wiz-tax-note">{setups.flatFeeLabel}</span>
              </div>

              <div className="wiz-three-grid">
                {SETUP_CATALOG.map((setup) => (
                  <ChoiceCard
                    key={setup.id}
                    testId={'setup-' + setup.id}
                    image={setup.image}
                    title={setups.items[setup.id].title}
                    detail={setups.items[setup.id].badge}
                    price={grossPrice(setup.flatFeeNet, locale)}
                    selected={input.setupId === setup.id}
                    onSelect={() => handleSelectSetup(setup.id)}
                  />
                ))}
              </div>
            </details>
          </div>
        )}

        {/* STEP 3: Optional Extras + Full Receipt Summary */}
        {step === 3 && (
          <div className="wiz-body wiz-step3" data-testid="wizard-panel-3">
            <div className="wiz-step3-grid">
              <div className="wiz-extras-col">
                <div className="wiz-step-intro-left">
                  <span className="wiz-step-kicker">
                    {wiz.stepPrefix} 03 / 03
                  </span>
                  <h3 ref={stepHeading} tabIndex={-1}>{wiz.step3Ask}</h3>
                  <p className="wiz-extras-sub">{extras.subtitle} {copy.taxNote}</p>
                </div>

                <div className="wiz-extras-list">
                  {EXTRAS_CATALOG.map((extra) => (
                    <ChoiceCard
                      key={extra.id}
                      testId={'extra-' + extra.id}
                      title={extras.items[extra.id].title}
                      detail={extras.items[extra.id].spec}
                      price={`+${grossPrice(extra.pricePerGuest, locale)}`}
                      suffix={spits.perGuestSuffix}
                      selected={input.extras[extra.id]}
                      onSelect={() => handleToggleExtra(extra.id)}
                      compact
                    />
                  ))}
                </div>
              </div>

              <ReceiptSummary
                quoteId={quoteId}
                input={input}
                result={result}
                onOpenModal={onOpenModal}
                onDirectWhatsApp={onDirectWhatsApp}
              />
            </div>
          </div>
        )}

        {/* Persistent Calm Bottom Price & Navigation Bar */}
        <div
          className={`wiz-footer${step === 3 ? ' is-step3' : ''}`}
          data-testid="mobile-calculator-sticky-bar"
        >
          {step < 3 ? (
            <div className="wiz-footer-price" aria-live="polite">
              <div className="wiz-footer-unit">
                <strong>{formatCurrency(result.perGuestGross, locale)}</strong>
                <span>{copy.grossUnit}</span>
              </div>
              <div className="wiz-footer-total">
                <span>
                  {result.enterprise800Plus ? copy.estimate : copy.grossTotal}:{' '}
                </span>
                <strong data-testid="summary-gross">
                  {formatCurrency(result.totalGross, locale)}
                </strong>
              </div>
            </div>
          ) : (
            <p className="wiz-footer-note">{t.quoteModal.privacyHint}</p>
          )}

          <div className="wiz-footer-actions">
            {step > 1 && (
              <button
                type="button"
                className="wiz-nav-back"
                onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
              >
                <ArrowLeft size={16} />
                <span>{wiz.back}</span>
              </button>
            )}
            {step < 3 ? (
              <button
                type="button"
                className="wiz-nav-next"
                data-testid="wizard-next"
                onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
              >
                <span>{wiz.steps[step === 1 ? 1 : 2]}</span>
                <ArrowRight size={16} />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

interface ChoiceCardProps {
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

function ChoiceCard({
  testId,
  image,
  title,
  detail,
  price,
  suffix,
  selected,
  compact = false,
  onSelect,
}: ChoiceCardProps) {
  return (
    <button
      type="button"
      className={`wiz-card${compact ? ' wiz-card-compact' : ''}`}
      data-testid={testId}
      aria-pressed={selected}
      onClick={onSelect}
    >
      {image && (
        <SmartPicture
          src={image}
          alt=""
          loading="lazy"
          className="wiz-card-img"
        />
      )}
      <span className="wiz-card-copy">
        <strong className="wiz-card-title">{title}</strong>
        <small className="wiz-card-detail">{detail}</small>
      </span>
      <span className="wiz-card-meta">
        <strong className="wiz-card-price">{price}</strong>
        {suffix && <small className="wiz-card-suffix">{suffix}</small>}
      </span>
      <i className="wiz-card-check" aria-hidden="true">
        {selected ? '✓' : ''}
      </i>
    </button>
  );
}
