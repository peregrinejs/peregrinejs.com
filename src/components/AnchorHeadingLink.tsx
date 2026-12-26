import type { JSX } from 'react'

import clsx from 'clsx'
import Link from 'next/link'
import React, { useState } from 'react'

import LinkIcon from '@src/icons/LinkIcon'

export interface AnchorHeadingLinkProps extends React.HTMLAttributes<HTMLAnchorElement> {
  href: string
  children: React.ReactNode
  icon?: boolean
}

const AnchorHeadingLink = ({
  href,
  children,
  className,
  icon = true,
  ...props
}: AnchorHeadingLinkProps): JSX.Element => {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  const headingElement = React.Children.map(children, (child, index) => {
    if (index !== 0 || !React.isValidElement<React.PropsWithChildren>(child)) {
      throw new Error(
        'AnchorHeadingLink must only have one child heading element.',
      )
    }

    const heading = child.props.children

    return React.cloneElement(
      child,
      {},
      <>
        {icon ? (
          <LinkIcon
            aria-hidden
            className={clsx(
              'mr-[0.1em] ml-[-0.85em] size-[0.75em] text-gray3',
              focused || hovered ? 'inline' : 'hidden',
            )}
          />
        ) : null}
        {heading}
      </>,
    )
  })

  return (
    <Link
      {...props}
      className={clsx('block', className)}
      href={href}
      onBlur={() => {
        setFocused(false)
      }}
      onFocus={() => {
        setFocused(true)
      }}
      onMouseOut={() => {
        setHovered(false)
      }}
      onMouseOver={() => {
        setHovered(true)
      }}
    >
      <span className="block">{headingElement}</span>
    </Link>
  )
}

AnchorHeadingLink.displayName = 'AnchorHeadingLink'

export default AnchorHeadingLink
