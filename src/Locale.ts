/**
 * The languages of the site, which are the first part of every URL. To add one,
 * see the README.
 */
const PUBLIC_LOCALES = ['en'] as const

/**
 * English with accents, to find text that can't be translated. It only exists in
 * development and tests, never in builds.
 */
export const PSEUDO_LOCALE = 'en-XA'

export const LOCALES: readonly Locale[] =
  process.env.NODE_ENV === 'production'
    ? PUBLIC_LOCALES
    : [...PUBLIC_LOCALES, PSEUDO_LOCALE]

/** Used when a visitor's language or a translation is missing. */
export const DEFAULT_LOCALE: Locale = 'en'

type Locale = (typeof PUBLIC_LOCALES)[number] | typeof PSEUDO_LOCALE

// Node.js also runs this file, and can only remove exports marked as types.
export type { Locale as default }
