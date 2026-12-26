import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'
import Head from 'next/head'
import { useRouter } from 'next/router'

import background from '@public/background.avif'
import background2x from '@public/background@2x.avif'

import Footer from '@src/components/Footer'
import Header from '@src/components/Header'
import PageHead from '@src/components/PageHead'
import SkipLink from '@src/components/SkipLink'

import heroPlaceholder from './heroPlaceholder'

// The hero image is a CSS variable because its URLs come from the image import.
const heroStyle = {
  '--hero-image': [
    `linear-gradient(
      in srgb,
      color-mix(in srgb, var(--color-contentbg) 52%, transparent) 33vh,
      color-mix(in srgb, var(--color-contentbg) 85%, transparent) 80vh,
      var(--color-contentbg) min(100vh, ${background2x.height}px)
    )`,
    `image-set(url(${background.src}) 1x, url(${background2x.src}) 2x)`,
    `url(${heroPlaceholder})`,
  ].join(', '),
  '--hero-size': `${background.width}px ${background.height}px`,
} as React.CSSProperties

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
      {isHome ? (
        <Head>
          {/* The same images and breakpoint (`sm`) as the hero background. */}
          <link
            as="image"
            fetchPriority="high"
            imageSrcSet={`${background.src} 1x, ${background2x.src} 2x`}
            media="(min-width: 40rem)"
            rel="preload"
            type="image/avif"
          />
        </Head>
      ) : null}
      <SkipLink />
      <div className="grid min-h-screen grid-cols-1 grid-rows-[1fr_auto] *:w-full">
        <div
          className={clsx(
            'bg-contentbg',
            isHome &&
              'sm:bg-(image:--hero-image) sm:bg-size-(--hero-size) sm:bg-top sm:bg-no-repeat',
          )}
          style={isHome ? heroStyle : undefined}
        >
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
