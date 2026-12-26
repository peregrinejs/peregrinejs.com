import rehypeShiki from '@imhoff/rehype-shiki'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import remarkTextr from 'remark-textr'
import shiki from 'shiki'
import typographicBase from 'typographic-base'

const highlighter = await shiki.getHighlighter({ theme: 'css-variables' })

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
  rehypePlugins: [rehypeSlug, [rehypeShiki, { highlighter }]],
}

export default options
