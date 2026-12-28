'use client'

import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'

import SiteLink from '@src/components/SiteLink'
import getDocsHref from '@src/lib/docs/getDocsHref'
import useRoute from '@src/lib/docs/useRoute'

export interface ItemProps {
  href: string
  children: React.ReactNode
}

const Item = ({ href, children }: ItemProps): JSX.Element => {
  const { page, platform } = useRoute()
  const current = page === href

  return (
    <li className="select-none">
      <SiteLink
        aria-current={current ? 'page' : undefined}
        className={clsx(
          'block px-5 py-0.5 no-underline hover:text-accent1 focus:text-accent1 sm:text-sm',
          current ? 'bg-accent1/18 font-bold text-accent1' : 'text-gray2',
        )}
        href={getDocsHref(href, platform)}
        // This would download the current page again.
        prefetch={current ? false : undefined}
      >
        {children}
      </SiteLink>
    </li>
  )
}

export default Item
