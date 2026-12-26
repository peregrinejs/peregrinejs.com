import { describe, expect, it } from 'vitest'

import getSitemapPaths from './getSitemapPaths'

describe('getSitemapPaths', () => {
  it('lists static pages and both docs platforms, and nothing else', async () => {
    const paths = await getSitemapPaths()

    expect(paths).toEqual(
      expect.arrayContaining([
        '/',
        '/comparison',
        '/docs/android/reference/functions',
        '/docs/ios/reference/functions',
      ]),
    )
    expect(paths.filter((p) => /_|\[|\.|index|page|^$|.\/$/.test(p))).toEqual(
      [],
    )
    expect(new Set(paths).size).toBe(paths.length)
  })
})
