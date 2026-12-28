import type { Metadata } from 'next'

import card from '@public/card.png'

export const SITE_ORIGIN = 'https://peregrinejs.com'

/**
 * Returns the canonical URL of a page, given its path.
 */
export const getPageUrl = (path: string): string => SITE_ORIGIN + path

export interface PageMetadataOptions {
  path: string
  title?: string
  /** Follows the page title, or stands alone when there is none. */
  siteName?: string
  description?: string
}

export const getPageMetadata = ({
  path,
  title: titleOption,
  siteName = 'Peregrine',
  description,
}: PageMetadataOptions): Metadata => {
  const title = titleOption ? `${titleOption} | ${siteName}` : siteName
  const socialTitle = titleOption
    ? title
    : 'Peregrine: build truly artisanal hybrid apps'
  const url = getPageUrl(path)
  const image = SITE_ORIGIN + card.src

  return {
    title,
    description,
    alternates: { canonical: url },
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
