import type { JSX } from 'react'
import type React from 'react'

import Head from 'next/head'

import card from '@public/card.png'

import type Platform from '@src/Platform'

import Box from '@src/components/Box'
import useFrontmatterContext from '@src/lib/docs/useFrontmatterContext'
import { prettyPlatform } from '@src/Platform'
import { styled } from '@src/stitches.config'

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
      <Root>
        <Box>
          <Sidebar />
        </Box>
        <Container>
          <Main>{children}</Main>
        </Container>
      </Root>
    </>
  )
}

const Root = styled(Box, {
  'display': 'flex',
  'flexDirection': 'column',
  'minHeight': '100vh',
  'backgroundColor': 'rgb($contentbg)',

  '@md': {
    flexDirection: 'row',
  },
})

const Container = styled(Box, {
  'display': 'grid',
  'gridTemplate': '"main" auto/1fr',
  'flex': 1,
  'padding': '$headerPadding',

  '@md': {
    padding: '$contentPaddingMd',
  },

  '@lg': {
    padding: '$contentPaddingLg',
  },
})

export default Layout
