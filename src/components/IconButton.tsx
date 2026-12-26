import type React from 'react'

import clsx from 'clsx'
import { forwardRef } from 'react'

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
}

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ active = false, children, className, ...props }, ref) => {
    return (
      <button
        type="button"
        {...props}
        ref={ref}
        className={clsx(
          'size-8 cursor-pointer hover:text-gray1 focus:text-gray1 focus-visible:outline-2 focus-visible:outline-accent2',
          active ? 'text-gray1' : 'text-gray3',
          className,
        )}
      >
        {children}
      </button>
    )
  },
)

IconButton.displayName = 'IconButton'

export default IconButton
