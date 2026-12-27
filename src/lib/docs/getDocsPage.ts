import type { MDXContent } from 'mdx/types'

export interface DocsPage {
  default: MDXContent
  frontmatter: {
    title: string
    description: string
  }
}

/**
 * Loads a docs page, given its path below `src/docs`.
 */
export default async function getDocsPage(page: string): Promise<DocsPage> {
  return (await import(`@src/docs/${page}.mdx`)) as DocsPage
}
