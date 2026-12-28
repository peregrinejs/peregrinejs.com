import { describe, expect, it } from 'vitest'

import createSlug from './createSlug'

describe('createSlug', () => {
  // The titles of the docs pages, whose slugs are used in URLs.
  it.each([
    ['Architecture', 'architecture'],
    ['Functions', 'functions'],
    ['Install', 'install'],
    ['Observables', 'observables'],
    ['Path Handlers', 'path-handlers'],
    ['Project Requirements', 'project-requirements'],
    ['Quick Tour', 'quick-tour'],
    ['Web Client', 'web-client'],
    ['Web Frames', 'web-frames'],
    ['Welcome', 'welcome'],
  ])('should create the slug of the docs title %j', (title, slug) => {
    expect(createSlug(title)).toBe(slug)
  })

  it('should replace punctuation and drop apostrophes', () => {
    expect(createSlug(" What's new -- in Peregrine? 🚧")).toBe(
      'whats-new-in-peregrine',
    )
  })

  it('should keep the letters of other languages', () => {
    expect(createSlug('Überblick: はじめに')).toBe('überblick-はじめに')
  })
})
