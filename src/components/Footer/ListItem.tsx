import type { JSX } from 'react'
import type React from 'react'

import Link from '@src/components/Link'

export interface ListItemProps {
  href: string
  children: React.ReactNode
}

const ListItem = ({ href, children }: ListItemProps): JSX.Element => {
  return (
    <li>
      <Link href={href}>
        <span className="text-gray2">{children}</span>
      </Link>
    </li>
  )
}

export default ListItem
