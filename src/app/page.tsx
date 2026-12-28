import type { JSX } from 'react'

import Layout from '@src/components/Layout'
import { getPageMetadata } from '@src/lib/site'
import Home from '@src/screens/Home'

export const metadata = getPageMetadata({
  path: '/',
  description:
    'Add feature-rich web views to iOS and Android apps with Peregrine.',
})

const HomePage = (): JSX.Element => (
  <Layout home>
    <Home />
  </Layout>
)

export default HomePage
