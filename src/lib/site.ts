import type { Metadata } from 'next'

import card from '@public/card.png'

export const SITE_ORIGIN = 'https://peregrinejs.com'

/**
 * Returns where a page is on the site, given its path below `/en`.
 */
export const getPagePath = (path: string): string =>
  `/en${path === '/' ? '' : path}`

/**
 * Returns the canonical URL of a page, given its path below `/en`.
 */
export const getPageUrl = (path: string): string =>
  SITE_ORIGIN + getPagePath(path)

export interface PageMetadataOptions {
  /** The path of the page below `/en`. */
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
