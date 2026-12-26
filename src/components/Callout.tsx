import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'

import InfoIcon from '@src/icons/InfoIcon'
import WarningIcon from '@src/icons/WarningIcon'

export interface CalloutProps {
  title?: string
  type?: 'info' | 'warning' | 'construction'
  children: React.ReactNode
}

const Callout = ({
  title,
  type = 'info',
  children,
}: CalloutProps): JSX.Element => {
  const isInfo = type === 'info'

  return (
    <div
      className={clsx(
        'my-4 flex gap-3 px-4 [&_a]:text-gray1',
        isInfo
          ? 'bg-info/10 text-info/90 [&_:is(h1,h2,h3,h4,h5,h6,strong)]:text-info'
          : 'bg-warning/12.5 text-warning/80 [&_:is(h1,h2,h3,h4,h5,h6,strong)]:text-warning',
      )}
    >
      <div
        className={clsx(
          'my-3 flex size-[32px] items-center justify-center text-[20.8px] select-none md:size-[36px] md:text-[23.4px] lg:size-[48px] lg:text-[31.2px]',
          isInfo ? 'text-info' : 'text-warning',
        )}
      >
        {type === 'info' ? (
          <InfoIcon className="size-[32px]" />
        ) : type === 'warning' ? (
          <WarningIcon className="size-[32px]" />
        ) : type === 'construction' ? (
          '🚧'
        ) : null}
      </div>
      <div className="flex-1">
        {title ? <h4>{title}</h4> : null}
        {children}
      </div>
    </div>
  )
}

export default Callout
