import type { Metadata } from 'next'
import type { JSX } from 'react'

import SkipLink, { MAIN_ID } from '@src/components/SkipLink'
import { fontVariables } from '@src/fonts'
import { DEFAULT_LOCALE } from '@src/Locale'
import '@src/styles/globals.css'

export const metadata: Metadata = {
  title: '404: This page could not be found',
  icons: '/peregrine.svg',
}

/**
 * The 404 page of all URLs. It isn't below a locale, so it is in English.
 */
const NotFoundPage = (): JSX.Element => (
  <html className={fontVariables} lang={DEFAULT_LOCALE}>
    <body>
      <SkipLink />
      <main
        className="flex h-screen items-center justify-center gap-5 outline-none"
        id={MAIN_ID}
        tabIndex={-1}
      >
        <h1 className="m-0 text-2xl">404</h1>
        <p className="m-0 text-sm">This page could not be found.</p>
      </main>
    </body>
  </html>
)

export default NotFoundPage
