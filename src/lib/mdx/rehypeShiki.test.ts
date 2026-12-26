import { evaluate } from '@mdx-js/mdx'
import { createHash } from 'node:crypto'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import * as runtime from 'react/jsx-runtime'
import { describe, expect, it } from 'vitest'

import rehypeShiki from './rehypeShiki.mjs'

const render = async (info: string, code: string): Promise<string> => {
  const { default: Content } = await evaluate(
    `\`\`\`${info}\n${code}\n\`\`\`\n`,
    { ...runtime, rehypePlugins: [rehypeShiki] },
  )

  return renderToStaticMarkup(createElement(Content))
}

const getTag = (html: string, name: string): string =>
  new RegExp(`<${name}[^>]*>`).exec(html)?.[0] ?? ''

/** The opening tag and the text of each line. */
const getLines = (html: string): { tag: string; text: string }[] =>
  html
    .split(/(?=<span class="line)/)
    .slice(1)
    .map((line) => ({
      tag: getTag(line, 'span'),
      text: line.replace(/<[^>]*>/g, ''),
    }))

const getAttributes = (html: string, name: string): (string | undefined)[] =>
  getLines(html).map(
    ({ tag }) => new RegExp(` ${name}="([^"]*)"`).exec(tag)?.[1],
  )

const sha1 = (text: string): string =>
  createHash('sha1').update(text).digest('hex')

describe('rehypeShiki', () => {
  it('highlights code with CSS variables', async () => {
    const html = await render('swift', 'let a = 1\n\nlet b = 2')

    expect(getTag(html, 'pre')).toMatch(/class="shiki[ "]/)
    expect(getTag(html, 'pre')).toContain('var(--shiki-background)')
    expect(getTag(html, 'pre')).toContain('data-language="swift"')
    expect(html).toContain(
      '<span style="color:var(--shiki-token-keyword)">let</span>',
    )
    // Each line ends with its own line break, with nothing between the lines.
    expect(getLines(html)).toEqual([
      { tag: '<span class="line">', text: 'let a = 1\n' },
      { tag: '<span class="line">', text: '\n' },
      { tag: '<span class="line">', text: 'let b = 2\n' },
    ])
  })

  it.each(['groovy', 'html', 'kotlin', 'swift', 'typescript', 'xml'])(
    'supports %s',
    async (lang) => {
      await expect(render(lang, 'a')).resolves.toContain(
        `data-language="${lang}"`,
      )
    },
  )

  it('renders code without a language as plain text', async () => {
    const html = await render('', 'let a = 1')

    expect(getTag(html, 'pre')).toMatch(/class="shiki[ "]/)
    expect(html).not.toContain('data-language')
    expect(html).not.toContain('--shiki-token')
    expect(getLines(html).map(({ text }) => text)).toEqual(['let a = 1\n'])
  })

  it('leaves inline code alone', async () => {
    const { default: Content } = await evaluate('`let a = 1`', {
      ...runtime,
      rehypePlugins: [rehypeShiki],
    })

    expect(renderToStaticMarkup(createElement(Content))).toBe(
      '<p><code>let a = 1</code></p>',
    )
  })

  it('moves diff symbols into attributes', async () => {
    const html = await render(
      'swift-diff',
      ' let a = 1\n-let b = 2\n+let b = 3\n\n }',
    )

    expect(getTag(html, 'pre')).toContain('data-language="swift"')
    expect(getAttributes(html, 'data-diff-symbol')).toEqual([
      ' ',
      '-',
      '+',
      ' ',
      ' ',
    ])
    expect(getLines(html).map(({ text }) => text)).toEqual([
      'let a = 1\n',
      'let b = 2\n',
      'let b = 3\n',
      '\n',
      '}\n',
    ])
  })

  it('rejects diff lines without a diff symbol', async () => {
    await expect(render('swift-diff', ' let a = 1\nlet b = 2')).rejects.toThrow(
      "Line 2 of a diff code block must start with ' ', '-', or '+': let b = 2",
    )
  })

  it('numbers lines from 1', async () => {
    const html = await render('swift { lineNumbers: true }', 'a\nb')

    expect(getTag(html, 'pre')).toContain('data-line-numbers="true"')
    expect(getAttributes(html, 'data-line-number')).toEqual(['1', '2'])
    expect(html).not.toContain('data-line-number-padding')
  })

  it('numbers lines from an offset, skips added lines, and pads', async () => {
    const html = await render(
      'swift-diff { lineNumbers: true, lineNumbersOffset: 8 }',
      ' a\n-b\n+c\n d',
    )

    expect(getTag(html, 'pre')).toContain('data-line-numbers-offset="8"')
    // For the symbols for content before and after, which are part of the code.
    expect(getTag(html, 'pre')).toContain('data-line-number-padding=" "')
    expect(getTag(html, 'code')).toContain('data-line-number-padding=" "')
    expect(getAttributes(html, 'data-line-number')).toEqual([
      '8',
      '9',
      undefined,
      '10',
    ])
    expect(getAttributes(html, 'data-line-number-padding')).toEqual([
      ' ',
      ' ',
      '  ',
      undefined,
    ])
  })

  it('marks content before and after', async () => {
    const html = await render(
      'swift { contentBefore: true, contentAfter: true }',
      'a',
    )

    expect(getTag(html, 'pre')).toContain('data-content-before="true"')
    expect(getTag(html, 'pre')).toContain('data-content-after="true"')
  })

  it('leaves out options that are false', async () => {
    const html = await render(
      'swift { lineNumbers: false, contentBefore: false }',
      'a',
    )

    expect(html).not.toContain('data-line-number')
    expect(html).not.toContain('data-content-before')
  })

  it('adds the file name', async () => {
    const html = await render("swift { file: '*App.swift' }", 'a')

    expect(getTag(html, 'pre')).toContain('data-file="*App.swift"')
  })

  it('renders folded lines', async () => {
    const html = await render(
      'swift-diff { lineNumbers: true }',
      ' func a() {\n     ⋯\n }',
    )

    expect(html).toContain(
      '<span class="line folded"><span class="spaces">    </span><span class="marker">⋯</span>\n</span>',
    )
    // Folded lines have no number, but still count as one line.
    expect(getAttributes(html, 'data-line-number')).toEqual([
      '1',
      undefined,
      '3',
    ])
  })

  it('accepts a matching content hash, without the diff symbols', async () => {
    const hash = sha1('let a = 1\n\nlet a = 2')

    await expect(
      render(
        `swift-diff { contentHash: '${hash}' }`,
        '-let a = 1\n\n+let a = 2',
      ),
    ).resolves.toContain(`data-content-hash="${hash}"`)
  })

  it('rejects a content hash that does not match', async () => {
    await expect(
      render(`swift { contentHash: '${sha1('let a = 1')}' }`, 'let a = 2'),
    ).rejects.toThrow(
      `its hash is '${sha1('let a = 2')}', but contentHash is '${sha1('let a = 1')}'`,
    )
  })

  it.each(['ruby', 'ruby-diff', 'java', 'constructor'])(
    'rejects the unknown language %s',
    async (lang) => {
      await expect(render(lang, ' a')).rejects.toThrow(
        `Unknown code block language '${lang.replace('-diff', '')}'. Use one of: groovy, html,`,
      )
    },
  )

  it.each([
    ['{ file: ', 'Code block options are not a valid JSON5 object: { file:'],
    ['App.swift', 'Code block options are not a valid JSON5 object: App.swift'],
    ['[1]', 'Code block options must be a JSON5 object: [1]'],
    ['{ lineNumber: true }', "Unknown code block option 'lineNumber'"],
    [
      "{ lineNumbers: 'yes' }",
      "Code block option 'lineNumbers' must be a boolean, but got: 'yes'",
    ],
  ])('rejects the options %s', async (meta, message) => {
    await expect(render(`swift ${meta}`, 'a')).rejects.toThrow(message)
  })

  it('reports the position of the code block', async () => {
    const promise = evaluate('Text\n\n```ruby\na\n```\n', {
      ...runtime,
      rehypePlugins: [rehypeShiki],
    })

    await expect(promise).rejects.toMatchObject({ line: 3, column: 1 })
  })
})
