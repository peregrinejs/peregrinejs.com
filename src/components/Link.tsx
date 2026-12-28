import type { JSX } from 'react'
import type React from 'react'

import { useLingui } from '@lingui/react/macro'

import OutboundIcon from '@src/icons/OutboundIcon'
import isOutboundUrl from '@src/lib/isOutboundUrl'

import SiteLink from './SiteLink'

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode
  prefetch?: false
  /** An external URL, a `#hash`, or the path of a page below the locale. */
  href: string
}

/**
 * A link for server components. Client components use `SiteLink`.
 */
const Link = ({ children, href, ...props }: LinkProps): JSX.Element => {
  const { t } = useLingui()
  const isOutbound = isOutboundUrl(href)

  return (
    <SiteLink {...props} href={href} target={isOutbound ? '_blank' : undefined}>
      {children}
      {isOutbound ? (
        <OutboundIcon
          aria-label={t`(opens in a new tab)`}
          className="my-0.5 ml-0.5 inline size-3.5 align-text-bottom"
          role="img"
        />
      ) : null}
    </SiteLink>
  )
}

export default Link
