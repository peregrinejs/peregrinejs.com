import type { Metadata } from 'next'
import type { JSX } from 'react'

import type Platform from '@src/Platform'

import getMDXComponents from '@src/components/docs/mdxComponents'
import getDocsPage from '@src/lib/docs/getDocsPage'
import getDocsPages from '@src/lib/docs/getDocsPages'
import { getPageMetadata } from '@src/lib/site'
import { PLATFORMS, prettyPlatform } from '@src/Platform'

interface DocsPageParams {
  platform: Platform
  page: string[]
}

export interface DocsPageProps {
  params: Promise<DocsPageParams>
}

// All other paths are not found.
export const dynamicParams = false

export const generateStaticParams = async (): Promise<DocsPageParams[]> => {
  const pages = await getDocsPages()

  return PLATFORMS.flatMap((platform) =>
    pages.map((page) => ({ platform, page: page.split('/') })),
  )
}

export const generateMetadata = async ({
  params,
}: DocsPageProps): Promise<Metadata> => {
  const { platform, page } = await params
  const path = page.join('/')
  const { frontmatter } = await getDocsPage(path)

  return getPageMetadata({
    path: `/docs/${platform}/${path}`,
    title: frontmatter.title,
    siteName: `Peregrine for ${prettyPlatform(platform)}`,
    // MDX only fills in the platform in the body of the page.
    description: frontmatter.description.replace(
      /\{platform\}/g,
      prettyPlatform(platform),
    ),
  })
}

const DocsPage = async ({ params }: DocsPageProps): Promise<JSX.Element> => {
  const { platform, page } = await params
  const { default: Content } = await getDocsPage(page.join('/'))

  return (
    <>
      <Content
        components={getMDXComponents(platform)}
        platform={prettyPlatform(platform)}
        platformLanguage={platform === 'ios' ? 'Swift' : 'Kotlin'}
      />
      {/* When it opens a page, Next.js only scrolls to the top if the page
          itself is out of view. The title above it belongs to the layout, so
          this extends the page to the top of the document. */}
      <div className="absolute top-0" />
    </>
  )
}

export default DocsPage
