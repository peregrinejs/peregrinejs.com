import { describe, expect, it, vi } from 'vitest'

import matchLocale from './matchLocale'

vi.mock('@src/Locale', () => ({
  DEFAULT_LOCALE: 'en',
  LOCALES: ['en', 'de', 'pt-BR'],
}))

describe('matchLocale', () => {
  it.each([
    ['de', 'de'],
    ['DE-at,en;q=0.9', 'de'],
    ['en-GB,en;q=0.9,de;q=0.8', 'en'],
    ['en;q=0.2, de;q=0.3', 'de'],
    ['fr,de;q=0.5,en;q=0.1', 'de'],
    ['pt-br', 'pt-BR'],
    ['pt', 'pt-BR'],
  ])('should choose for %j the locale %j', (header, locale) => {
    expect(matchLocale(header)).toBe(locale)
  })

  it.each([null, '', '*', 'fr', 'de;q=0', 'de;q=x', ';;,,'])(
    'should choose English for %j',
    (header) => {
      expect(matchLocale(header)).toBe('en')
    },
  )
})
