import type { JSX } from 'react'
import type React from 'react'

import Link from '@src/components/Link'

export interface ItemProps {
  href: string
  children: React.ReactNode
}

const Item = ({ href, children }: ItemProps): JSX.Element => {
  return (
    <Link href={href} iconClassName="-ml-[4px] size-[16px] lg:size-[18px]">
      <span className="px-[6px] font-bold text-gray1">{children}</span>
    </Link>
  )
}

export default Item
