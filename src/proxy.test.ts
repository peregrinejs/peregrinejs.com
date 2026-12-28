import { unstable_doesMiddlewareMatch } from 'next/experimental/testing/server'
import { NextRequest } from 'next/server'
import { describe, expect, it, vi } from 'vitest'

import type * as LocaleModule from '@src/Locale'

import proxy, { config } from './proxy'

vi.mock('@src/Locale', () => ({
  DEFAULT_LOCALE: 'en',
  LOCALES: ['en', 'de'],
}))

// The real list, so that this fails for a locale that the matcher doesn't skip.
const { LOCALES } = await vi.importActual<typeof LocaleModule>('@src/Locale')

const matches = (path: string): boolean =>
  unstable_doesMiddlewareMatch({ config, nextConfig: {}, url: path })

describe('proxy', () => {
  it.each([
    ['/', '/de'],
    ['/?a=1', '/de?a=1'],
    ['/philosophy', '/de/philosophy'],
    ['/docs', '/de/docs/ios/introduction'],
    ['/docs/android', '/de/docs/android/introduction'],
    ['/docs/ios/tour?a=1', '/de/docs/ios/tour?a=1'],
    ['/licenses', '/de/license'],
  ])('should redirect %j to %j', (path, expected) => {
    expect(matches(path)).toBe(true)

    const { headers, status } = proxy(
      new NextRequest(`https://example.com${path}`, {
        headers: { 'Accept-Language': 'de' },
      }),
    )

    expect(status).toBe(307)
    expect(headers.get('Location')).toBe(`https://example.com${expected}`)
    expect(headers.get('Cache-Control')).toBe('no-store')
    expect(headers.get('Vary')).toBe('Accept-Language')
  })

  it.each([
    ...LOCALES.flatMap((locale) => [`/${locale}`, `/${locale}/philosophy`]),
    '/pt-BR/docs',
    '/peregrine.svg',
    '/pagefind/en/ios/pagefind.js',
    '/sitemap.xml',
    '/_next/static/chunk',
  ])('should not run for %j', (path) => {
    expect(matches(path)).toBe(false)
  })
})
