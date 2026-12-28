import type { MDXContent } from 'mdx/types'

import fs from 'node:fs'
import path from 'node:path'

import type Locale from '@src/Locale'

import { DEFAULT_LOCALE, LOCALES } from '@src/Locale'

/*
 * The MDX files are in `src/content/<locale>`. Files are named here by their
 * path below that, without the extension, e.g. `docs/reference/functions`.
 * English has all of them, and replaces those that other locales don't have.
 */

export interface Content {
  default: MDXContent
  frontmatter: {
    title: string
    description: string
  }
  /** The language it is written in. */
  locale: Locale
}

const resolve = (...paths: string[]): string =>
  path.resolve(process.cwd(), 'src/content', ...paths)

const hasContent = (file: string, locale: Locale): boolean =>
  fs.existsSync(resolve(locale, `${file}.mdx`))

/**
 * Lists the files in a directory, e.g. `reference/functions` for `docs`.
 */
export const listContent = (dir: string): string[] =>
  fs
    .readdirSync(resolve(DEFAULT_LOCALE, dir), {
      encoding: 'utf8',
      recursive: true,
    })
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.slice(0, -'.mdx'.length).split(path.sep).join('/'))

/**
 * Loads a file in the given locale, or in English if it isn't translated.
 */
export const loadContent = async (
  file: string,
  locale: Locale,
): Promise<Content> => {
  const contentLocale = hasContent(file, locale) ? locale : DEFAULT_LOCALE
  const content = (await import(
    `@src/content/${contentLocale}/${file}.mdx`
  )) as Omit<Content, 'locale'>

  return { ...content, locale: contentLocale }
}

/** Lists the files that a page is made of, given its path below the locale. */
const getPageFiles = (pagePath: string): string[] => {
  if (pagePath === '/') {
    return listContent('home').map((file) => `home/${file}`)
  }

  const docsPage = /^\/docs\/[^/]+\/(.+)$/.exec(pagePath)?.[1]

  return [docsPage ? `docs/${docsPage}` : `pages${pagePath}`]
}

/**
 * Lists the locales that a page is fully translated to, given its path below
 * the locale.
 */
export const getPageLocales = (pagePath: string): Locale[] => {
  const files = getPageFiles(pagePath)

  return LOCALES.filter((locale) =>
    files.every((file) => hasContent(file, locale)),
  )
}
