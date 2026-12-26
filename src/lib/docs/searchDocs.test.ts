import { describe, expect, it } from 'vitest'

import { trimTitle } from './searchDocs'

describe('trimTitle', () => {
  it.each([
    [
      'Web Frames. A <mark>WebFrame</mark> is',
      'Web Frames',
      'A <mark>WebFrame</mark> is',
    ],
    ['<mark>WebFrame.</mark> An instance', 'WebFrame', 'An instance'],
    ['Map&lt;T&gt;. A type', 'Map<T>', 'A type'],
    ['<mark>Install.</mark>', 'Install', ''],
    ['… the end. Web Frames', 'Web Frames', '… the end. Web Frames'],
    ['Web Frames are', 'Web', 'Web Frames are'],
  ])('should turn %j below %j into %j', (excerpt, title, expected) => {
    expect(trimTitle(excerpt, title)).toBe(expected)
  })
})
