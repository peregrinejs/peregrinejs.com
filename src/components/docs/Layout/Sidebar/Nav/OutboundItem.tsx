import type { JSX } from 'react'
import type React from 'react'

import Link from '@src/components/Link'

export interface OutboundItemProps {
  href: string
  children: React.ReactNode
}

const OutboundItem = ({ href, children }: OutboundItemProps): JSX.Element => (
  <li className="select-none">
    <Link
      className="block px-5 py-0.5 text-gray2 no-underline hover:text-accent1 focus:text-accent1 sm:text-sm"
      href={href}
    >
      {children}
    </Link>
  </li>
)

export default OutboundItem
