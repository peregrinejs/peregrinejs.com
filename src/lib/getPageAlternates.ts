import type Locale from '@src/Locale'

import { getPageLocales } from '@src/lib/content'
import { getPageUrl, SITE_ORIGIN } from '@src/lib/site'
import { DEFAULT_LOCALE } from '@src/Locale'

export interface PageAlternates {
  canonical: string
  languages?: Record<string, string>
}

/**
 * Lists the translations of a page for search engines, if it has any.
 */
const getLanguages = (
  path: string,
  locales: Locale[],
): Record<string, string> | undefined =>
  locales.length > 1
    ? {
        ...Object.fromEntries(
          locales.map((locale) => [locale, getPageUrl(path, locale)]),
        ),
        // The home page without a locale chooses the visitor's language. Other
        // pages could lead to one that isn't translated, so they use English.
        'x-default':
          path === '/' ? `${SITE_ORIGIN}/` : getPageUrl(path, DEFAULT_LOCALE),
      }
    : undefined

/**
 * Returns the URLs of a page for search engines, given its path below the
 * locale.
 */
export default function getPageAlternates(
  path: string,
  locale: Locale,
): PageAlternates {
  const locales = getPageLocales(path)

  // Without a translation, this is a copy of the English page.
  return locales.includes(locale)
    ? {
        canonical: getPageUrl(path, locale),
        languages: getLanguages(path, locales),
      }
    : { canonical: getPageUrl(path, DEFAULT_LOCALE) }
}
