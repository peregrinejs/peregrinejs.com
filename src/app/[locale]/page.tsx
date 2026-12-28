import type { Metadata } from 'next'
import type { JSX } from 'react'

import { msg } from '@lingui/core/macro'

import Layout from '@src/components/Layout'
import getPageMetadata from '@src/lib/getPageMetadata'
import initLingui from '@src/lib/initLingui'
import Home from '@src/screens/Home'

export const generateMetadata = async (): Promise<Metadata> => {
  const i18n = await initLingui()

  return getPageMetadata({
    path: '/',
    i18n,
    description: i18n._(
      msg`Add feature-rich web views to iOS and Android apps with Peregrine.`,
    ),
  })
}

const HomePage = async (): Promise<JSX.Element> => {
  await initLingui()

  return (
    <Layout home>
      <Home />
    </Layout>
  )
}

export default HomePage
