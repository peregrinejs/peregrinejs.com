export const SITE_ORIGIN = 'https://peregrinejs.com'

/**
 * Returns the canonical URL of a page, given its path without a locale prefix.
 */
export const getPageUrl = (path: string): string =>
  `${SITE_ORIGIN}/en${path === '/' ? '' : path}`
