import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChefHat,
  Info,
  PlugZap,
  Users,
} from 'lucide-react';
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
import { ReceiptSummary, type TaxDisplayMode } from './ReceiptSummary';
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
const QUICK_GUEST_STOPS: readonly number[] = [50, 100, 200, 400];

function displayPrice(net: number, mode: TaxDisplayMode, locale: Locale): string {
  const value = mode === 'net' ? net : roundHalfUp2(net * (1 + VAT_RATE));
  return formatCurrency(value, locale);
}

const PRESET_MENUS = [
  {
    id: 'buffet',
    meatId: 'kalb',
    setupId: 'buffet',
    featured: false,
    extras: { drinks: false, mezze: false, dessert: false },
  },
  {
    id: 'live',
    meatId: 'scheiben',
    setupId: 'station',
    featured: true,
    extras: { drinks: false, mezze: false, dessert: false },
  },
  {
    id: 'seitan',
    meatId: 'vegan',
    setupId: 'buffet',
    featured: false,
    extras: { drinks: false, mezze: false, dessert: false },
  },
] as const;

interface SetupComparisonSpec {
  popularBadge?: string;
  tagline: string;
  serviceLine: string;
  guestsLine: string;
  techLine: string;
}

const WIZARD_COPY: Record<
  Locale,
  {
    steps: [string, string, string];
    stepPrefix: string;
    step1Ask: string;
    step2Ask: string;
    step3Ask: string;
    back: string;
    featuredBadge: string;
    grossToggle: string;
    netToggle: string;
    netTaxNote: string;
    netUnit: string;
    netTotal: string;
    quickPresetsLabel: string;
    includedBannerStrong: string;
    includedBannerText: string;
    spitSectionTitle: string;
    veggieMixNote: string;
    setupSectionTitle: string;
    setupSectionHint: string;
    setupOnceSuffix: string;
    setupStaffNote: string;
    setupSpecs: Record<SetupId, SetupComparisonSpec>;
    step3IncludedTitle: string;
    step3IncludedItems: [string, string, string];
    step3OptionalLabel: string;
  }
