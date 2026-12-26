import type React from 'react'

import clsx from 'clsx'
import { forwardRef } from 'react'

import LogoIcon from './LogoIcon'

const Logo = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        {...props}
        className={clsx(
          'flex h-[32px] items-center gap-[4.8px] select-none lg:gap-[6.4px]',
          className,
        )}
      >
        <LogoIcon className="size-[24px] lg:size-[32px]" />
        <h1 className="flex-1 text-[24px] leading-[24px] lg:text-[32px] lg:leading-[32px]">
          Peregrine
        </h1>
      </div>
    )
  },
)

Logo.displayName = 'Logo'

export default Logo
