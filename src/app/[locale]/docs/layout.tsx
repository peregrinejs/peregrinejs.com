import type { JSX } from 'react'
import type React from 'react'

import Main from '@src/components/docs/Layout/Main'
import Sidebar from '@src/components/docs/Layout/Sidebar'
import { listContent, loadContent } from '@src/lib/content'
import getLocale from '@src/lib/getLocale'
import initLingui from '@src/lib/initLingui'

export interface DocsLayoutProps {
  children: React.ReactNode
}

const DocsLayout = async ({
  children,
}: DocsLayoutProps): Promise<JSX.Element> => {
  await initLingui()

  const pageLocale = await getLocale()
  const titles = Object.fromEntries(
    await Promise.all(
      listContent('docs').map(async (page) => {
        const { frontmatter, locale } = await loadContent(
          `docs/${page}`,
          pageLocale,
        )

        return [page, { title: frontmatter.title, locale }] as const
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
