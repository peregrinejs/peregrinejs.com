import { defineConfig } from '@lingui/cli'
import { formatter } from '@lingui/format-po'

import { DEFAULT_LOCALE, LOCALES, PSEUDO_LOCALE } from './src/Locale'

const searchDir = '<rootDir>/src/components/docs/Layout/Search'

export default defineConfig({
  sourceLocale: DEFAULT_LOCALE,
  // Production builds find the pseudo-locale here too, but have no page in it.
  locales: [...new Set([...LOCALES, PSEUDO_LOCALE])],
  pseudoLocale: { locale: PSEUDO_LOCALE, prepend: '[', append: ']' },
  fallbackLocales: { default: DEFAULT_LOCALE },
  catalogs: [
    {
      path: '<rootDir>/src/locales/{locale}/messages',
      include: ['<rootDir>/src'],
      exclude: [`${searchDir}/**`],
    },
    // The only catalog that browsers download.
    {
      path: '<rootDir>/src/locales/{locale}/search',
      include: [searchDir],
    },
  ],
  format: formatter({ lineNumbers: false }),
})
