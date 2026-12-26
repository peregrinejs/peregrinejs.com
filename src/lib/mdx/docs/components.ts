import type { MDXRemoteProps } from 'next-mdx-remote'

import Callout from '@src/components/Callout'
import Link from '@src/components/docs/Link'
import Template from '@src/components/docs/Template'
import Th from '@src/components/Th'
import YearsAgo from '@src/components/YearsAgo'

import baseComponents from '../components'

const components: MDXRemoteProps['components'] = {
  // eslint-disable-next-line @typescript-eslint/no-misused-spread
  ...baseComponents,
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  a: Link as any,

  // add components here to use them in documentation mdx files via
  // next-mdx-remote (see src/pages/docs/[...page].tsx)
  Callout,
  T: Template,
  Th,
  YearsAgo,
}

export default components
