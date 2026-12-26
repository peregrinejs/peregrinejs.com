/**
 * Creates the search indexes of the docs from the HTML that `next build`
 * leaves in `.next`, one for each platform, as static files in
 * `public/pagefind`.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import * as pagefind from 'pagefind'

const PLATFORMS = ['ios', 'android']
const SOURCE_DIR = 'src/docs'
const HTML_DIR = '.next/server/app/en/docs'
const OUTPUT_DIR = 'public/pagefind'

// Pagefind also writes its own UIs, a web worker and a fallback for other
// languages. The site uses none of them.
const UNUSED_FILES = /-ui\.|-highlight\.|-worker\.|unknown/

const listPages = async (dir, extension) => {
  const files = await fs.readdir(dir, { recursive: true })

  return files
    .filter((file) => file.endsWith(extension))
    .map((file) => file.slice(0, -extension.length).replaceAll(path.sep, '/'))
    .sort()
}

const check = ({ errors, ...result }) => {
  if (errors.length > 0) {
    throw new Error(`Pagefind failed: ${errors.join(', ')}`)
  }

  return result
}

const indexPlatform = async (platform, expectedPages) => {
  const pages = await listPages(path.join(HTML_DIR, platform), '.html')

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

  for (const page of pages) {
    const file = path.join(HTML_DIR, platform, `${page}.html`)
    const content = await fs.readFile(file, 'utf8')

    // Without it, Pagefind would index the whole page.
    if (!content.includes('<main')) {
      throw new Error(`${file} has no main element`)
    }

    check(
      await index.addHTMLFile({
        url: `/en/docs/${platform}/${page}`,
        content,
      }),
    )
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

try {
  const pages = await listPages(SOURCE_DIR, '.mdx')

  await fs.rm(OUTPUT_DIR, { recursive: true, force: true })

  for (const platform of PLATFORMS) {
    await indexPlatform(platform, pages)
  }
} finally {
  await pagefind.close()
}
