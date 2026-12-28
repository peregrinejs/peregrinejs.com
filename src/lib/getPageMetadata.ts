import type { Metadata } from 'next'

import card from '@public/card.png'

import type Locale from '@src/Locale'

import { getPageLocales } from '@src/lib/content'
import { getPageUrl, SITE_ORIGIN } from '@src/lib/site'
import { DEFAULT_LOCALE } from '@src/Locale'

export interface PageMetadataOptions {
  /** The path of the page below the locale. */
  path: string
  locale: Locale
  title?: string
  /** Follows the page title, or stands alone when there is none. */
  siteName?: string
  description?: string
}

/**
 * Lists the translations of a page for search engines, if it has any.
 */
const getLanguages = (
  path: string,
  locales: Locale[],
): Record<string, string> | undefined =>
  locales.length > 1
    ? {
        ...Object.fromEntries(
          locales.map((locale) => [locale, getPageUrl(path, locale)]),
        ),
        // The home page without a locale chooses the visitor's language. Other
        // pages could lead to one that isn't translated, so they use English.
        'x-default':
          path === '/' ? `${SITE_ORIGIN}/` : getPageUrl(path, DEFAULT_LOCALE),
      }
    : undefined

export default function getPageMetadata({
  path,
  locale,
  title: titleOption,
  siteName = 'Peregrine',
  description,
}: PageMetadataOptions): Metadata {
  const title = titleOption ? `${titleOption} | ${siteName}` : siteName
  const socialTitle = titleOption
    ? title
    : 'Peregrine: build truly artisanal hybrid apps'
  const locales = getPageLocales(path)
  const isTranslated = locales.includes(locale)
  // Without a translation, this is a copy of the English page.
  const url = getPageUrl(path, isTranslated ? locale : DEFAULT_LOCALE)
  const image = SITE_ORIGIN + card.src

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: isTranslated ? getLanguages(path, locales) : undefined,
    },
    openGraph: {
      title: socialTitle,
      description,
      type: 'website',
      url,
      images: {
        url: image,
        width: card.width,
        height: card.height,
        alt: 'Peregrine logo',
      },
    },
    twitter: {
      card: 'summary_large_image',
      site: '@Peregrine_JS',
      title: socialTitle,
      description,
      images: image,
    },
  }
}
