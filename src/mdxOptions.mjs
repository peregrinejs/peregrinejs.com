import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import remarkTextr from 'remark-textr'
import typographicBase from 'typographic-base'

import rehypeShiki from './lib/mdx/rehypeShiki.mjs'

/** @type {import('@mdx-js/loader').Options} */
const options = {
  remarkPlugins: [
    [
      remarkTextr,
      {
        plugins: [typographicBase],
        options: { locale: 'en-us' },
      },
    ],
    remarkGfm,
  ],
  rehypePlugins: [rehypeSlug, rehypeShiki],
}

export default options
