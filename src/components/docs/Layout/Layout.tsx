import type { JSX } from 'react'
import type React from 'react'

import type Platform from '@src/Platform'

import PageHead from '@src/components/PageHead'
import SkipLink from '@src/components/SkipLink'
import useFrontmatterContext from '@src/lib/docs/useFrontmatterContext'
import { prettyPlatform } from '@src/Platform'

import Main from './Main'
import Sidebar from './Sidebar'

export interface LayoutProps {
  children: React.ReactNode
  platform: Platform
}

const Layout = ({ children, platform }: LayoutProps): JSX.Element => {
  const { title, description } = useFrontmatterContext()

  return (
    <>
      <PageHead
        description={description}
        siteName={`Peregrine for ${prettyPlatform(platform)}`}
        title={title}
      />
      <SkipLink />
      <div className="flex min-h-screen flex-col bg-contentbg sm:flex-row">
        <div>
          <Sidebar />
        </div>
        <div className="min-w-0 flex-1 p-5 sm:px-7 sm:pt-0 sm:pb-7 xl:px-12 xl:pb-12">
          <Main>{children}</Main>
        </div>
      </div>
    </>
  )
}

export default Layout
