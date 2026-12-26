import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'

import LinkIcon from '@src/icons/LinkIcon'

import SiteLink from './SiteLink'

export interface AnchorHeadingProps extends React.HTMLAttributes<
  HTMLAnchorElement & HTMLHeadingElement
> {
  Component: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

const AnchorHeading = ({
  Component,
  children,
  className,
  id,
  ...props
}: AnchorHeadingProps): JSX.Element => {
  if (!id) {
    throw new Error('AnchorHeading must have an id.')
  }

  return (
    <SiteLink
      {...props}
      className={clsx('group/heading block', className)}
      href={`#${id}`}
    >
      <span className="block">
        <Component id={id}>
          {/* Tailwind's `group-hover` leaves out touch screens, where the icon
              shows after a tap. */}
          <LinkIcon
            aria-hidden
            className="mr-[0.1em] ml-[-0.85em] hidden size-[0.75em] text-gray3 group-[:is(:hover,:focus)]/heading:inline"
          />
          {children}
        </Component>
      </span>
    </SiteLink>
  )
}

export const H1 = (
  props: Omit<AnchorHeadingProps, 'Component'>,
): JSX.Element => <AnchorHeading {...props} Component="h1" />

export const H2 = (
  props: Omit<AnchorHeadingProps, 'Component'>,
): JSX.Element => <AnchorHeading {...props} Component="h2" />

export const H3 = (
  props: Omit<AnchorHeadingProps, 'Component'>,
): JSX.Element => <AnchorHeading {...props} Component="h3" />

export const H4 = (
  props: Omit<AnchorHeadingProps, 'Component'>,
): JSX.Element => <AnchorHeading {...props} Component="h4" />

export const H5 = (
  props: Omit<AnchorHeadingProps, 'Component'>,
): JSX.Element => <AnchorHeading {...props} Component="h5" />

export const H6 = (
  props: Omit<AnchorHeadingProps, 'Component'>,
): JSX.Element => <AnchorHeading {...props} Component="h6" />
