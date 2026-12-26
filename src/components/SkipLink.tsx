'use client'

import type { JSX } from 'react'

import SiteLink from './SiteLink'

/**
 * The ID of the `main` element that the skip link goes to.
 */
export const MAIN_ID = 'main-content'

/**
 * Lets keyboard users skip the navigation. It is off screen until focused, and
 * must be the first focusable element of the page.
 */
const SkipLink = (): JSX.Element => (
  <SiteLink
    className="fixed top-2 left-2 z-10 -translate-y-20 bg-gray4 px-3 py-2 font-bold text-gray1 focus:translate-y-0"
    href={`#${MAIN_ID}`}
    // This only scrolls to the element, so move the focus there too.
    onClick={() => document.querySelector<HTMLElement>(`#${MAIN_ID}`)?.focus()}
  >
    Skip to main content
  </SiteLink>
)

export default SkipLink
