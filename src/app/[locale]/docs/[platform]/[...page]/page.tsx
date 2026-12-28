import type { Metadata } from 'next'
import type { JSX } from 'react'

import type Platform from '@src/Platform'

import ContentLanguage from '@src/components/ContentLanguage'
import getMDXComponents from '@src/components/docs/mdxComponents'
import { listContent, loadContent } from '@src/lib/content'
import getLocale from '@src/lib/getLocale'
import getPageMetadata from '@src/lib/getPageMetadata'
import { PLATFORMS, prettyPlatform } from '@src/Platform'

interface DocsPageParams {
  platform: Platform
  page: string[]
}

export interface DocsPageProps {
  params: Promise<DocsPageParams>
}

export const generateStaticParams = (): DocsPageParams[] => {
  const pages = listContent('docs')

  return PLATFORMS.flatMap((platform) =>
    pages.map((page) => ({ platform, page: page.split('/') })),
  )
}

export const generateMetadata = async ({
  params,
}: DocsPageProps): Promise<Metadata> => {
  const { platform, page } = await params
  const path = page.join('/')
  const locale = await getLocale()
  const { frontmatter } = await loadContent(`docs/${path}`, locale)

  return getPageMetadata({
    path: `/docs/${platform}/${path}`,
    locale,
    title: frontmatter.title,
    siteName: `Peregrine for ${prettyPlatform(platform)}`,
    // MDX only fills in the platform in the body of the page.
    description: frontmatter.description.replace(/\{platform\}/g, () =>
      prettyPlatform(platform),
    ),
  })
}

const DocsPage = async ({ params }: DocsPageProps): Promise<JSX.Element> => {
  const { platform, page } = await params
  const { default: Content, locale } = await loadContent(
    `docs/${page.join('/')}`,
    await getLocale(),
  )

  return (
    <>
      <ContentLanguage locale={locale}>
        <Content
          components={getMDXComponents(platform)}
          platform={prettyPlatform(platform)}
          platformLanguage={platform === 'ios' ? 'Swift' : 'Kotlin'}
        />
      </ContentLanguage>
      {/* When it opens a page, Next.js only scrolls to the top if the page
          itself is out of view. The title above it belongs to the layout, so
          this extends the page to the top of the document. */}
      <div className="absolute top-0" />
    </>
  )
}

export default DocsPage
