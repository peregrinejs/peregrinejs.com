import json5 from 'json5'
import { createHash } from 'node:crypto'
import { createCssVariablesTheme, createHighlighterCore } from 'shiki/core'
import { createOnigurumaEngine } from 'shiki/engine/oniguruma'
import groovy from 'shiki/langs/groovy.mjs'
import html from 'shiki/langs/html.mjs'
import kotlin from 'shiki/langs/kotlin.mjs'
import swift from 'shiki/langs/swift.mjs'
import typescript from 'shiki/langs/typescript.mjs'
import xml from 'shiki/langs/xml.mjs'
import { SKIP, visit } from 'unist-util-visit'

/**
 * The languages that code fences can use. To use another one, import it above
 * and add it here.
 */
const languages = { groovy, html, kotlin, swift, typescript, xml }

// The colors are the CSS variables in src/styles/shiki.css.
const theme = createCssVariablesTheme()

const highlighter = await createHighlighterCore({
  engine: createOnigurumaEngine(import('shiki/wasm')),
  langs: Object.values(languages),
  themes: [theme],
})

const DIFF_SUFFIX = '-diff'
const FOLDED_LINE = /^(\s*)⋯$/

/**
 * The options that can follow the language of a code fence, as a JSON5 object:
 *
 *     ```swift-diff { file: 'App.swift', lineNumbers: true }
 *
 * Each one becomes a data attribute, such as `data-line-numbers`.
 *
 * @typedef {object} Meta
 * @property {string} [file] The file name to show above the code.
 * @property {boolean} [lineNumbers] Whether to show line numbers.
 * @property {number} [lineNumbersOffset] The number of the first line.
 * @property {boolean} [contentBefore] Whether to show that the file has more
 *   code before this.
 * @property {boolean} [contentAfter] Whether to show that the file has more
 *   code after this.
 * @property {string} [contentHash] The SHA-1 hash of the code, without diff
 *   symbols. The build fails if it doesn't match, as a reminder to update the
 *   text that refers to the code.
 */

/** @type {Record<keyof Meta, 'string' | 'boolean' | 'number'>} */
const metaTypes = {
  file: 'string',
  lineNumbers: 'boolean',
  lineNumbersOffset: 'number',
  contentBefore: 'boolean',
  contentAfter: 'boolean',
  contentHash: 'string',
}

/**
 * @param {string | null | undefined} input
 * @returns {Meta}
 */
const parseMeta = (input) => {
  if (!input) {
    return {}
  }

  /** @type {unknown} */
  let meta

  try {
    meta = json5.parse(input)
  } catch (error) {
    throw new Error(
      `Code block options are not a valid JSON5 object: ${input} (${error.message})`,
      { cause: error },
    )
  }

  if (typeof meta !== 'object' || meta === null || Array.isArray(meta)) {
    throw new Error(`Code block options must be a JSON5 object: ${input}`)
  }

  for (const [key, value] of Object.entries(meta)) {
    if (!Object.keys(metaTypes).includes(key)) {
      throw new Error(
        `Unknown code block option '${key}'. Use one of: ${Object.keys(metaTypes).join(', ')}.`,
      )
    }

    if (typeof value !== metaTypes[key]) {
      throw new TypeError(
        `Code block option '${key}' must be a ${metaTypes[key]}, but got: ${json5.stringify(value)}`,
      )
    }
  }

  return /** @type {Meta} */ (meta)
}

/**
 * @param {import('hast').Element} code
 * @returns {{ lang: string, diff: boolean }}
 */
const parseLanguage = (code) => {
  const { className } = code.properties
  const name = (Array.isArray(className) ? className : [])
    .map(String)
    .find((cls) => cls.startsWith('language-'))
    ?.slice('language-'.length)

  if (!name) {
    return { lang: 'text', diff: false }
  }

  const diff = name.endsWith(DIFF_SUFFIX)
  const lang = diff ? name.slice(0, -DIFF_SUFFIX.length) : name

  if (!Object.keys(languages).includes(lang)) {
    throw new Error(
      `Unknown code block language '${lang}'. Use one of: ${Object.keys(languages).join(', ')}. To add a language, see src/lib/mdx/rehypeShiki.mjs.`,
    )
  }

  return { lang, diff }
}

/**
 * Splits the diff symbol from the start of each line.
 *
 * @param {string[]} lines
 */
const parseDiff = (lines) => ({
  lines: lines.map((line) => line.slice(1)),
  symbols: lines.map((line, i) => {
    const symbol = line.charAt(0) || ' '

    if (!' +-'.includes(symbol)) {
      throw new Error(
        `Line ${i + 1} of a diff code block must start with ' ', '-', or '+': ${line}`,
      )
    }

    return symbol
  }),
})

