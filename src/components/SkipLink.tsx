'use client'

import type { JSX } from 'react'
import type React from 'react'

import SiteLink from './SiteLink'

/**
 * The ID of the `main` element that the skip link goes to.
 */
export const MAIN_ID = 'main-content'

export interface SkipLinkProps {
  children: React.ReactNode
}

/**
 * Lets keyboard users skip the navigation. It is off screen until focused, and
 * must be the first focusable element of the page.
 */
const SkipLink = ({ children }: SkipLinkProps): JSX.Element => (
  <SiteLink
    className="fixed top-2 left-2 z-10 -translate-y-20 bg-gray4 px-3 py-2 font-bold text-gray1 focus:translate-y-0"
    href={`#${MAIN_ID}`}
    // This only scrolls to the element, so move the focus there too.
    onClick={() => document.querySelector<HTMLElement>(`#${MAIN_ID}`)?.focus()}
  >
    {children}
  </SiteLink>
)

export default SkipLink
