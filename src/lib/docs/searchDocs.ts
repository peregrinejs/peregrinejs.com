import type Locale from '@src/Locale'
import type Platform from '@src/Platform'

/** The parts of Pagefind's JavaScript API that this uses. */
interface Pagefind {
  options: (options: object) => Promise<void>
  destroy: () => Promise<void>
  search: (query: string) => Promise<{
    results: { data: () => Promise<PagefindPage> }[]
  }>
}

interface PagefindPage {
  /** The path of the page below the locale. */
  url: string
  meta: { title: string }
  sub_results: (Match & { locations: number[] })[]
}

interface Index {
  pagefind: Pagefind
  version: string
}

export interface Match {
  title: string
  url: string
  /** HTML with the matching words in `mark` elements. */
  excerpt: string
}

export interface PageMatch {
  title: string
  url: string
  /** From the text above the first heading, if that matches. */
  excerpt?: string
  headings: Match[]
}

const MAX_HEADINGS = 3

/** The indexes by their directory. */
const indexes = new Map<string, Promise<Index>>()
let failures = 0

const getIndexDir = (platform: Platform, locale: Locale): string =>
  `/pagefind/${locale}/${platform}`

/** Fetches a file that is different for each version of the index. */
const fetchVersion = async (dir: string): Promise<string> => {
  const response = await fetch(`${dir}/pagefind-entry.json`, {
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error(`The search index responded with ${response.status}`)
  }

  return response.text()
}

const createIndex = async (dir: string): Promise<Index> => {
  const version = await fetchVersion(dir)
  // Browsers can remember that an import failed, so try again at another URL.
  const url = `${dir}/pagefind.js${failures ? `?${failures}` : ''}`
  const pagefind = (await import(/* turbopackIgnore: true */ url)) as Pagefind

  // Forgets the previous version of the index, if there was one.
  await pagefind.destroy()
  await pagefind.options({
    excerptEllipsis: '…',
    excerptLength: 20,
    // The index is so small that a worker only adds to the download.
    noWorker: true,
  })

  return { pagefind, version }
}

/**
 * Downloads the index of a platform in a language, unless that was done before.
 */
export const loadIndex = async (
  platform: Platform,
  locale: Locale,
): Promise<Index> => {
  const dir = getIndexDir(platform, locale)
  const index = indexes.get(dir) ?? createIndex(dir)

  indexes.set(dir, index)

  try {
    return await index
  } catch (error) {
    // eslint-disable-next-line unicorn/no-top-level-assignment-in-function
    failures++
    indexes.delete(dir)
    throw error
  }
}

/**
 * Removes the title from the start of an excerpt, which is shown above it.
 */
export const trimTitle = (excerpt: string, title: string): string => {
  const words = excerpt.split(' ')
  const { length } = title.trim().split(/\s+/)
  const start = words
    .slice(0, length)
    .join(' ')
    .replace(/<\/?mark>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')

  // Pagefind ends headings with a period.
  return start === `${title.trim().replace(/\s+/g, ' ')}.`
    ? words.slice(length).join(' ')
    : excerpt
}

const toPageMatch = ({ url, meta, sub_results }: PagefindPage): PageMatch => {
  const matches = sub_results.map((match) => ({
    ...match,
    excerpt: trimTitle(match.excerpt, match.title),
  }))
  const headings = matches.filter((match) => match.url !== url)
  const best = new Set(
    [...headings]
      .sort((a, b) => b.locations.length - a.locations.length)
      .slice(0, MAX_HEADINGS),
  )

  return {
    title: meta.title,
    url,
    excerpt: matches.find((match) => match.url === url)?.excerpt,
    // In the order of the page.
    headings: headings.filter((match) => best.has(match)),
  }
}

const search = async (
  { pagefind }: Index,
  query: string,
): Promise<PageMatch[]> => {
  const { results } = await pagefind.search(query)
  const pages = await Promise.all(results.map(async (result) => result.data()))

  return pages.map(toPageMatch)
}

/**
 * Finds the docs pages of a platform that match, the most relevant first.
 */
export default async function searchDocs(
  query: string,
  platform: Platform,
  locale: Locale,
): Promise<PageMatch[]> {
  const dir = getIndexDir(platform, locale)
  const index = await loadIndex(platform, locale)
  // eslint-disable-next-line unicorn/prefer-await
  const pages = await search(index, query).catch(() => null)

  if (pages?.length) {
    return pages
  }

  // A new deployment removes the files of the previous index, and Pagefind
  // finds nothing when it can't download a part of the index. So make sure that
  // this one is still current.
  const isCurrent = (await fetchVersion(dir)) === index.version

  if (pages && isCurrent) {
    return pages
  }

  indexes.delete(dir)

  return search(await loadIndex(platform, locale), query)
}
