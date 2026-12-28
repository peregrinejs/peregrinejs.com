import type { JSX } from 'react'
import type React from 'react'

import Main from '@src/components/docs/Layout/Main'
import Sidebar from '@src/components/docs/Layout/Sidebar'
import getDocsPage from '@src/lib/docs/getDocsPage'
import getDocsPages from '@src/lib/docs/getDocsPages'

export interface DocsLayoutProps {
  children: React.ReactNode
}

const DocsLayout = async ({
  children,
}: DocsLayoutProps): Promise<JSX.Element> => {
  const pages = await getDocsPages()
  const titles = Object.fromEntries(
    await Promise.all(
      pages.map(async (page) => {
        const { frontmatter } = await getDocsPage(page)

        return [page, frontmatter.title] as const
      }),
    ),
  )

  return (
    <div className="flex min-h-screen flex-col bg-contentbg sm:flex-row">
      <div>
        <Sidebar />
      </div>
      <div className="min-w-0 flex-1 p-5 sm:px-7 sm:pt-0 sm:pb-7 xl:px-12 xl:pb-12">
        <Main titles={titles}>{children}</Main>
      </div>
    </div>
  )
}

export default DocsLayout
