import type { Metadata } from 'next'
import type { JSX } from 'react'
import type React from 'react'

import SkipLink from '@src/components/SkipLink'
import { fontVariables } from '@src/fonts'
import '@src/styles/globals.css'

export const metadata: Metadata = {
  icons: '/peregrine.svg',
}

export interface RootLayoutProps {
  children: React.ReactNode
}

const RootLayout = ({ children }: RootLayoutProps): JSX.Element => (
  <html className={fontVariables} lang="en">
    <body>
      <SkipLink />
      {children}
    </body>
  </html>
)

export default RootLayout
