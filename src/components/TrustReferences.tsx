import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLocale } from '../i18n';
import type { Locale } from '../types/i18n';

interface StandardPillar {
  code: string;
  title: string;
  detail: string;
}

const STANDARDS_COPY: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: readonly StandardPillar[];
  }
> = {
  de: {
    eyebrow: 'QUALITÄT & STANDARDS',
    title: 'Verlässliche Standards für jedes Event',
    subtitle:
      'Direkte Berliner Produktion, dokumentierte Kühlkette und kalkulierbare Kapazitäten — ohne Zwischenhändler.',
    pillars: [
      {
        code: '01 · HALAL & EU-ZULASSUNG',
        title: '100 % Halal & EU-Veterinärstandard',
        detail:
          'Zertifizierte Fleischqualität direkt aus unserer Partner-Manufaktur MEVA by Kahraman — täglich frisch gesteckt.',
      },
      {
        code: '02 · HYGIENE & HACCP',
        title: 'Lückenlose Kühlkette bis zum Anschnitt',
        detail:
          'Aktive Kühlung im Event-Trailer, getrennte Zubereitung für vegetarische Menüs und transparente Allergen-Infos.',
      },
      {
        code: '03 · KAPAZITÄT',
        title: '30 bis 800+ Gäste ohne Wartezeit',
        detail:
          'Vom privaten Garten-Geburtstag bis zur Hotel-Gala oder Messe — mit bis zu 150+ Portionen pro Stunde.',
      },
      {
        code: '04 · TRANSPARENZ',
        title: 'Fixpreis & B2B-Rechnung mit 19 % MwSt.',
        detail:
          'Klare Kalkulation pro Gast, pünktlicher Auf- und Abbau sowie saubere Übergabe in Berlin und bis 300 km Umkreis.',
      },
    ],
  },
  en: {
    eyebrow: 'QUALITY & STANDARDS',
    title: 'Verified Standards for Every Event',
    subtitle:
      'Direct Berlin production, documented cold-chain hygiene, and reliable throughput — zero middlemen.',
    pillars: [
      {
        code: '01 · HALAL & EU APPROVED',
        title: '100% Halal & EU Veterinary Standard',
        detail:
          'Certified cuts crafted daily in Berlin with our production partner MEVA by Kahraman.',
      },
      {
        code: '02 · HYGIENE & HACCP',
        title: 'Unbroken Cold Chain Until Carving',
        detail:
          'Active refrigeration in our event trailer, dedicated vegetarian prep, and clear allergen sheets.',
      },
      {
        code: '03 · CAPACITY',
        title: '30 to 800+ Guests Without Queues',
        detail:
          'From intimate garden birthdays to five-star hotel galas — delivering 150+ portions per hour.',
      },
      {
        code: '04 · TRANSPARENCY',
        title: 'Clear Pricing & 19% VAT Invoicing',
        detail:
          'Transparent per-guest quotes, punctual setup and spotless teardown across Berlin & 300 km radius.',
      },
    ],
  },
  tr: {
    eyebrow: 'KALİTE & STANDARTLAR',
    title: 'Her Davette Belgeli Standartlar',
    subtitle:
      'Berlin içi doğrudan günlük üretim, kesintisiz soğuk zincir ve planlı servis hızı — aracı olmadan.',
    pillars: [
      {
        code: '01 · HELAL & AB ONAYLI',
        title: '%100 Helal & AB Veteriner Onayı',
        detail:
          'Üretim ortağımız MEVA by Kahraman tesislerinde her gün taze hazırlanan belgeli et kalitesi.',
      },
      {
        code: '02 · HİJYEN & HACCP',
        title: 'Kesim Anına Kadar Soğuk Zincir',
        detail:
          'Event-Trailer içinde aktif soğutma, vejetaryen menüler için ayrı hazırlık ve açık alerjen bilgisi.',
      },
      {
        code: '03 · KAPASİTE',
        title: '30’dan 800+ Misafire Kuyruksuz Servis',
        detail:
          'Özel bahçe doğum günlerinden 5 yıldızlı otel galalarına kadar saatte 150+ porsiyon servis gücü.',
      },
      {
        code: '04 · ŞEFFAFLIK',
        title: 'Net Fiyat & %19 KDV Faturalandırma',
        detail:
          'Kişi başı şeffaf hesaplama, Berlin ve 300 km çevresinde dakik kurulum ve temiz teslim.',
      },
    ],
  },
};

export function TrustReferences(): React.ReactElement {
  const { locale, t } = useLocale();
  const copy = STANDARDS_COPY[locale];

  return (
    <section
      id="referenzen"
      className="relative border-t border-[var(--border-main)] bg-[#0A0C0B] text-white py-14 sm:py-20"
    >
      <div className="shell space-y-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="font-eyebrow text-xs sm:text-[13px] font-bold uppercase tracking-[0.22em] text-white/75">
              {copy.eyebrow}
            </p>
            <h2 className="font-monument text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
              {copy.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {copy.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-8 border-t border-[var(--border-strong)] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            {t.references.metrics.map((m, idx) => (
              <div key={idx} className="space-y-1">
                <div className="font-monument tabular-nums text-lg sm:text-2xl font-extrabold text-white">
                  {m.value}
                </div>
                <div className="text-[11px] leading-tight text-[var(--text-muted)]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.pillars.map((pillar) => (
            <div
              key={pillar.code}
              className="dcc-lux-card border border-[var(--border-main)] p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-white/70">
                  {pillar.code}
                </span>
                <CheckCircle2 className="h-4 w-4 text-white/85 shrink-0 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]" />
              </div>
              <h3 className="font-monument text-base font-bold text-white leading-snug">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
