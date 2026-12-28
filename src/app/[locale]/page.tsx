import type { Metadata } from 'next'
import type { JSX } from 'react'

import Layout from '@src/components/Layout'
import getLocale from '@src/lib/getLocale'
import getPageMetadata from '@src/lib/getPageMetadata'
import Home from '@src/screens/Home'

export const generateMetadata = async (): Promise<Metadata> =>
  getPageMetadata({
    path: '/',
    locale: await getLocale(),
    description:
      'Add feature-rich web views to iOS and Android apps with Peregrine.',
  })

const HomePage = (): JSX.Element => (
  <Layout home>
    <Home />
  </Layout>
)

export default HomePage
