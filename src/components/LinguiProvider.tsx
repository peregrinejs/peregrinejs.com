'use client'

import type { Messages } from '@lingui/core'
import type { JSX } from 'react'
import type React from 'react'

import { setupI18n } from '@lingui/core'
import { I18nProvider } from '@lingui/react'
import { useMemo } from 'react'

import type Locale from '@src/Locale'

export interface LinguiProviderProps {
  locale: Locale
  messages: Messages
  children: React.ReactNode
}

/**
 * Lets client components translate text. Browsers download the messages and
 * Lingui, so give client components translated text as props if they only need a
 * few words.
 */
const LinguiProvider = ({
  locale,
  messages,
  children,
}: LinguiProviderProps): JSX.Element => {
  const i18n = useMemo(
    () => setupI18n({ locale, messages: { [locale]: messages } }),
    [locale, messages],
  )

  return <I18nProvider i18n={i18n}>{children}</I18nProvider>
}

export default LinguiProvider
