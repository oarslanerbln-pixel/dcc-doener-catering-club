import React from 'react';
import { BRAND_METADATA } from '../data/catalog';
import { GEO_PAGES } from '../data/geoPages';
import { useLocale } from '../i18n';
import type { ThemeId } from '../types/brand';
import type { LegalDocId } from './LegalModal';

export interface FooterProps {
  theme: ThemeId;
  activeView?: 'main' | 'brand-kit';
  onSelectView?: (view: 'main' | 'brand-kit', hash?: string) => void;
  onOpenLegal: (docId: LegalDocId) => void;
  onNavigateGeo?: (slug: string | null) => void;
}

export function Footer({
  onOpenLegal,
  onNavigateGeo,
}: FooterProps): React.ReactElement {
  const { locale, t } = useLocale();

  const handleLegalClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    docId: LegalDocId
  ) => {
    e.preventDefault();
    onOpenLegal(docId);
  };

  return (
    <footer className="border-t border-[var(--border-main)] bg-[#080909] pt-12 pb-12">
      <div className="shell space-y-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Column — Unified Typographic Wordmark matching Header */}
          <div className="md:col-span-5 space-y-4">
            <a href="#hero" className="wordmark inline-flex">
              <svg
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect x="1" y="1" width="24" height="24" stroke="#D4A853" strokeWidth="1.5" />
                <line x1="13" y1="5" x2="13" y2="21" stroke="#2BC48A" strokeWidth="1.5" />
                <rect x="8.5" y="8" width="9" height="10" stroke="#FFFFFF" strokeWidth="1.4" />
              </svg>
              <strong>DCC</strong>
              <span>
                Döner
                <br />
                Catering Club
              </span>
            </a>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.footer.tagline}
            </p>
            <div className="space-y-1.5 font-mono text-xs text-[var(--text-secondary)]">
              <div>
                <a
                  href={t.header.phoneHref}
                  className="hover:text-[var(--brand-primary)] transition-colors"
                >
                  {t.header.phoneLabel}
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${BRAND_METADATA.email}`}
                  className="hover:text-[var(--brand-primary)] transition-colors"
                >
                  {BRAND_METADATA.email}
                </a>
              </div>
            </div>
          </div>

          {/* Service Regions */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
              {t.footer.citiesLabel}
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              {t.footer.cities.map((city, idx) => (
                <li key={idx}>{city}</li>
              ))}
            </ul>
          </div>

          {/* Navigation & Legal */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
                {t.footer.navigationHeading}
              </h3>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                <li>
                  <a href="#rechner" className="hover:text-[var(--brand-primary)]">
                    {t.header.nav.calculator}
                  </a>
                </li>
                <li>
                  <a href="#galerie" className="hover:text-[var(--brand-primary)]">
                    {t.header.nav.gallery}
                  </a>
                </li>
                <li>
                  <a href="#produktion" className="hover:text-[var(--brand-primary)]">
                    {t.header.nav.production}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[var(--brand-primary)]">
                    {t.header.nav.faq}
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--brand-primary)]">
                {t.footer.legalHeading}
              </h3>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                <li>
                  <a
                    href="#impressum"
                    onClick={(e) => handleLegalClick(e, 'impressum')}
                    className="hover:text-[var(--brand-primary)]"
                  >
                    {t.footer.impressumLink}
                  </a>
                </li>
                <li>
                  <a
                    href="#datenschutz"
                    onClick={(e) => handleLegalClick(e, 'datenschutz')}
                    className="hover:text-[var(--brand-primary)]"
                  >
                    {t.footer.datenschutzLink}
                  </a>
                </li>
                <li>
                  <a
                    href="#ifs"
                    onClick={(e) => handleLegalClick(e, 'ifs')}
                    className="hover:text-[var(--brand-primary)]"
                  >
                    {t.footer.ifsLink}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Truthful GEO & Event Concept Sub-Pages Row */}
        <div className="border-t border-[var(--border-main)] pt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text-muted)]">
          {GEO_PAGES.map((geo) => (
            <a
              key={geo.slug}
              href={`/${geo.slug}`}
              onClick={(e) => {
                if (!onNavigateGeo) return;
                e.preventDefault();
                onNavigateGeo(geo.slug);
              }}
              className="hover:text-[#D4A853] transition-colors"
            >
              {geo.copy[locale].navLabel}
            </a>
          ))}
        </div>

        <div className="border-t border-[var(--border-main)] pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <span>{t.footer.copyright}</span>
          <span className="font-mono">
            {BRAND_METADATA.name} · {BRAND_METADATA.heritageStamp}
          </span>
        </div>
      </div>
    </footer>
  );
}
