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

try {
  const { App } = await server.ssrLoadModule('/src/App.tsx');
  const { DICTIONARIES, SUPPORTED_LOCALES } = await server.ssrLoadModule('/src/i18n/index.ts');
  const { GEO_PAGES } = await server.ssrLoadModule('/src/data/geoPages.ts');
  const { SITE_ORIGIN, pagePath } = await server.ssrLoadModule('/src/domain/pageUrl.ts');
  const sitemap = [];
  for (const language of SUPPORTED_LOCALES) {
    await mkdir('dist/pages/' + language, { recursive: true });
    for (const page of [null, ...GEO_PAGES]) {
      const slug = page?.slug ?? '';
      const url = SITE_ORIGIN + pagePath(slug, language);
      const copy = page?.copy[language];
      const title = copy?.metaTitle ?? DICTIONARIES[language].meta.title;
      const description = copy?.metaDescription ?? DICTIONARIES[language].meta.description;
      const dom = new JSDOM(template);
      const doc = dom.window.document;
      doc.documentElement.lang = language;
      doc.title = title;
      doc.querySelector('meta[name="description"]').content = description;
      doc.querySelector('link[rel="canonical"]').href = url;
      for (const link of doc.querySelectorAll('link[hreflang]')) {
        link.href = SITE_ORIGIN + pagePath(slug, link.hreflang === 'x-default' ? 'de' : link.hreflang);
      }
      const social = { title, description, url, locale: { de: 'de_DE', en: 'en_GB', tr: 'tr_TR' }[language] };
      for (const [key, value] of Object.entries(social)) {
        doc.querySelector(`meta[property="og:${key}"]`).content = value;
      }
      doc.getElementById('root').innerHTML = renderToStaticMarkup(createElement(App, { pathname: '/' + slug, language }));
      const output = !slug && language === 'de' ? 'dist/index.html' : `dist/pages/${language}/${slug || 'index'}.html`;
      await writeFile(output, dom.serialize());
      sitemap.push('<url><loc>' + url + '</loc></url>');
      dom.window.close();
    }
  }
  await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + sitemap.join('\n') + '\n</urlset>\n');
} finally {
  await server.close();
}
