import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

import type Locale from '@src/Locale'

import sitemap from '@src/app/sitemap'

import { getPageLocales } from './content'
import getPageMetadata from './getPageMetadata'

vi.mock('@src/Locale', () => ({
  DEFAULT_LOCALE: 'en',
  LOCALES: ['en', 'de'],
}))

const de = 'de' as Locale
const origin = 'https://peregrinejs.com'

// German has a translation of the tour, the license and half of the home page.
const files = [
  'en/docs/tour',
  'en/docs/reference/functions',
  'en/pages/license',
  'en/pages/philosophy',
  'en/home/ios/reactivity',
  'en/home/ios/serialization',
  'de/docs/tour',
  'de/pages/license',
  'de/home/ios/reactivity',
]

let dir: string

beforeAll(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'content-'))

  for (const name of files) {
    const file = path.join(dir, 'src/content', `${name}.mdx`)

    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, '')
  }

  vi.spyOn(process, 'cwd').mockReturnValue(dir)
})

afterAll(() => {
  vi.restoreAllMocks()
  fs.rmSync(dir, { recursive: true })
})

describe('getPageLocales', () => {
  it.each([
    ['/docs/ios/tour', ['en', 'de']],
    ['/docs/android/reference/functions', ['en']],
    ['/license', ['en', 'de']],
    ['/philosophy', ['en']],
    ['/', ['en']],
  ])('should list the translations of %j', (page, locales) => {
    expect(getPageLocales(page)).toEqual(locales)
  })
})

describe('getPageMetadata', () => {
  it('should link the translations of a page', () => {
    const { alternates } = getPageMetadata({ path: '/license', locale: de })

    expect(alternates).toEqual({
      canonical: `${origin}/de/license`,
      languages: {
        'en': `${origin}/en/license`,
        'de': `${origin}/de/license`,
        'x-default': `${origin}/en/license`,
      },
    })
  })

  it.each(['en', 'de'] as Locale[])(
    'should point to English for an untranslated page in %j',
    (locale) => {
      const { alternates, openGraph } = getPageMetadata({
        path: '/philosophy',
        locale,
      })

      expect(alternates).toEqual({ canonical: `${origin}/en/philosophy` })
      expect(openGraph?.url).toBe(`${origin}/en/philosophy`)
    },
  )
})

describe('sitemap', () => {
  it('should leave out pages that are not translated', () => {
    expect(sitemap().map(({ url }) => url.slice(origin.length))).toEqual([
      '/en',
      '/en/docs/android/reference/functions',
      '/en/docs/android/tour',
      '/de/docs/android/tour',
      '/en/docs/ios/reference/functions',
      '/en/docs/ios/tour',
      '/de/docs/ios/tour',
      '/en/license',
      '/de/license',
      '/en/philosophy',
    ])
  })
})
