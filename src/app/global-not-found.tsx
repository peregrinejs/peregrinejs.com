import type { Metadata } from 'next'
import type { JSX } from 'react'

import { msg } from '@lingui/core/macro'

import NotFound from '@src/components/NotFound'
import { fontVariables } from '@src/fonts'
import { loadI18n } from '@src/lib/initLingui'
import { DEFAULT_LOCALE, LOCALES } from '@src/Locale'
import '@src/styles/globals.css'

export const metadata: Metadata = {
  icons: '/peregrine.svg',
}

const NotFoundPage = async (): Promise<JSX.Element> => {
  const translations = await Promise.all(
    LOCALES.map(async (locale) => {
      const i18n = await loadI18n(locale)

      return [
        locale,
        {
          title: i18n._(msg`404: This page could not be found`),
          message: i18n._(msg`This page could not be found.`),
          skip: i18n._(msg`Skip to main content`),
        },
      ] as const
    }),
  )

  return (
    <html className={fontVariables} lang={DEFAULT_LOCALE}>
      <body>
        <NotFound translations={Object.fromEntries(translations)} />
      </body>
    </html>
  )
}

export default NotFoundPage
