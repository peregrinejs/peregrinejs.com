import type React from 'react'

import clsx from 'clsx'
import { forwardRef } from 'react'

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
  icon: React.ExoticComponent<{ className?: string }>
}

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ active = false, className, icon: Icon, ...props }, ref) => {
    return (
      <button
        type="button"
        {...props}
        ref={ref}
        className={clsx(
          'relative m-0 size-[32px] cursor-pointer border-none bg-transparent p-0 hover:text-gray1 focus:text-gray1 focus-visible:outline-2 focus-visible:outline-accent2',
          active ? 'text-gray1' : 'text-gray3',
          className,
        )}
      >
        <Icon className="size-[32px]" />
      </button>
    )
  },
)

IconButton.displayName = 'IconButton'

export default IconButton
