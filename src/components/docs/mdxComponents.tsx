import type { MDXComponents } from 'mdx/types' // eslint-disable-line canonical/filename-match-exported
import type { JSX } from 'react'
import type React from 'react'

import type { LinkProps } from '@src/components/Link'
import type Platform from '@src/Platform'

import Callout from '@src/components/Callout'
import Link from '@src/components/Link'
import Th from '@src/components/Th'
import YearsAgo from '@src/components/YearsAgo'
import getDocsHref from '@src/lib/docs/getDocsHref'

export type TemplateProps = Partial<Record<Platform, boolean>> & {
  children?: React.ReactNode
}

/**
 * Returns the components that docs can use without importing them, in addition
 * to those in `src/mdx-components.ts`.
 */
const getMDXComponents = (platform: Platform): MDXComponents => ({
  a: ({ href, ...props }: LinkProps): JSX.Element => (
    <Link {...props} href={getDocsHref(href, platform)} />
  ),
  Callout,
  /** Shows its content on the pages of one platform only. */
  T: ({ children, ...props }: TemplateProps): JSX.Element => (
    // eslint-disable-next-line unicorn/no-computed-property-existence-check
    <>{props[platform] ? children : null}</>
  ),
  Th,
  YearsAgo,
})

export default getMDXComponents
