import type { Metadata } from 'next'
import type { JSX } from 'react'
import type React from 'react'

import type Locale from '@src/Locale'

import SkipLink from '@src/components/SkipLink'
import { fontVariables } from '@src/fonts'
import getLocale from '@src/lib/getLocale'
import { LOCALES } from '@src/Locale'
import '@src/styles/globals.css'

export const metadata: Metadata = {
  icons: '/peregrine.svg',
}

export interface RootLayoutProps {
  children: React.ReactNode
}

// All other locales, and paths that the pages below don't list, are not found.
export const dynamicParams = false

export const generateStaticParams = (): { locale: Locale }[] =>
  LOCALES.map((locale) => ({ locale }))

const RootLayout = async ({
  children,
}: RootLayoutProps): Promise<JSX.Element> => (
  <html className={fontVariables} lang={await getLocale()}>
    <body>
      <SkipLink />
      {children}
    </body>
  </html>
)

export default RootLayout