/**
 * Numbers the lines, except for added ones, so that the numbers match the file
 * before the change.
 *
 * @param {string[]} lines
 * @param {string[] | undefined} symbols
 * @param {number} start
 */
const numberLines = (lines, symbols, start) => {
  let next = start
  const numbers = lines.map((_, i) =>
    symbols?.[i] === '+' ? undefined : String(next++),
  )
  // The last number is the widest.
  const width = String(Math.max(start, next - 1)).length

  return {
    numbers,
    // Aligns the numbers to the right.
    paddings: numbers.map((number) =>
      ' '.repeat(width - (number?.length ?? 0)),
    ),
    // Aligns the one-character symbols for content before and after.
    blockPadding: ' '.repeat(width - 1),
  }
}

/**
 * @param {string} input
 * @param {string} expectedHash
 */
const checkContentHash = (input, expectedHash) => {
  const hash = createHash('sha1').update(input).digest('hex')

  if (hash !== expectedHash) {
    throw new Error(
      `The content of a code block changed: its hash is '${hash}', but contentHash is '${expectedHash}'. Check that the surrounding text still matches the code, then update contentHash.`,
    )
  }
}

/** @param {string} key */
const toDataAttribute = (key) =>
  `data-${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`

/**
 * @param {string} value
 * @param {string} [className]
 * @returns {import('hast').Element}
 */
const createSpan = (value, className) => ({
  type: 'element',
  tagName: 'span',
  properties: { class: className },
  children: [{ type: 'text', value }],
})

/**
 * @param {import('hast').Element} code
 * @returns {import('hast').Element}
 */
const highlight = (code) => {
  const { lang, diff } = parseLanguage(code)
  const meta = parseMeta(code.data?.meta)
  const text = code.children
    .map((child) => (child.type === 'text' ? child.value : ''))
    .join('')
    .replace(/^\n+|\n+$/g, '')

  const { lines, symbols } = diff
    ? parseDiff(text.split('\n'))
    : { lines: text.split('\n'), symbols: undefined }
  const { numbers, paddings, blockPadding } = meta.lineNumbers
    ? numberLines(lines, symbols, meta.lineNumbersOffset ?? 1)
    : {}
  const content = lines.join('\n')

  if (meta.contentHash !== undefined) {
    checkContentHash(content, meta.contentHash)
  }

  const attributes = {
    ...Object.fromEntries(
      Object.entries(meta)
        // CSS checks whether the attributes exist, not their values.
        .filter(([, value]) => value !== false)
        .map(([key, value]) => [toDataAttribute(key), String(value)]),
    ),
    'data-language': lang === 'text' ? undefined : lang,
    'data-line-number-padding': blockPadding || undefined,
  }

  const root = highlighter.codeToHast(content, {
    lang,
    theme: theme.name,
    // CodeBlock makes the code focusable.
    tabindex: false,
    transformers: [
      {
        line(node, lineNumber) {
          const i = lineNumber - 1
          const folded = FOLDED_LINE.exec(lines[i])

          if (folded) {
            this.addClassToHast(node, 'folded')
            node.children = [
              createSpan(folded[1], 'spaces'),
              createSpan('⋯', 'marker'),
            ]
          } else {
            Object.assign(node.properties, {
              'data-line-number': numbers?.[i],
              'data-line-number-padding': paddings?.[i] || undefined,
              'data-diff-symbol': symbols?.[i],
            })
          }

          // Shiki puts line breaks between the lines, but there they would
          // render as blank lines, because CSS makes each line a block.
          node.children.push({ type: 'text', value: '\n' })
        },
        code(node) {
          node.children = this.lines
          Object.assign(node.properties, attributes)
        },
        pre(node) {
          Object.assign(node.properties, attributes)
        },
      },
    ],
  })

  return /** @type {import('hast').Element} */ (root.children[0])
}

/**
 * A rehype plugin that highlights code blocks with Shiki. Also see
 * src/styles/shiki.css and src/components/CodeBlock.tsx.
 */
const rehypeShiki =
  () =>
  /**
   * @param {import('hast').Root} tree
   * @param {{ fail: (reason: Error, place: import('hast').Element) => never }} file
   */
  (tree, file) => {
    visit(tree, 'element', (node, index, parent) => {
      const [code] = node.children

      if (
        !parent ||
        index === undefined ||
        node.tagName !== 'pre' ||
        code?.type !== 'element' ||
        code.tagName !== 'code'
      ) {
        return
      }

      try {
        parent.children[index] = highlight(code)
      } catch (error) {
        // Adds the position of the code block to the message.
        file.fail(error, node)
      }

      return SKIP
    })
  }

export default rehypeShiki
