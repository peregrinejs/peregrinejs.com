'use client'

import type { JSX } from 'react'
import type React from 'react'

import Link from 'next/link'

import { getPagePath } from '@src/lib/site'
import useLocale from '@src/lib/useLocale'

export interface SiteLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** An external URL, a `#hash`, or the path of a page below the locale. */
  href: string
  prefetch?: false
}

/**
 * A Next.js link to a page in the current locale, which also scrolls when it leads to the current page.
 *
 * Next.js does not scroll up when the current page is opened again. It also
 * ignores links to the hash that is already in the URL, and then opens the next
 * page at the wrong position.
 */
const SiteLink = ({
  href: hrefProp,
  prefetch,
  ...props
}: SiteLinkProps): JSX.Element => {
  const locale = useLocale()
  const href = hrefProp.startsWith('/')
    ? getPagePath(hrefProp, locale)
    : hrefProp

  return (
    <Link
      {...props}
      href={href}
      // A link within the page would download the page again.
      prefetch={href.startsWith('#') ? false : prefetch}
      onNavigate={(event) => {
        const url = new URL(href, location.href)

        if (url.pathname !== location.pathname) {
          return
        }

        if (!url.hash) {
          scrollTo(0, 0)
          return
        }

        event.preventDefault()

        if (url.hash !== location.hash) {
          history.pushState(null, '', url)
        }

        document.querySelector(url.hash)?.scrollIntoView()
      }}
    />
  )
}

export default SiteLink
