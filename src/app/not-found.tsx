import type { Metadata } from 'next'
import type { JSX } from 'react'

import { MAIN_ID } from '@src/components/SkipLink'

export const metadata: Metadata = {
  title: '404: This page could not be found',
}

const NotFoundPage = (): JSX.Element => (
  <main
    className="flex h-screen items-center justify-center gap-5 outline-none"
    id={MAIN_ID}
    tabIndex={-1}
  >
    <h1 className="m-0 text-2xl">404</h1>
    <p className="m-0 text-sm">This page could not be found.</p>
  </main>
)

export default NotFoundPage
