import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';

const template = await readFile('dist/index.html', 'utf8');
const server = await createServer({
  configFile: false,
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
  esbuild: { jsx: 'automatic' },
});

const OG_LOCALES = {
  de: 'de_DE',
  en: 'en_GB',
  tr: 'tr_TR',
};

const HOME_BREADCRUMB = {
  de: 'Startseite',
  en: 'Home',
  tr: 'Ana Sayfa',
};

const AREA_SERVED = [
  { '@type': 'City', name: 'Berlin' },
  { '@type': 'City', name: 'Potsdam' },
  { '@type': 'State', name: 'Brandenburg' },
  { '@type': 'City', name: 'Leipzig' },
  { '@type': 'City', name: 'Dresden' },
  { '@type': 'City', name: 'Hamburg' },
  { '@type': 'City', name: 'Hannover' },
];

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function buildStructuredData({
  siteOrigin,
  language,
  url,
  homeUrl,
  title,
  description,
  imageUrl,
  page,
  dict,
  meatCatalog,
  setupCatalog,
  brandMeta,
}) {
  const brandId = `${siteOrigin}/#brand`;
  const websiteId = `${siteOrigin}/#website`;
  const pageId = `${url}#webpage`;

  const offerItems = [
    ...meatCatalog.map((item) => ({
      '@type': 'Offer',
      name: dict.calculator.steps.spits.items[item.id].title,
      description: dict.calculator.steps.spits.items[item.id].description,
      price: item.pricePerGuest.toFixed(2),
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: item.pricePerGuest.toFixed(2),
        priceCurrency: 'EUR',
        valueAddedTaxIncluded: false,
      },
    })),
    ...setupCatalog.map((item) => ({
      '@type': 'Offer',
      name: dict.calculator.steps.setups.items[item.id].title,
      description: dict.calculator.steps.setups.items[item.id].description,
      price: item.flatFeeNet.toFixed(2),
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: item.flatFeeNet.toFixed(2),
        priceCurrency: 'EUR',
        valueAddedTaxIncluded: false,
      },
    })),
  ];

  const faqEntries = page
    ? page.copy[language].qa.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      }))
    : dict.faq.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      }));

  const graph = [
    {
      '@type': ['FoodEstablishment', 'LocalBusiness'],
      '@id': brandId,
      additionalType: 'https://schema.org/Catering',
      url: `${siteOrigin}/`,
      name: 'DCC Döner Catering Club Berlin',
      alternateName: ['DCC Berlin', 'Döner Catering Club'],
      description: dict.meta.description,
      logo: `${siteOrigin}/icon-512.png`,
      image: `${siteOrigin}/og-image.png`,
      telephone: brandMeta.phoneDisplay,
      email: brandMeta.email,
      servesCuisine: ['Berlin Döner', 'Turkish', 'Halal', 'Vegetarian'],
      priceRange: '€€',
      areaServed: AREA_SERVED,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: brandMeta.phoneDisplay,
        email: brandMeta.email,
        contactType: 'reservations',
        areaServed: 'DE',
        availableLanguage: ['de', 'en', 'tr'],
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: dict.calculator.title,
        itemListElement: offerItems,
      },
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${siteOrigin}/`,
      name: 'DCC Döner Catering Club Berlin',
      inLanguage: ['de', 'en', 'tr'],
      publisher: { '@id': brandId },
    },
    {
      '@type': 'WebPage',
      '@id': pageId,
      url,
      name: title,
      description,
      inLanguage: language,
      isPartOf: { '@id': websiteId },
      about: { '@id': brandId },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: imageUrl,
      },
    },
  ];

  if (page) {
    graph.push(
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: page.copy[language].headline,
        description: page.copy[language].lead,
        serviceType: 'Live Döner Event Catering',
        provider: { '@id': brandId },
        areaServed: AREA_SERVED,
        image: imageUrl,
        offers: {
          '@type': 'AggregateOffer',
          lowPrice: '14.50',
          highPrice: '21.50',
          priceCurrency: 'EUR',
          offerCount: String(meatCatalog.length),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: HOME_BREADCRUMB[language],
            item: homeUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: page.copy[language].navLabel,
            item: url,
          },
        ],
      }
    );
  }

  if (faqEntries.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqEntries,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

try {
  const { App } = await server.ssrLoadModule('/src/App.tsx');
  const { DICTIONARIES, SUPPORTED_LOCALES } = await server.ssrLoadModule('/src/i18n/index.ts');
  const { GEO_PAGES } = await server.ssrLoadModule('/src/data/geoPages.ts');
  const { BRAND_METADATA, MEAT_CATALOG, SETUP_CATALOG } = await server.ssrLoadModule('/src/data/catalog.ts');
  const { SITE_ORIGIN, pagePath } = await server.ssrLoadModule('/src/domain/pageUrl.ts');

  const lastmod = new Date().toISOString().slice(0, 10);
  const sitemapEntries = [];

  for (const language of SUPPORTED_LOCALES) {
    await mkdir('dist/pages/' + language, { recursive: true });
    for (const page of [null, ...GEO_PAGES]) {
      const slug = page?.slug ?? '';
      const url = SITE_ORIGIN + pagePath(slug, language);
      const homeUrl = SITE_ORIGIN + pagePath('', language);
      const copy = page?.copy[language];
      const dict = DICTIONARIES[language];
      const title = copy?.metaTitle ?? dict.meta.title;
      const description = copy?.metaDescription ?? dict.meta.description;
      const imagePath = page?.image ?? '/og-image.png';
      const imageUrl = SITE_ORIGIN + imagePath;

      const dom = new JSDOM(template);
      const doc = dom.window.document;
      doc.documentElement.lang = language;
      doc.title = title;

      const setMeta = (selector, content) => {
        const el = doc.querySelector(selector);
        if (el && content) el.setAttribute('content', content);
      };

      setMeta('meta[name="description"]', description);
      doc.querySelector('link[rel="canonical"]')?.setAttribute('href', url);

      for (const link of doc.querySelectorAll('link[hreflang]')) {
        const langAttr = link.getAttribute('hreflang');
        link.setAttribute(
          'href',
          SITE_ORIGIN + pagePath(slug, langAttr === 'x-default' ? 'de' : langAttr)
        );
      }

      setMeta('meta[property="og:title"]', title);
      setMeta('meta[property="og:description"]', description);
      setMeta('meta[property="og:url"]', url);
      setMeta('meta[property="og:locale"]', OG_LOCALES[language]);
      setMeta('meta[property="og:image"]', imageUrl);
      setMeta('meta[property="og:image:alt"]', title);
      setMeta('meta[name="twitter:title"]', title);
      setMeta('meta[name="twitter:description"]', description);
      setMeta('meta[name="twitter:image"]', imageUrl);

      const altLocales = SUPPORTED_LOCALES.filter((l) => l !== language).map(
        (l) => OG_LOCALES[l]
      );
      const altTags = Array.from(doc.querySelectorAll('meta[property="og:locale:alternate"]'));
      altTags.forEach((tag, idx) => {
        if (altLocales[idx]) tag.setAttribute('content', altLocales[idx]);
      });

      const schemaData = buildStructuredData({
        siteOrigin: SITE_ORIGIN,
        language,
        url,
        homeUrl,
        title,
        description,
        imageUrl,
        page,
        dict,
        meatCatalog: MEAT_CATALOG,
        setupCatalog: SETUP_CATALOG,
        brandMeta: BRAND_METADATA,
      });

      const ldScript = doc.querySelector('script[type="application/ld+json"]');
      if (ldScript) {
        ldScript.textContent = JSON.stringify(schemaData);
      }

      doc.getElementById('root').innerHTML = renderToStaticMarkup(
        createElement(App, { pathname: '/' + slug, language })
      );

      const output =
        !slug && language === 'de'
          ? 'dist/index.html'
          : `dist/pages/${language}/${slug || 'index'}.html`;
      await writeFile(output, dom.serialize());

      const alternates = [
        ...SUPPORTED_LOCALES.map(
          (altLang) =>
            `    <xhtml:link rel="alternate" hreflang="${altLang}" href="${escapeXml(
              SITE_ORIGIN + pagePath(slug, altLang)
            )}" />`
        ),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(
          SITE_ORIGIN + pagePath(slug, 'de')
        )}" />`,
      ].join('\n');

      sitemapEntries.push(
        `  <url>\n` +
          `    <loc>${escapeXml(url)}</loc>\n` +
          `    <lastmod>${lastmod}</lastmod>\n` +
          `    <priority>${slug ? '0.9' : '1.0'}</priority>\n` +
          `${alternates}\n` +
          `    <image:image>\n` +
          `      <image:loc>${escapeXml(imageUrl)}</image:loc>\n` +
          `      <image:title>${escapeXml(title)}</image:title>\n` +
          `    </image:image>\n` +
          `  </url>`
      );

      dom.window.close();
    }
  }

  const sitemapXml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n` +
    `        xmlns:xhtml="http://www.w3.org/1999/xhtml"\n` +
    `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
    sitemapEntries.join('\n') +
    `\n</urlset>\n`;

  await writeFile('dist/sitemap.xml', sitemapXml);
  await writeFile('public/sitemap.xml', sitemapXml);
} finally {
  await server.close();
}
