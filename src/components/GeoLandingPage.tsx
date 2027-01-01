import { pagePath } from '../domain/pageUrl';
import React from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { GEO_PAGES, type GeoPageConfig } from '../data/geoPages';
import { useLocale } from '../i18n';
import type { GalleryPreset } from './Gallery';
import { SmartPicture } from './SmartPicture';

export interface GeoLandingPageProps {
  page: GeoPageConfig;
  onBackHome: () => void;
  onSelectGeo: (slug: string) => void;
  onCalculatePreset: (preset: GalleryPreset) => void;
}

const LABELS = {
  de: {
    back: 'Zur Startseite',
    qaTitle: 'Häufige Fragen zu diesem Einsatzformat',
    otherTitle: 'Weitere Einsatzformate in Berlin & Umland',
  },
  en: {
    back: 'Back to Home',
    qaTitle: 'Key Questions for This Event Format',
    otherTitle: 'More Catering Formats in Berlin & Surroundings',
  },
  tr: {
    back: 'Ana Sayfaya Dön',
    qaTitle: 'Bu Etkinlik Formatı Hakkında Sık Sorulanlar',
    otherTitle: 'Berlin ve Çevresindeki Diğer Etkinlik Formatları',
  },
} as const;

export function GeoLandingPage({
  page,
  onBackHome,
  onSelectGeo,
  onCalculatePreset,
}: GeoLandingPageProps): React.ReactElement {
  const { locale } = useLocale();
  const copy = page.copy[locale];
  const ui = LABELS[locale];

  return (
    <article className="pt-28 pb-16">
      <div className="shell space-y-12">
        {/* Semantic Breadcrumb matching BreadcrumbList JSON-LD */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-sm text-[var(--text-muted)]">
          <a
            href={pagePath('', locale)}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 hover:text-[#D4A853] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{ui.back}</span>
          </a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-white/85">
            {copy.navLabel}
          </span>
        </nav>

        {/* Hero Split */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-sm font-bold text-[#D4A853]">
              {copy.eyebrow}
            </p>
            <h1 className="font-monument text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.06] text-white">
              {copy.headline}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              {copy.lead}
            </p>

            <ul className="space-y-2.5 pt-2">
              {copy.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-neutral-200"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#2BC48A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <button
                type="button"
                data-testid="geo-calculate-cta"
                onClick={() => onCalculatePreset(page.preset)}
                className="dcc-btn-primary"
              >
                <span>{copy.ctaLabel}</span>
                <ArrowUpRight size={17} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-[var(--border-strong)] bg-[#0D0F0E]">
              <SmartPicture
                src={page.image}
                alt={copy.headline}
                loading="eager"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Truthful Structured Q&A for GEO / AI Search */}
        <section className="border-t border-[var(--border-main)] pt-10 space-y-6">
          <h2 className="font-monument text-xl sm:text-2xl font-bold text-white">
            {ui.qaTitle}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {copy.qa.map((item, idx) => (
              <div
                key={idx}
                className="border border-[var(--border-main)] bg-[#0B0D0C] p-6 space-y-2.5"
              >
                <h3 className="font-monument text-base font-bold text-white">
                  {item.q}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Cross-Links to Other GEO Pages */}
        <section className="border-t border-[var(--border-main)] pt-10 space-y-4">
          <h2 className="font-mono text-sm text-[#D4A853]">
            {ui.otherTitle}
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {GEO_PAGES.filter((p) => p.slug !== page.slug).map((other) => (
              <a
                key={other.slug}
                href={pagePath(other.slug, locale)}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectGeo(other.slug);
                }}
                className="border border-[var(--border-strong)] bg-[#0D0F0E] px-4 py-2.5 text-sm font-semibold text-neutral-200 hover:border-[#D4A853] hover:text-white transition-colors"
              >
                {other.copy[locale].navLabel} →
              </a>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
