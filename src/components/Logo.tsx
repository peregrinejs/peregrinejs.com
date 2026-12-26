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
        className={clsx('flex h-8 items-center gap-1.5 select-none', className)}
      >
        <LogoIcon alt="" className="size-6" />
        <span className="flex-1 text-2xl leading-none font-black text-gray1">
          Peregrine
        </span>
      </div>
    )
  },
)

Logo.displayName = 'Logo'

export default Logo
