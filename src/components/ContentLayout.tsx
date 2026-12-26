import type { JSX } from 'react'

import React from 'react'

import type { LayoutProps } from '@src/components/Layout'

import Content from '@src/components/Content'
import Layout from '@src/components/Layout'
import { MAIN_ID } from '@src/components/SkipLink'

const ContentLayout = ({ children, ...props }: LayoutProps): JSX.Element => {
  return (
    <Layout {...props}>
      <main className="outline-none" id={MAIN_ID} tabIndex={-1}>
        <Content>{children}</Content>
      </main>
    </Layout>
  )
}

export default ContentLayout
