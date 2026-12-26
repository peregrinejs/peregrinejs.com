import path from 'node:path'

import getDocsPages from '@src/lib/docs/getDocsPages'
import getFilesR from '@src/lib/getFilesR'

const pagesDir = path.resolve(process.cwd(), 'src/pages')

/**
 * Lists the path of every page on the site, without the locale prefix.
 */
export default async function getSitemapPaths(): Promise<string[]> {
  const paths: string[] = []

  for await (const file of getFilesR(pagesDir)) {
    const route = file.slice(pagesDir.length, file.lastIndexOf('.'))

    // Skip Next.js internals (`_app`), dynamic routes and the sitemap itself.
    if (!/\/_|\[|\.xml$/.test(route)) {
      paths.push(route.replace(/\/index$/, '') || '/')
    }
  }

  for (const page of await getDocsPages()) {
    paths.push(`/docs/${page.join('/')}`)
  }

  return paths.sort()
}
