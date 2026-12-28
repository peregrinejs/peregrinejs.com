import path from 'node:path'

import getFilesR from '@src/lib/getFilesR'

const docsDir = path.resolve(process.cwd(), 'src/docs')

/**
 * Lists the path of every docs page below `src/docs`, e.g.
 * `reference/functions`.
 */
export default async function getDocsPages(): Promise<string[]> {
  const pages: string[] = []

  for await (const file of getFilesR(docsDir)) {
    pages.push(file.slice(docsDir.length + 1, file.lastIndexOf('.')))
  }

  return pages
}
