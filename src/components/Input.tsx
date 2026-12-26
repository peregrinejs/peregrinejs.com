import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'
import { forwardRef } from 'react'

export type InputProps = Omit<React.HTMLProps<HTMLInputElement>, 'ref'>

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ children, className, ...props }, ref): JSX.Element => (
    <input
      ref={ref}
      {...props}
      className={clsx(
        'h-9 bg-gray4 px-3 text-sm text-gray1 outline-none',
        'inset-ring-gray3 focus:inset-ring-2',
        'aria-invalid:inset-ring-2 aria-invalid:inset-ring-red/75',
        className,
      )}
    >
      {children}
    </input>
  ),
)

Input.displayName = 'Input'

export default Input
