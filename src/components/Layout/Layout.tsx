import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'

import Footer from '@src/components/Footer'
import Header from '@src/components/Header'

import HeroImage from './HeroImage'

export interface LayoutProps {
  home?: boolean
  children: React.ReactNode
}

const Layout = ({ home = false, children }: LayoutProps): JSX.Element => {
  return (
    <div className="grid min-h-screen grid-cols-1 grid-rows-[1fr_auto] *:w-full">
      <div className={clsx('bg-contentbg', home && 'relative isolate')}>
        {home ? <HeroImage /> : null}
        <div
          className={clsx(
            'mx-auto max-w-[1440px]',
            home && 'sm:absolute sm:inset-x-0 sm:top-0',
          )}
        >
          <Header home={home} />
        </div>
        <div className="mx-auto max-w-[1440px]">{children}</div>
      </div>
      <Footer />
    </div>
  )
}

export default Layout
