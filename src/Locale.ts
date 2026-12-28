/**
 * The languages of the site, which are the first part of every URL. To add one,
 * see the README.
 */
export const LOCALES = ['en'] as const

/** Used when a visitor's language or a translation is missing. */
export const DEFAULT_LOCALE: Locale = 'en'

type Locale = (typeof LOCALES)[number]

// Node.js also runs this file, and can only remove exports marked as types.
export type { Locale as default }
