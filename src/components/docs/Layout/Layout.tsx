import type { JSX } from 'react'
import type React from 'react'

import Head from 'next/head'

import card from '@public/card.png'

import type Platform from '@src/Platform'

import useFrontmatterContext from '@src/lib/docs/useFrontmatterContext'
import { prettyPlatform } from '@src/Platform'

import Main from './Main'
import Sidebar from './Sidebar'

export interface LayoutProps {
  children: React.ReactNode
  platform: Platform
}

const Layout = ({
  children,
  platform: platformProp,
}: LayoutProps): JSX.Element => {
  const { title: titleProp, description } = useFrontmatterContext()

  const platform = prettyPlatform(platformProp)
  const title = titleProp
    ? `${titleProp} | Peregrine for ${platform}`
    : `Peregrine for ${platform}`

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
      <div className="flex min-h-screen flex-col bg-contentbg md:flex-row">
        <div>
          <Sidebar />
        </div>
        <div className="grid flex-1 grid-cols-[1fr] grid-rows-[auto] p-header md:px-content-md md:pt-0 md:pb-content-md lg:px-content-lg lg:pb-content-lg">
          <Main>{children}</Main>
        </div>
      </div>
    </>
  )
}

export default Layout
