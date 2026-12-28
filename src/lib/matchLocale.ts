import type Locale from '@src/Locale'

import { DEFAULT_LOCALE, LOCALES } from '@src/Locale'

const getLanguage = (tag: string): string => tag.split('-', 1)[0]

/**
 * Chooses the locale that fits an `Accept-Language` header best, e.g.
 * `de-AT,de;q=0.9,en;q=0.5`.
 */
export default function matchLocale(header: string | null): Locale {
  const tags = (header ?? '')
    .toLowerCase()
    .split(',')
    .map((entry) => {
      const [tag, ...params] = entry.split(';').map((part) => part.trim())
      const quality = params.find((param) => param.startsWith('q='))

      return { tag, quality: quality ? Number(quality.slice(2)) : 1 }
    })
    .filter(({ quality }) => quality > 0)
    .sort((a, b) => b.quality - a.quality)

  for (const { tag } of tags) {
    const locale =
      LOCALES.find((l) => l.toLowerCase() === tag) ??
      LOCALES.find((l) => getLanguage(l) === getLanguage(tag))

    if (locale) {
      return locale
    }
  }

  return DEFAULT_LOCALE
}
