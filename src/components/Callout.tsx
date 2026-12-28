import type { JSX } from 'react'
import type React from 'react'

import { useLingui } from '@lingui/react/macro'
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
  const { t } = useLingui()
  const label =
    type === 'info' ? t`Note:` : type === 'warning' ? t`Warning:` : null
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
        aria-hidden
        className={clsx(
          'my-3 flex size-8 items-center justify-center text-xl select-none xl:size-10 xl:text-2xl',
          isInfo ? 'text-info' : 'text-warning',
        )}
      >
        {type === 'info' ? (
          <InfoIcon className="size-8" />
        ) : type === 'warning' ? (
          <WarningIcon className="size-8" />
        ) : type === 'construction' ? (
          '🚧'
        ) : null}
      </div>
      <div className="min-w-0 flex-1">
        {label ? <span className="sr-only">{label}</span> : null}
        {title ? (
          <p
            className={clsx(
              'text-base leading-normal font-black sm:text-lg',
              isInfo ? 'text-info' : 'text-warning',
            )}
          >
            {title}
          </p>
        ) : null}
        {children}
      </div>
    </div>
  )
}

export default Callout
