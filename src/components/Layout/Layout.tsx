import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'
import { useRouter } from 'next/router'

import Footer from '@src/components/Footer'
import Header from '@src/components/Header'
import PageHead from '@src/components/PageHead'
import SkipLink from '@src/components/SkipLink'

import HeroImage from './HeroImage'

export interface LayoutProps {
  title?: string
  description?: string
  children: React.ReactNode
}

const Layout = ({ title, description, children }: LayoutProps): JSX.Element => {
  const { route } = useRouter()

  const isHome = route === '/'

  return (
    <>
      <PageHead description={description} title={title} />
      <SkipLink />
      <div className="grid min-h-screen grid-cols-1 grid-rows-[1fr_auto] *:w-full">
        <div className={clsx('bg-contentbg', isHome && 'relative isolate')}>
          {isHome ? <HeroImage /> : null}
          <div
            className={clsx(
              'mx-auto max-w-[1440px]',
              isHome && 'sm:absolute sm:inset-x-0 sm:top-0',
            )}
          >
            <Header home={isHome} />
          </div>
          <div className="mx-auto max-w-[1440px]">{children}</div>
        </div>
        <Footer />
      </div>
    </>
  )
}

export default Layout
