import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'

import Link from '@src/components/Link'
import useLink from '@src/lib/docs/useLink'
import useRoute from '@src/lib/docs/useRoute'

export interface ItemProps {
  href: string
  children: React.ReactNode
}

const Item = ({ href: hrefProp, children }: ItemProps): JSX.Element => {
  const route = useRoute()
  const { href } = useLink(hrefProp)
  const current = route?.path === href

  return (
    <li className="select-none">
      <Link
        aria-current={current}
        className={clsx(
          'block px-header leading-nav-item no-underline hover:text-accent1 focus:text-accent1 md:text-sm',
          current ? 'bg-accent1/29 font-bold text-accent1' : 'text-gray2',
        )}
        href={href}
      >
        {children}
      </Link>
    </li>
  )
}

export default Item
