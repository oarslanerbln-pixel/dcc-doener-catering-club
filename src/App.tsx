import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { Calculator } from './components/Calculator';
import { CorporateFaq } from './components/CorporateFaq';

import { EventTimeline } from './components/EventTimeline';
import { Footer } from './components/Footer';
import { Gallery, type GalleryPreset } from './components/Gallery';
import { GeoLandingPage } from './components/GeoLandingPage';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IntroSplash } from './components/IntroSplash';
import type { LegalDocId } from './components/LegalModal';
import { ProductionBento } from './components/ProductionBento';
import { RevealSection } from './components/RevealSection';
import { TrustReferences } from './components/TrustReferences';
import { findGeoPage, type GeoPageConfig } from './data/geoPages';

const QuoteModal = lazy(() =>
  import('./components/QuoteModal').then((m) => ({ default: m.QuoteModal }))
);
const LegalModal = lazy(() =>
  import('./components/LegalModal').then((m) => ({ default: m.LegalModal }))
);
import {
  buildQuoteText,
  buildWhatsAppUrl,
  calculateCateringQuote,
  generateQuoteId,
} from './domain/calculator';
import { pagePath, SITE_ORIGIN } from './domain/pageUrl';
import type { Locale } from './types/i18n';
import { LocaleProvider, useLocale } from './i18n';
import type { ThemeId } from './types/brand';
import type {
  CalculatorInput,
  ExtraId,
  QuoteBuildLabels,
} from './types/catering';

const LOCKED_THEME: ThemeId = 'obsidian';

const EXTRA_KEYS: readonly ExtraId[] = ['bread_salad', 'drinks', 'dessert'];

