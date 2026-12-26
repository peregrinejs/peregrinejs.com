import { describe, expect, it } from 'vitest'

import getDocsHref from './getDocsHref'

describe('getDocsHref', () => {
  it.each([
    ['https://github.com/peregrinejs', 'https://github.com/peregrinejs'],
    ['/license', '/license'],
    ['#introduction', '#introduction'],
    ['reference/functions', '/docs/android/reference/functions'],
    [
      'architecture#remote-interfaces',
      '/docs/android/architecture#remote-interfaces',
    ],
  ])('resolves %j to %j', (href, expected) => {
    expect(getDocsHref(href, 'android')).toBe(expected)
  })
})
