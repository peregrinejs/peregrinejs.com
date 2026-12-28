import type { I18n } from '@lingui/core'
import type { Metadata } from 'next'

import { msg } from '@lingui/core/macro'

import card from '@public/card.png'

import type Locale from '@src/Locale'

import getPageAlternates from '@src/lib/getPageAlternates'
import { SITE_ORIGIN } from '@src/lib/site'

export interface PageMetadataOptions {
  /** The path of the page below the locale. */
  path: string
  /** Has the locale of the page. */
  i18n: I18n
  title?: string
  /** Follows the page title, or stands alone when there is none. */
  siteName?: string
  description?: string
}

export default function getPageMetadata({
  path,
  i18n,
  title: titleOption,
  siteName = 'Peregrine',
  description,
}: PageMetadataOptions): Metadata {
  const title = titleOption ? `${titleOption} | ${siteName}` : siteName
  const socialTitle = titleOption
    ? title
    : i18n._(msg`Peregrine: build truly artisanal hybrid apps`)
  const alternates = getPageAlternates(path, i18n.locale as Locale)
  const image = SITE_ORIGIN + card.src

  return {
    title,
    description,
    alternates,
    openGraph: {
      title: socialTitle,
      description,
      type: 'website',
      url: alternates.canonical,
      images: {
        url: image,
        width: card.width,
        height: card.height,
        alt: i18n._(msg`Peregrine logo`),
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