function AppContent({ pathname }: { pathname?: string }): React.ReactElement {
  const { locale, t } = useLocale();
  const theme: ThemeId = LOCKED_THEME;
  const [splashOpen, setSplashOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState<boolean>(false);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocId | null>(null);
  const [activeGeoPage, setActiveGeoPage] = useState<GeoPageConfig | null>(() =>
    findGeoPage(pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/'))
  );

  const [quoteId] = useState<string>(() => generateQuoteId());
  const [calculatorInput, setCalculatorInput] = useState<CalculatorInput>({
    guests: 30,
    meatId: 'kalb',
    setupId: 'buffet',
    extras: {
      bread_salad: false,
      drinks: false,
      dessert: false,
    },
    eventType: 'private',
    enterprise800Plus: false,
  });

  const calculatorResult = useMemo(
    () => calculateCateringQuote(calculatorInput),
    [calculatorInput]
  );

  // Lock signature Pure Black + Gold/Emerald theme class onto <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-limestone', 'theme-emerald-club');
    root.classList.add('theme-obsidian');
  }, []);

  // Delegated 60 FPS cursor spotlight tracker for .dcc-lux-card surfaces
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.(
        '.dcc-lux-card'
      ) as HTMLElement | null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${Math.round(e.clientX - rect.left)}px`);
      target.style.setProperty('--my', `${Math.round(e.clientY - rect.top)}px`);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Listen to URL hash changes for #impressum, #datenschutz, #ifs
  useEffect(() => {
    const handleHash = () => {
      const h = window.location.hash.toLowerCase();
      if (h === '#impressum') {
        setQuoteModalOpen(false);
        setActiveLegalDoc('impressum');
      } else if (h === '#datenschutz') {
        setQuoteModalOpen(false);
        setActiveLegalDoc('datenschutz');
      } else if (h === '#ifs') {
        setQuoteModalOpen(false);
        setActiveLegalDoc('ifs');
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleOpenQuoteModal = useCallback(() => {
    setActiveLegalDoc(null);
    setQuoteModalOpen(true);
  }, []);

  const handleOpenLegalModal = useCallback((docId: LegalDocId) => {
    setQuoteModalOpen(false);
    setActiveLegalDoc(docId);
  }, []);

  // Sync browser back/forward navigation for GEO sub-pages
  useEffect(() => {
    const onPopState = () => {
      setActiveGeoPage(findGeoPage(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update document title, meta description & canonical URL for GEO sub-pages
  useEffect(() => {
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const copy = activeGeoPage?.copy[locale];
    const slug = activeGeoPage?.slug ?? '';
    document.title = copy?.metaTitle ?? t.meta.title;
    if (desc) desc.content = copy?.metaDescription ?? t.meta.description;
    const url = SITE_ORIGIN + pagePath(slug, locale);
    if (canonical) canonical.href = url;
    for (const tag of document.querySelectorAll<HTMLLinkElement>('link[hreflang]')) {
      const language = tag.hreflang === 'x-default' ? 'de' : tag.hreflang as Locale;
      tag.href = SITE_ORIGIN + pagePath(slug, language);
    }
    const social = { title: document.title, description: desc?.content, url, locale: { de: 'de_DE', en: 'en_GB', tr: 'tr_TR' }[locale] };
    for (const [key, value] of Object.entries(social)) {
      const tag = document.querySelector<HTMLMetaElement>(`meta[property="og:${key}"]`);
      if (tag && value) tag.content = value;
    }
  }, [activeGeoPage, locale, t.meta.description, t.meta.title]);

  const handleNavigateGeo = useCallback((slug: string | null) => {
    const targetPath = slug ? `/${slug}` : '/';
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState({}, '', pagePath(slug ?? '', locale));
    }
    setActiveGeoPage(slug ? findGeoPage(targetPath) : null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [locale]);

  const handleApplyGalleryPreset = useCallback((preset: GalleryPreset) => {
    setCalculatorInput((prev) => ({
      ...prev,
      guests: preset.guests,
      meatId: preset.meatId,
      setupId: preset.setupId,
      eventType: preset.eventType,
      extras: preset.extras,
      enterprise800Plus: preset.guests > 800,
    }));
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', pagePath('', locale) + '#rechner');
        setActiveGeoPage(null);
      }
      window.requestAnimationFrame(() => {
        const el = document.getElementById('rechner');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }, [locale]);

  const handleDirectWhatsApp = useCallback(() => {
    const labels: QuoteBuildLabels = {
      meatName: t.calculator.steps.spits.items[calculatorInput.meatId].title,
      setupName: t.calculator.steps.setups.items[calculatorInput.setupId].title,
      extraNames: EXTRA_KEYS.filter((k) => calculatorInput.extras[k]).map(
        (k) => t.calculator.steps.extras.items[k].title
      ),
      eventTypeName:
        t.calculator.steps.guests.eventTypes[calculatorInput.eventType].label,
      enterpriseLabel: t.quoteModal.enterpriseBadge,
      quoteTitle: t.quoteTemplates.header,
      billingNote: t.receipt.duoAppliedNotice,
      guestsLabel: t.quoteTemplates.guestsLine,
      spitLabel: t.quoteTemplates.spitLine,
      setupLabel: t.quoteTemplates.setupLine,
      extrasLabel: t.quoteTemplates.extrasLine,
      noneLabel: t.quoteTemplates.noExtras,
      netLabel: t.quoteTemplates.subtotalNetLine,
      vatLabel: t.quoteTemplates.vatLine,
      grossLabel: t.quoteTemplates.totalGrossLine,
      perGuestLabel: t.quoteTemplates.perGuestNetLine,
      discountLabel: t.quoteTemplates.discountLine,
      contactHeading: t.quoteTemplates.contactHeader,
      nameLabel: t.quoteTemplates.nameLine,
      companyLabel: t.quoteTemplates.companyLine,
      emailLabel: t.quoteTemplates.emailLine,
      phoneLabel: t.quoteTemplates.phoneLine,
      dateLabel: t.quoteTemplates.eventDateLine,
      vatIdLabel: t.quoteTemplates.ustIdLine,
      notesLabel: t.quoteTemplates.notesLine,
      footerNote: t.quoteTemplates.closingLine,
    };

    const quoteText = buildQuoteText({
      quoteId,
      locale,
      input: calculatorInput,
      result: calculatorResult,
      labels,
    });
    const waUrl = buildWhatsAppUrl(quoteText);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }, [calculatorInput, calculatorResult, locale, quoteId, t]);

  const handleDismissSplash = useCallback(() => setSplashOpen(false), []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-primary)]">
      <IntroSplash
        isOpen={splashOpen}
        onDismiss={handleDismissSplash}
      />

      <Header onRequestQuote={handleOpenQuoteModal} />

      <main className="flex-1">
        {activeGeoPage ? (
          <GeoLandingPage
            page={activeGeoPage}
            onBackHome={() => handleNavigateGeo(null)}
            onSelectGeo={(slug) => handleNavigateGeo(slug)}
            onCalculatePreset={handleApplyGalleryPreset}
          />
        ) : (
          <>
            <Hero />
            <Calculator
              quoteId={quoteId}
              input={calculatorInput}
              result={calculatorResult}
              onChangeInput={setCalculatorInput}
              onOpenModal={handleOpenQuoteModal}
              onDirectWhatsApp={handleDirectWhatsApp}
            />

            <RevealSection>
              <Gallery onApplyPreset={handleApplyGalleryPreset} />
            </RevealSection>
            <RevealSection>
              <EventTimeline />
            </RevealSection>
            <RevealSection>
              <ProductionBento />
            </RevealSection>
            <RevealSection>
              <TrustReferences />
            </RevealSection>
            <RevealSection>
              <CorporateFaq onOpenQuoteModal={handleOpenQuoteModal} />
            </RevealSection>
          </>
        )}
      </main>

      <Footer
        theme={theme}
        onOpenLegal={handleOpenLegalModal}
        onNavigateGeo={handleNavigateGeo}
      />

      {quoteModalOpen && (
        <Suspense fallback={null}>
          <QuoteModal
            isOpen={quoteModalOpen}
            quoteId={quoteId}
            input={calculatorInput}
            result={calculatorResult}
            onClose={() => setQuoteModalOpen(false)}
          />
        </Suspense>
      )}

      {activeLegalDoc && (
        <Suspense fallback={null}>
          <LegalModal
            activeDoc={activeLegalDoc}
            onClose={() => setActiveLegalDoc(null)}
          />
        </Suspense>
      )}
    </div>
  );
}

export function App({ pathname, language }: { pathname?: string; language?: Locale } = {}): React.ReactElement {
  return (
    <LocaleProvider initialLocale={language}>
      <AppContent pathname={pathname} />
    </LocaleProvider>
  );
}

export default App;
