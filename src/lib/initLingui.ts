import type { I18n, Messages } from '@lingui/core'

import { setupI18n } from '@lingui/core'
import { setI18n } from '@lingui/react/server'

import type Locale from '@src/Locale'

import getLocale from '@src/lib/getLocale'

/**
 * Loads a catalog of `src/locales`.
 */
export const loadMessages = async (
  locale: Locale,
  catalog: 'messages' | 'search',
): Promise<Messages> => {
  const { messages } = (await import(
    `@src/locales/${locale}/${catalog}.po`
  )) as { messages: Messages }

  return messages
}

export const loadI18n = async (locale: Locale): Promise<I18n> =>
  setupI18n({
    locale,
    messages: { [locale]: await loadMessages(locale, 'messages') },
  })

/**
 * Lets server components translate text. Every page and layout must call this
 * first, because Next.js can render them separately.
 */
const initLingui = async (): Promise<I18n> => {
  const i18n = await loadI18n(await getLocale())

  setI18n(i18n)

  return i18n
}

export default initLingui
