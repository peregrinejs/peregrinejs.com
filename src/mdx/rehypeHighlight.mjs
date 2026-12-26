import rehypeShiki from '@imhoff/rehype-shiki'
import { createCssVariablesTheme, createHighlighterCore } from 'shiki/core'
import { createOnigurumaEngine } from 'shiki/engine/oniguruma'
import groovy from 'shiki/langs/groovy.mjs'
import html from 'shiki/langs/html.mjs'
import kotlin from 'shiki/langs/kotlin.mjs'
import swift from 'shiki/langs/swift.mjs'
import typescript from 'shiki/langs/typescript.mjs'
import xml from 'shiki/langs/xml.mjs'

const highlighter = await createHighlighterCore({
  engine: createOnigurumaEngine(import('shiki/wasm')),
  // The languages that code fences can use.
  langs: [groovy, html, kotlin, swift, typescript, xml],
  // The colors are the CSS variables in src/styles/shiki.css.
  themes: [createCssVariablesTheme()],
})

/**
 * `rehype-shiki` with the highlighter of this site.
 */
export default function rehypeHighlight() {
  return rehypeShiki({ highlighter })
}
