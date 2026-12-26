import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'
import NextLink from 'next/link'

import OutboundIcon from '@src/icons/OutboundIcon'
import isOutboundUrl from '@src/lib/isOutboundUrl'

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode
  href: string
  icon?: boolean
  /** Replaces the default size and left margin of the outbound icon. */
  iconClassName?: string
}

const Link = ({
  children,
  href,
  icon = true,
  iconClassName = 'ml-[2px] size-[14px] lg:size-[16px]',
  ...props
}: LinkProps): JSX.Element => {
  const isOutbound = isOutboundUrl(href)

  return (
    <NextLink {...props} href={href} target={isOutbound ? '_blank' : undefined}>
      {children}
      {isOutbound && icon ? (
        <OutboundIcon
          className={clsx('my-[2px] align-text-bottom', iconClassName)}
        />
      ) : null}
    </NextLink>
  )
}

export default Link
