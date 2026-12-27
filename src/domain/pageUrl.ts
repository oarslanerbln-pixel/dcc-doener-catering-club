import type { Locale } from '../types/i18n';

export const SITE_ORIGIN = 'https://www.doenercateringclub.de';

export function pagePath(slug: string, locale: Locale): string {
  return '/' + slug + (locale === 'de' ? '' : '?lang=' + locale);
}
