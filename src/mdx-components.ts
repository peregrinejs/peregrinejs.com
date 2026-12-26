import type { MDXComponents } from 'mdx/types'

import { H1, H2, H3, H4, H5, H6 } from '@src/components/AnchorHeading'
import CodeBlock from '@src/components/CodeBlock'
import Link from '@src/components/Link'
import ResponsiveImage from '@src/components/ResponsiveImage'

const components: MDXComponents = {
  a: Link,
  h1: H1,
  h2: H2,
  h3: H3,
  h4: H4,
  h5: H5,
  h6: H6,
  img: ResponsiveImage,
  pre: CodeBlock,
}

/**
 * Next.js uses these components in all MDX files.
 */
export const useMDXComponents = (): MDXComponents => components
