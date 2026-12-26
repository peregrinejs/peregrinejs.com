import type { MDXRemoteSerializeResult } from 'next-mdx-remote'

import omit from 'lodash/fp/omit'
import { serialize as serializeMdx } from 'next-mdx-remote/serialize'

import mdxOptions from '@src/mdxOptions.mjs'

export type Scope = Record<string, any>
export type SerializeResult = MDXRemoteSerializeResult<Scope>

export interface Frontmatter {
  readonly title?: string
  readonly description?: string
}

export default async function serialize(
  contents: string,
  scope?: Scope,
): Promise<SerializeResult> {
  const mdx = await serializeMdx(contents, {
    scope,
    mdxOptions: omit(['outputFormat', 'providerImportSource'], mdxOptions),
    parseFrontmatter: true,
    // The docs are first-party content and use JS expressions in MDX.
    blockJS: false,
  })

  return mdx
}
