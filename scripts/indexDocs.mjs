import fs from 'node:fs/promises'
import path from 'node:path'
import * as pagefind from 'pagefind'

import { DEFAULT_LOCALE, LOCALES } from '../src/Locale.ts'

const PLATFORMS = ['ios', 'android']
// Has all docs pages. Other languages show those that aren't translated too.
const SOURCE_DIR = `src/content/${DEFAULT_LOCALE}/docs`
const OUTPUT_DIR = 'public/pagefind'

// Pagefind also writes its own UIs and a web worker, which the site doesn't use.
const UNUSED_FILES = /-ui\.|-highlight\.|-worker\./

const listSourcePages = async () => {
  const files = await fs.readdir(SOURCE_DIR, { recursive: true })

  return files
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.slice(0, -'.mdx'.length).replaceAll(path.sep, '/'))
    .sort()
}

const check = ({ errors, ...result }) => {
  if (errors.length > 0) {
    throw new Error(`Pagefind failed: ${errors.join(', ')}`)
  }

  return result
}

const indexPlatform = async (locale, platform, prerenders, expectedPages) => {
  // Search results don't include the locale.
  const baseUrl = `/docs/${platform}/`
  const basePath = `/${locale}${baseUrl}`
  // The other files of a page are its data for navigation.
  const htmlFiles = new Map(
    prerenders
      .filter(
        ({ pathname, fallback }) =>
          pathname.startsWith(basePath) &&
          fallback?.filePath?.endsWith('.html'),
      )
      .map(({ pathname, fallback }) => [
        pathname.slice(basePath.length),
        fallback.filePath,
      ]),
  )
  const pages = [...htmlFiles.keys()].sort()

  if (pages.join() !== expectedPages.join()) {
    throw new Error(
      `The ${platform} docs in ${locale} should have the pages ${expectedPages.join(', ')}, but the build has ${pages.join(', ')}`,
    )
  }

  const { index } = check(
    await pagefind.createIndex({
      rootSelector: 'main',
      // Buttons and their messages, and the labels of folded lines of code.
      // Line numbers are not in the HTML.
      excludeSelectors: ['button', '[role=status]', '.marker'],
    }),
  )

  for (const [page, file] of htmlFiles) {
    const content = await fs.readFile(file, 'utf8')

    // Without it, Pagefind would index the whole page.
    if (!content.includes('<main')) {
      throw new Error(`${file} has no main element`)
    }

    check(await index.addHTMLFile({ url: baseUrl + page, content }))
  }

  const files = check(await index.getFiles()).files.filter(
    (file) => !UNUSED_FILES.test(file.path),
  )
  const entry = files.find((file) => file.path === 'pagefind-entry.json')
  const { languages } = JSON.parse(Buffer.from(entry.content).toString())

  const language = languages[locale.toLowerCase()]

  if (language?.page_count !== pages.length) {
    throw new Error(
      `Pagefind indexed ${language?.page_count ?? 0} of ${pages.length} ${platform} pages in ${locale}`,
    )
  }

  let size = 0

  for (const file of files) {
    // Only for languages that Pagefind doesn't know the word endings of.
    if (language.wasm && file.path.includes('unknown')) {
      continue
    }

    const output = path.join(OUTPUT_DIR, locale, platform, file.path)

    await fs.mkdir(path.dirname(output), { recursive: true })
    await fs.writeFile(output, file.content)
    size += file.content.length
  }

  console.log(
    `Indexed ${pages.length} ${platform} docs pages in ${locale} (${Math.round(size / 1000)} KB)`,
  )
}

/**
 * Creates the search indexes of the docs, one for each language and platform, as
 * static files in `public/pagefind`.
 *
 * @param {import('next').AdapterOutputs['prerenders']} prerenders
 */
export default async function indexDocs(prerenders) {
  try {
    const pages = await listSourcePages()

    await fs.rm(OUTPUT_DIR, { recursive: true, force: true })

    for (const locale of LOCALES) {
      for (const platform of PLATFORMS) {
        await indexPlatform(locale, platform, prerenders, pages)
      }
    }
  } finally {
    await pagefind.close()
  }
}