> = {
  de: {
    steps: ['Gäste & Anlass', 'Döner & Aufbau', 'Extras & Angebot'],
    stepPrefix: 'Schritt',
    step1Ask: 'Wie viele Gäste erwarten Sie?',
    step2Ask: 'Döner-Auswahl & Aufbauformat',
    step3Ask: 'Inklusivleistungen & Optionale Extras',
    back: 'Zurück',
    featuredBadge: 'Beliebt',
    grossToggle: 'Brutto',
    netToggle: 'Netto',
    netTaxNote: 'Alle Preise netto zzgl. 19 % MwSt.',
    netUnit: 'Pro Gast netto',
    netTotal: 'Gesamt netto',
    quickPresetsLabel: 'Schnellwahl-Kombinationen:',
    includedBannerStrong: 'In jedem Döner-Preis inklusive:',
    includedBannerText:
      'Frisches Steinofen-Fladenbrot & Dürüm · Knackige Salatbar · 3 hausgemachte Saucen · Servietten & Einweggeschirr · Lieferung, Auf- & Abbau.',
    spitSectionTitle: '1. Döner-Sorte wählen',
    veggieMixNote:
      'Gemischte Gruppe? Bei jedem Fleisch-Döner können Sie im Angebot kostenfrei einen vegetarischen Anteil (z. B. 15 % Veggie) angeben — wir bereiten diese Portionen separat zu.',
    setupSectionTitle: '2. Aufbau- & Technikformat wählen',
    setupSectionHint: 'Technik-, Liefer- & Aufbau-Pauschale (Servicepersonal separat nach Einsatzdauer)',
    setupOnceSuffix: 'Aufbau-Pauschale',
    setupStaffNote:
      'Hinweis zu Personal & Ausgabe: Servicekräfte und Grillmeister vor Ort sind nicht in der Technik-Pauschale enthalten und werden je nach Einsatzdauer & Gästezahl transparent im Angebot ausgewiesen.',
    setupSpecs: {
      buffet: {
        tagline: 'Wärmebehälter-Setup · Selbstbedienung',
        serviceLine:
          'Fertig geschnitten in Profi-Wärmebehältern angeliefert, aufgebaut und nach dem Event wieder abgeholt (ohne Personal vor Ort).',
        guestsLine: 'Ideal für 30–100 Gäste (Büro-Lunch, Meeting, Geburtstag zu Hause)',
        techLine: 'Ca. 2 × 1,5 m Tisch-/Stellfläche · Kein Starkstrom nötig',
      },
      station: {
        popularBadge: 'Meistgebucht',
        tagline: 'Mobile Grillstation · Indoor & Outdoor',
        serviceLine:
          'Modulare Edelstahl- & Messing-Station für frischen Live-Anschnitt am Spieß vor Ihren Gästen (Servicepersonal separat nach Dauer).',
        guestsLine: 'Ideal für 40–300 Gäste (Firmenfeier, Hochzeit, Hotel & Garten)',
        techLine: 'Ca. 3 × 2 m Fläche (aufzugtauglich) · 2 × normale 230V-Steckdose',
      },
      truck: {
        tagline: 'Mattschwarzer Foodtruck · Komplett autark',
        serviceLine:
          'Autarker Catering-Trailer mit Hochleistungs-Grill- & Kühltechnik für bis zu 150+ Portionen/Std. (Servicepersonal separat nach Dauer).',
        guestsLine: 'Ideal für 80–800+ Gäste (Sommerfest, Firmenhof, Festival & Filmset)',
        techLine: 'Ca. 5 × 2,5 m Zufahrt im Freien · Kein Strom- oder Wasseranschluss nötig',
      },
    },
    step3IncludedTitle: 'Bereits im Döner- & Aufbaupreis enthalten',
    step3IncludedItems: [
      'Frisches Steinofen-Fladenbrot & Dürüm-Wraps für alle Gäste',
      'Knackige Salatbar (Rotkohl, Eisberg, Tomate, Gurke, Zwiebel) & 3 hausgemachte Saucen',
      'Servietten, Einweggeschirr sowie Berliner Lieferung, Technik-Aufbau & Abbau (Servicepersonal nach Dauer separat)',
    ],
    step3OptionalLabel: 'Optionale Zusatzpakete pro Gast (frei wählbar)',
  },
  en: {
    steps: ['Guests & Event', 'Döner & Setup', 'Extras & Quote'],
    stepPrefix: 'Step',
    step1Ask: 'How many guests are you hosting?',
    step2Ask: 'Döner Selection & Setup Format',
    step3Ask: 'Included Standards & Optional Extras',
    back: 'Back',
    featuredBadge: 'Popular',
    grossToggle: 'Gross',
    netToggle: 'Net',
    netTaxNote: 'All prices net excl. 19% VAT.',
    netUnit: 'Per guest net',
    netTotal: 'Total net',
    quickPresetsLabel: 'Quick-start combinations:',
    includedBannerStrong: 'Included with every döner:',
    includedBannerText:
      'Fresh stone-oven flatbread & wraps · Crisp salad bar · 3 house sauces · Napkins & tableware · Equipment delivery, setup & teardown.',
    spitSectionTitle: '1. Choose Your Döner Variety',
    veggieMixNote:
      'Mixed group? With any meat selection you can specify a vegetarian share in your quote notes (e.g. 15% veggie) at no extra surcharge — prepared on separate surfaces.',
    setupSectionTitle: '2. Choose Your Equipment & Setup Format',
    setupSectionHint: 'Equipment, delivery & setup fee (on-site service staff billed separately by duration)',
    setupOnceSuffix: 'setup fee',
    setupStaffNote:
      'Service staff note: On-site carving chefs and service staff are not included in the equipment fee and are quoted transparently based on event duration and guest count.',
    setupSpecs: {
      buffet: {
        tagline: 'Chafing Warmer Setup · Self-Service Buffet',
        serviceLine:
          'Freshly carved portions delivered and set up in professional chafing warmers, collected after your event (no staff on site).',
        guestsLine: 'Best for 30–100 guests (office lunch, team meeting, home birthday)',
        techLine: 'Approx. 2 × 1.5 m table/floor space · No heavy power needed',
      },
      station: {
        popularBadge: 'Most Booked',
        tagline: 'Mobile Carving Station · Indoor & Outdoor',
        serviceLine:
          'Modular stainless-steel & brass rotisserie station for fresh live carving before your guests (service staff billed separately by duration).',
        guestsLine: 'Best for 40–300 guests (corporate event, wedding, hotel & garden)',
        techLine: 'Approx. 3 × 2 m space (elevator-friendly) · 2 × standard 230V outlets',
      },
      truck: {
        tagline: 'Matte-Black Foodtruck · Fully Self-Contained',
        serviceLine:
          'Self-contained catering trailer with high-output rotisserie & cooling tech for 150+ portions/hr (service staff billed separately by duration).',
        guestsLine: 'Best for 80–800+ guests (summer party, courtyard, festival & film set)',
        techLine: 'Approx. 5 × 2.5 m outdoor access · Zero external power or water needed',
      },
    },
    step3IncludedTitle: 'Already Included in Your Base & Setup Price',
    step3IncludedItems: [
      'Fresh stone-oven flatbread & dürüm wraps for all guests',
      'Crisp salad bar (red cabbage, lettuce, tomato, cucumber, onion) & 3 house-made sauces',
      'Napkins, disposable tableware plus Berlin delivery, equipment setup & teardown (service staff billed separately by duration)',
    ],
    step3OptionalLabel: 'Optional Add-On Packages per Guest',
  },
  tr: {
    steps: ['Misafir & Davet', 'Döner & Kurulum', 'Ekstralar & Teklif'],
    stepPrefix: 'Adım',
    step1Ask: 'Kaç misafir ağırlıyorsunuz?',
    step2Ask: 'Döner Seçimi ve Kurulum Ünitesi',
    step3Ask: 'Dahil Olanlar ve İsteğe Bağlı Ekstralar',
    back: 'Geri',
    featuredBadge: 'Popüler',
    grossToggle: 'KDV Dahil',
    netToggle: 'Net',
    netTaxNote: 'Tüm fiyatlar %19 KDV hariç nettir.',
    netUnit: 'Kişi başı net',
    netTotal: 'Toplam net',
    quickPresetsLabel: 'Hızlı paket seçimi:',
    includedBannerStrong: 'Her döner fiyatına dahildir:',
    includedBannerText:
      'Taze taş fırın ekmeği & dürüm · Zengin salata barı · 3 çeşit ev yapımı sos · Peçete & tek kullanımlık servis · Ekipman nakliye, kurulum & toplama.',
    spitSectionTitle: '1. Döner Çeşidini Seçin',
    veggieMixNote:
      'Misafirleriniz arasında vejetaryenler mi var? Et döner seçtiğinizde teklif notunda vejetaryen oranını (örn. %15 vejetaryen) belirtmeniz yeterli — ek ücret olmadan ayrı hazırlıyoruz.',
    setupSectionTitle: '2. Kurulum ve Ekipman Formatını Seçin',
    setupSectionHint: 'Ekipman, ulaşım ve kurulum bedeli (servis personeli etkinlik süresine göre ayrıca eklenir)',
    setupOnceSuffix: 'kurulum bedeli',
    setupStaffNote:
      'Servis Personeli Bilgisi: Kesim ustası ve servis elemanları kurulum bedeline dahil değildir; etkinlik süresine ve misafir sayısına göre teklifte ayrıca hesaplanır.',
    setupSpecs: {
      buffet: {
        tagline: 'Isıtıcılı Büfe Kurulumu · Self-Servis',
        serviceLine:
          'Taze kesilmiş döner profesyonel ısıtıcılı kaplarda sıcak kurulur, etkinlik bitiminde toplanır (yerinde servis personeli bulunmaz).',
        guestsLine: '30–100 kişi için ideal (Ofis öğle yemeği, toplantı, ev/bahçe daveti)',
        techLine: 'Yaklaşık 2 × 1,5 m masa/alan · Özel elektrik bağlantısı gerekmez',
      },
      station: {
        popularBadge: 'En Çok Tercih Edilen',
        tagline: 'Mobil Canlı Kesim Ünitesi · İç & Dış Mekân',
        serviceLine:
          'Misafirlerinizin önünde sıcak kesim için paslanmaz çelik & pirinç mobil döner istasyonu kurulumu (servis personeli süreye göre ayrıca eklenir).',
        guestsLine: '40–300 kişi için ideal (Şirket etkinliği, düğün, otel balo salonu & bahçe)',
        techLine: 'Yaklaşık 3 × 2 m alan (asansöre uygun) · 2 adet standart 230V priz',
      },
      truck: {
        tagline: 'Mat Siyah Foodtruck · Tam Otonom Araç',
        serviceLine:
          'Saatte 150+ porsiyon kapasiteli, kendi soğutma ve pişirme sistemine sahip mat siyah Event-Trailer kurulumu (servis personeli ayrıca eklenir).',
        guestsLine: '80–800+ kişi için ideal (Şirket avlusu, yaz partisi, festival & film seti)',
        techLine: 'Açık alanda 5 × 2,5 m araç girişi · Dışarıdan elektrik veya su gerekmez',
      },
    },
    step3IncludedTitle: 'Döner ve Kurulum Fiyatına Dahil Olanlar',
    step3IncludedItems: [
      'Tüm misafirler için taze taş fırın döner ekmeği ve dürüm lavaşı',
      'Taze salata barı (mor lahana, marul, domates, salatalık, soğan) ve 3 ev yapımı sos',
      'Peçete, tek kullanımlık servis, Berlin içi ulaşım ve ekipman kurulum/toplama (servis personeli hariç)',
    ],
    step3OptionalLabel: 'İsteğe Bağlı Ek Paketler (Kişi Başı)',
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
  const [priceMode, setPriceMode] = useState<TaxDisplayMode>('gross');
  const [manualPriceMode, setManualPriceMode] = useState<boolean>(false);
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
    if (!manualPriceMode) {
      setPriceMode(ev === 'corporate' ? 'net' : 'gross');
    }
  };

  const handleManualPriceMode = (mode: TaxDisplayMode) => {
    setManualPriceMode(true);
    setPriceMode(mode);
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
  const isNet = priceMode === 'net';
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

            {/* Tactile Quick Guest Stops + 800+ Enterprise Toggle */}
            <div className="wiz-quick-row">
              {QUICK_GUEST_STOPS.map((count) => (
                <button
                  key={count}
                  type="button"
                  className="wiz-pill"
                  data-testid={`guest-quick-${count}`}
                  aria-pressed={!input.enterprise800Plus && input.guests === count}
                  onClick={() => updateGuests(count)}
                >
                  {count}
                </button>
              ))}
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
              <span
                data-testid="active-discount-badge"
                className={discountPct > 0 ? 'is-active-discount' : undefined}
              >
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

        {/* STEP 2: Crystal-Clear Döner Selection + 3 Visual Service Formats */}
        {step === 2 && (
          <div className="wiz-body wiz-step2" data-testid="wizard-panel-2">
            <div className="wiz-step-intro wiz-step-intro-split">
              <div>
                <span className="wiz-step-kicker">
                  {wiz.stepPrefix} 02 / 03
                </span>
                <h3 ref={stepHeading} tabIndex={-1}>{wiz.step2Ask}</h3>
              </div>

              <div className="wiz-header-tax-controls">
                <span className="wiz-tax-note">
                  {isNet ? wiz.netTaxNote : copy.taxNote}
                </span>
                <div className="wiz-tax-switch wiz-tax-switch-light" role="group">
                  <button
                    type="button"
                    aria-pressed={!isNet}
                    onClick={() => handleManualPriceMode('gross')}
                  >
                    {wiz.grossToggle}
                  </button>
                  <button
                    type="button"
                    aria-pressed={isNet}
                    onClick={() => handleManualPriceMode('net')}
                  >
                    {wiz.netToggle}
                  </button>
                </div>
              </div>
            </div>

            {/* Included-in-every-Döner Green Guarantee Banner */}
            <div className="wiz-included-banner">
              <CheckCircle2 size={18} aria-hidden="true" />
              <p>
                <strong>{wiz.includedBannerStrong}</strong> {wiz.includedBannerText}
              </p>
            </div>

            {/* 1-Click Quick-Start Preset Combos */}
            <fieldset className="wiz-presets wiz-quick-combos" aria-label={copy.menus}>
              <span className="wiz-quick-combos-label">{wiz.quickPresetsLabel}</span>
              <div className="wiz-presets-row">
                {PRESET_MENUS.map(({ id, meatId, setupId, featured, extras: presetExtras }) => {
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
                      {featured && (
                        <span className="wiz-preset-pill-badge">{wiz.featuredBadge}</span>
                      )}
                      <span className="wiz-preset-title">{copy[id]}</span>
                      <span className="wiz-preset-price">
                        {formatCurrency(
                          isNet ? price.perGuestNet : price.perGuestGross,
                          locale
                        )}
                        <small>{spits.perGuestSuffix}</small>
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* SECTION 2A: All 5 Döner Varieties Directly Visible & Clearly Explained */}
            <div className="wiz-section-block">
              <div className="wiz-section-head">
                <h4 className="wiz-section-title">{wiz.spitSectionTitle}</h4>
              </div>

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
                  const itemCopy = spits.items[meat.id];
                  return (
                    <ChoiceCard
                      key={meat.id}
                      testId={'meat-' + meat.id}
                      image={meat.image}
                      badge={
                        meat.id === 'duo'
                          ? `${itemCopy.dietaryTag} · ${spits.duoMinBadge}`
                          : itemCopy.dietaryTag
                      }
                      title={itemCopy.title}
                      detail={itemCopy.spec}
                      price={displayPrice(price, priceMode, locale)}
                      suffix={spits.perGuestSuffix}
                      selected={input.meatId === meat.id}
                      onSelect={() =>
                        onChangeInput((prev) => ({ ...prev, meatId: meat.id }))
                      }
                    />
                  );
                })}
              </div>

              <div className="wiz-veggie-mix-note">
                <Info size={15} aria-hidden="true" />
                <span>{wiz.veggieMixNote}</span>
              </div>
            </div>

            {/* SECTION 2B: 3 Crystal-Clear Service & Setup Comparison Cards */}
            <div className="wiz-section-block wiz-setup-section">
              <div className="wiz-section-head wiz-section-head-split">
                <h4 className="wiz-section-title">{wiz.setupSectionTitle}</h4>
                <span className="wiz-tax-note">{wiz.setupSectionHint}</span>
              </div>

              <div className="wiz-setup-grid">
                {SETUP_CATALOG.map((setup) => {
                  const selected = input.setupId === setup.id;
                  const spec = wiz.setupSpecs[setup.id];
                  return (
                    <button
                      key={setup.id}
                      type="button"
                      data-testid={'setup-' + setup.id}
                      aria-pressed={selected}
                      className={`wiz-setup-card${spec.popularBadge ? ' is-popular' : ''}`}
                      onClick={() => handleSelectSetup(setup.id)}
                    >
                      <div className="wiz-setup-media">
                        <SmartPicture
                          src={setup.image}
                          alt=""
                          loading="eager"
                          className="wiz-setup-img"
                        />
                        {spec.popularBadge && (
                          <span className="wiz-signature-badge">
                            {spec.popularBadge}
                          </span>
                        )}
                        <i className="wiz-card-check wiz-signature-check" aria-hidden="true">
                          {selected ? '✓' : ''}
                        </i>
                      </div>

                      <div className="wiz-setup-body">
                        <div className="wiz-setup-top">
                          <div>
                            <strong className="wiz-setup-title">
                              {setups.items[setup.id].title}
                            </strong>
                            <small className="wiz-setup-tagline">{spec.tagline}</small>
                          </div>
                          <div className="wiz-setup-price">
                            <strong>
                              {displayPrice(setup.flatFeeNet, priceMode, locale)}
                            </strong>
                            <small>{wiz.setupOnceSuffix}</small>
                          </div>
                        </div>

                        <ul className="wiz-setup-facts">
                          <li>
                            <ChefHat size={14} aria-hidden="true" />
                            <span>{spec.serviceLine}</span>
                          </li>
                          <li>
                            <Users size={14} aria-hidden="true" />
                            <span>{spec.guestsLine}</span>
                          </li>
                          <li>
                            <PlugZap size={14} aria-hidden="true" />
                            <span>{spec.techLine}</span>
                          </li>
                        </ul>
                      </div>
                    </button>
                  );
                })}
              </div>

              {input.setupId !== 'buffet' && (
                <div className="wiz-veggie-mix-note">
                  <Info size={15} aria-hidden="true" />
                  <span>{wiz.setupStaffNote}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* STEP 3: Included Base Package + Rational Optional Extras + Dark Luxury Receipt */}
        {step === 3 && (
          <div className="wiz-body wiz-step3" data-testid="wizard-panel-3">
            <div className="wiz-step3-grid">
              <div className="wiz-extras-col">
                <div className="wiz-step-intro-left">
                  <span className="wiz-step-kicker">
                    {wiz.stepPrefix} 03 / 03
                  </span>
                  <h3 ref={stepHeading} tabIndex={-1}>{wiz.step3Ask}</h3>
                  <p className="wiz-extras-sub">
                    {extras.subtitle} {isNet ? wiz.netTaxNote : copy.taxNote}
                  </p>
                </div>

                {/* Always-Included Checklist Box */}
                <div className="wiz-included-box">
                  <strong className="wiz-included-box-title">
                    {wiz.step3IncludedTitle}
                  </strong>
                  <ul>
                    {wiz.step3IncludedItems.map((line, i) => (
                      <li key={i}>
                        <CheckCircle2 size={15} aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <span className="wiz-optional-kicker">{wiz.step3OptionalLabel}</span>

                <div className="wiz-extras-list">
                  {EXTRAS_CATALOG.map((extra) => (
                    <ChoiceCard
                      key={extra.id}
                      testId={'extra-' + extra.id}
                      title={extras.items[extra.id].title}
                      detail={extras.items[extra.id].spec}
                      price={`+${displayPrice(extra.pricePerGuest, priceMode, locale)}`}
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
                priceMode={priceMode}
                onChangePriceMode={handleManualPriceMode}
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
                <strong>
                  {formatCurrency(
                    isNet ? result.perGuestNet : result.perGuestGross,
                    locale
                  )}
                </strong>
                <span>{isNet ? wiz.netUnit : copy.grossUnit}</span>
              </div>
              <div className="wiz-footer-total">
                <span>
                  {result.enterprise800Plus
                    ? copy.estimate
                    : isNet
                      ? wiz.netTotal
                      : copy.grossTotal}:{' '}
                </span>
                <strong data-testid={isNet ? 'summary-net-footer' : 'summary-gross'}>
                  {formatCurrency(
                    isNet ? result.subtotalNet : result.totalGross,
                    locale
                  )}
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
  badge?: string;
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
  badge,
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
        {badge && <small className="wiz-card-badge">{badge}</small>}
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
