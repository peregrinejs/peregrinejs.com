import type { LanguageLocale } from './locales.mjs'

import { isLanguageLocale } from './locales.mjs'

const getNavigatorLocale = (): LanguageLocale | null => {
  const navigatorLocale =
    typeof navigator === 'undefined' ? null : navigator.language.slice(0, 2)

  return navigatorLocale && isLanguageLocale(navigatorLocale)
    ? navigatorLocale
    : null
}

export default getNavigatorLocale
