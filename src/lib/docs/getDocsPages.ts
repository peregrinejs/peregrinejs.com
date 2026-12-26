import path from 'node:path'

import type Platform from '@src/Platform'

import getFilesR from '@src/lib/getFilesR'
import { PLATFORMS } from '@src/Platform'

export type DocsPagePath = [Platform, ...string[]]

export const docsDir = path.resolve(process.cwd(), 'src/docs')

/**
 * Lists every docs page as its path segments below `/docs`.
 */
export default async function getDocsPages(): Promise<DocsPagePath[]> {
  const pages: DocsPagePath[] = []

  for await (const file of getFilesR(docsDir)) {
    const page = file.slice(docsDir.length + 1, file.lastIndexOf('.'))

    for (const platform of PLATFORMS) {
      pages.push([platform, ...page.split('/')])
    }
  }

  return pages
}
