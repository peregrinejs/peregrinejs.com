import type { JSX } from 'react'

import Head from 'next/head'
import { useRouter } from 'next/router'

import card from '@public/card.png'

import { getPageUrl, SITE_ORIGIN } from '@src/lib/site'

export interface PageHeadProps {
  title?: string
  /**
   * Follows the page title, or stands alone when there is none.
   */
  siteName?: string
  description?: string
}

const PageHead = ({
  title: titleProp,
  siteName = 'Peregrine',
  description,
}: PageHeadProps): JSX.Element => {
  const { asPath } = useRouter()

  const title = titleProp ? `${titleProp} | ${siteName}` : siteName
  const socialTitle = titleProp
    ? title
    : 'Peregrine: build truly artisanal hybrid apps'
  const url = getPageUrl(asPath.replace(/[?#].*$/, ''))
  const image = SITE_ORIGIN + card.src

  return (
    <Head>
      <title>{title}</title>
      {description ? <meta content={description} name="description" /> : null}
      <link href={url} rel="canonical" />
      <meta content={socialTitle} property="og:title" />
      {description ? (
        <meta content={description} property="og:description" />
      ) : null}
      <meta content="website" property="og:type" />
      <meta content={url} property="og:url" />
      <meta content={image} property="og:image" />
      <meta content={String(card.width)} property="og:image:width" />
      <meta content={String(card.height)} property="og:image:height" />
      <meta content="Peregrine logo" property="og:image:alt" />
      <meta content="summary_large_image" name="twitter:card" />
      <meta content="@Peregrine_JS" name="twitter:site" />
      <meta content={socialTitle} name="twitter:title" />
      {description ? (
        <meta content={description} name="twitter:description" />
      ) : null}
      <meta content={image} name="twitter:image" />
    </Head>
  )
}

export default PageHead
