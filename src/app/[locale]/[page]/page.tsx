import type { Metadata } from 'next'
import type { JSX } from 'react'

import ContentLanguage from '@src/components/ContentLanguage'
import ContentLayout from '@src/components/ContentLayout'
import { listContent, loadContent } from '@src/lib/content'
import getLocale from '@src/lib/getLocale'
import getPageMetadata from '@src/lib/getPageMetadata'

interface ContentPageParams {
  page: string
}

export interface ContentPageProps {
  params: Promise<ContentPageParams>
}

export const generateStaticParams = (): ContentPageParams[] =>
  listContent('pages').map((page) => ({ page }))

export const generateMetadata = async ({
  params,
}: ContentPageProps): Promise<Metadata> => {
  const { page } = await params
  const locale = await getLocale()
  const { frontmatter } = await loadContent(`pages/${page}`, locale)

  return getPageMetadata({ path: `/${page}`, locale, ...frontmatter })
}

/**
 * A page that is only an MDX file, such as the license.
 */
const ContentPage = async ({
  params,
}: ContentPageProps): Promise<JSX.Element> => {
  const { page } = await params
  const { default: Content, locale } = await loadContent(
    `pages/${page}`,
    await getLocale(),
  )

  return (
    <ContentLayout>
      <ContentLanguage locale={locale}>
        <Content />
      </ContentLanguage>
    </ContentLayout>
  )
}

export default ContentPage
