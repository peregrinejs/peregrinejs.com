import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'
import Head from 'next/head'
import { useRouter } from 'next/router'

import background from '@public/background.jpg'
import card from '@public/card.png'

import Footer from '@src/components/Footer'
import Header from '@src/components/Header'

// The hero image is a CSS variable because its URLs come from the image import.
const heroStyle = {
  '--hero-image': [
    `linear-gradient(
      in srgb,
      color-mix(in srgb, var(--color-contentbg) 25%, transparent) 0vh,
      color-mix(in srgb, var(--color-contentbg) 85%, transparent) 80vh,
      var(--color-contentbg) min(100vh, ${background.height}px)
    )`,
    `url(${background.src})`,
    background.blurDataURL ? `url(${background.blurDataURL})` : null,
  ]
    .filter(Boolean)
    .join(', '),
  '--hero-size': `${background.width / 2}px ${background.height / 2}px`,
} as React.CSSProperties

export interface LayoutProps {
  title?: string
  description?: string
  children: React.ReactNode
}

const Layout = ({
  title: titleProp,
  description,
  children,
}: LayoutProps): JSX.Element => {
  const { route } = useRouter()

  const title = titleProp ? `${titleProp} | Peregrine` : 'Peregrine'
  const isHome = route === '/'

  return (
    <>
      <Head>
        <title>{title}</title>
        {description ? <meta content={description} name="description" /> : null}
        <meta content="summary_large_image" name="twitter:card" />
        <meta content="@Peregrine_JS" name="twitter:site" />
        <meta
          content={
            titleProp ? title : 'Peregrine: build truly artisanal hybrid apps'
          }
          name="twitter:title"
        />
        {description ? (
          <meta content={description} name="twitter:description" />
        ) : null}
        <meta
          content={`https://peregrinejs.com${card.src}`}
          name="twitter:image"
        />
      </Head>
      <div className="grid min-h-screen grid-rows-[1fr_auto] *:w-full">
        <div
          className={clsx(
            'bg-contentbg',
            isHome &&
              'md:bg-(image:--hero-image) md:bg-size-(--hero-size) md:bg-position-[center_top] md:bg-no-repeat',
          )}
          style={isHome ? heroStyle : undefined}
        >
          <div
            className={clsx(
              'mx-auto max-w-[1440px]',
              isHome && 'md:absolute md:inset-x-0 md:top-0',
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
