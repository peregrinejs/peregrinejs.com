import type Locale from '@src/Locale'

export const SITE_ORIGIN = 'https://peregrinejs.com'

/**
 * Returns where a page is on the site, given its path below the locale.
 */
export const getPagePath = (path: string, locale: Locale): string =>
  `/${locale}${path === '/' ? '' : path}`

/**
 * Returns the full URL of a page, given its path below the locale.
 */
// eslint-disable-next-line import/prefer-default-export
export const getPageUrl = (path: string, locale: Locale): string =>
  SITE_ORIGIN + getPagePath(path, locale)
