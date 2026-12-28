import { describe, expect, it } from 'vitest'

import { getPagePath, getPageUrl } from './site'

describe('getPagePath', () => {
  it('should add the locale', () => {
    expect(getPagePath('/', 'en')).toBe('/en')
    expect(getPagePath('/license#terms', 'en')).toBe('/en/license#terms')
  })
})

describe('getPageUrl', () => {
  it('should return a full URL', () => {
    expect(getPageUrl('/', 'en')).toBe('https://peregrinejs.com/en')
  })
})
