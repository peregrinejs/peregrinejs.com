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
        <LogoIcon className="size-6" />
        <h1 className="flex-1 text-2xl leading-none">Peregrine</h1>
      </div>
    )
  },
)

Logo.displayName = 'Logo'

export default Logo
