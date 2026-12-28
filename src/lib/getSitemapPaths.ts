import { listContent } from '@src/lib/content'
import { PLATFORMS } from '@src/Platform'

/**
 * Lists the path of every page on the site, below the locale.
 */
export default function getSitemapPaths(): string[] {
  const docsPages = listContent('docs')

  const paths = [
    '/',
    ...listContent('pages').map((page) => `/${page}`),
    ...PLATFORMS.flatMap((platform) =>
      docsPages.map((page) => `/docs/${platform}/${page}`),
    ),
  ]

  // eslint-disable-next-line unicorn/require-array-sort-compare
  return paths.sort()
}
