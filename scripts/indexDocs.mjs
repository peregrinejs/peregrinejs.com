import fs from 'node:fs/promises'
import path from 'node:path'
import * as pagefind from 'pagefind'

const PLATFORMS = ['ios', 'android']
const SOURCE_DIR = 'src/docs'
const OUTPUT_DIR = 'public/pagefind'

// Pagefind also writes its own UIs, a web worker and a fallback for other
// languages. The site uses none of them.
const UNUSED_FILES = /-ui\.|-highlight\.|-worker\.|unknown/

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

const indexPlatform = async (platform, prerenders, expectedPages) => {
  const baseUrl = `/en/docs/${platform}/`
  // The other files of a page are its data for navigation.
  const htmlFiles = new Map(
    prerenders
      .filter(
        ({ pathname, fallback }) =>
          pathname.startsWith(baseUrl) && fallback?.filePath?.endsWith('.html'),
      )
      .map(({ pathname, fallback }) => [
        pathname.slice(baseUrl.length),
        fallback.filePath,
      ]),
  )
  const pages = [...htmlFiles.keys()].sort()

  if (pages.join() !== expectedPages.join()) {
    throw new Error(
      `The ${platform} docs should have the pages ${expectedPages.join(', ')}, but the build has ${pages.join(', ')}`,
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

  if (languages.en?.page_count !== pages.length) {
    throw new Error(
      `Pagefind indexed ${languages.en?.page_count ?? 0} of ${pages.length} ${platform} pages`,
    )
  }

  let size = 0

  for (const file of files) {
    const output = path.join(OUTPUT_DIR, platform, file.path)

    await fs.mkdir(path.dirname(output), { recursive: true })
    await fs.writeFile(output, file.content)
    size += file.content.length
  }

  console.log(
    `Indexed ${pages.length} ${platform} docs pages (${Math.round(size / 1000)} KB)`,
  )
}

/**
 * Creates the search indexes of the docs, one for each platform, as static
 * files in `public/pagefind`.
 *
 * @param {import('next').AdapterOutputs['prerenders']} prerenders
 */
export default async function indexDocs(prerenders) {
  try {
    const pages = await listSourcePages()

    await fs.rm(OUTPUT_DIR, { recursive: true, force: true })

    for (const platform of PLATFORMS) {
      await indexPlatform(platform, prerenders, pages)
    }
  } finally {
    await pagefind.close()
  }
}
