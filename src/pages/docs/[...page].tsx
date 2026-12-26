import type { GetStaticPaths, GetStaticProps } from 'next'
import type { JSX } from 'react'

import { MDXRemote } from 'next-mdx-remote'
import { promises as fs } from 'node:fs'
import path from 'node:path'

import type { DocsPagePath } from '@src/lib/docs/getDocsPages'
import type { SerializeResult } from '@src/lib/mdx/serialize'
import type Platform from '@src/Platform'

import Layout from '@src/components/docs/Layout'
import FrontmatterContext from '@src/lib/docs/FrontmatterContext'
import getDocsPages, { docsDir } from '@src/lib/docs/getDocsPages'
import docsComponents from '@src/lib/mdx/docs/components'
import serialize from '@src/lib/mdx/serialize'
import omitNil from '@src/lib/omitNil'
import { prettyPlatform } from '@src/Platform'

type PathParams = {
  page: DocsPagePath
}

interface Scope {
  platform: string
  platformLanguage: string
}

export const getStaticPaths: GetStaticPaths<PathParams> = async () => {
  const pages = await getDocsPages()

  return {
    paths: pages.map((page) => ({ params: { page }, locale: 'en' })),
    fallback: false,
  }
}

export const getStaticProps: GetStaticProps<
  DocsPageProps,
  PathParams
> = async ({ params }) => {
  if (!params) {
    throw new Error('Expected params to be defined')
  }

  const [platform, ...pageParts] = params.page
  const page = pageParts.join('/')
  const file = path.resolve(docsDir, page + '.mdx')
  const contents = await fs.readFile(file, 'utf8')

  const scope: Scope = {
    platform: prettyPlatform(platform),
    platformLanguage: platform === 'ios' ? 'Swift' : 'Kotlin',
  }

  const mdx = await serialize(contents, scope)

  // MDX only fills in `{platform}` in the body of the page.
  if (typeof mdx.frontmatter.description === 'string') {
    mdx.frontmatter.description = mdx.frontmatter.description.replace(
      /\{platform\}/g,
      scope.platform,
    )
  }

  return {
    props: omitNil({
      platform,
      page,
      content: mdx,
    }),
  }
}

export interface DocsPageProps {
  platform: Platform
  page: string
  content: SerializeResult
}

const DocsPage = ({ content, platform }: DocsPageProps): JSX.Element => {
  return (
    <FrontmatterContext.Provider value={content.frontmatter ?? {}}>
      <Layout platform={platform}>
        <MDXRemote {...content} components={docsComponents} />
      </Layout>
    </FrontmatterContext.Provider>
  )
}

export default DocsPage
