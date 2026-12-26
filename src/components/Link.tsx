import type { JSX } from 'react'
import type React from 'react'

import NextLink from 'next/link'

import OutboundIcon from '@src/icons/OutboundIcon'
import isOutboundUrl from '@src/lib/isOutboundUrl'

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode
  href: string
}

const Link = ({ children, href, ...props }: LinkProps): JSX.Element => {
  const isOutbound = isOutboundUrl(href)

  return (
    <NextLink {...props} href={href} target={isOutbound ? '_blank' : undefined}>
      {children}
      {isOutbound ? (
        <OutboundIcon
          aria-label="(opens in a new tab)"
          className="my-0.5 ml-0.5 inline size-3.5 align-text-bottom"
          role="img"
        />
      ) : null}
    </NextLink>
  )
}

export default Link
