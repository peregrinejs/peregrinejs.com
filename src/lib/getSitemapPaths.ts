import path from 'node:path'

import getDocsPages from '@src/lib/docs/getDocsPages'
import getFilesR from '@src/lib/getFilesR'
import { PLATFORMS } from '@src/Platform'

const pagesDir = path.resolve(process.cwd(), 'src/app/en')

/**
 * Lists the path of every page on the site, below `/en`.
 */
export default async function getSitemapPaths(): Promise<string[]> {
  const paths: string[] = []

  for await (const file of getFilesR(pagesDir)) {
    const { dir, name } = path.parse(file.slice(pagesDir.length))

    // Skip dynamic routes, which are the docs.
    if (name === 'page' && !dir.includes('[')) {
      paths.push(dir)
    }
  }

  const docsPages = await getDocsPages()

  for (const page of docsPages) {
    for (const platform of PLATFORMS) {
      paths.push(`/docs/${platform}/${page}`)
    }
  }

  // eslint-disable-next-line unicorn/require-array-sort-compare
  return paths.sort()
}
