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
        'm-0 h-control appearance-none border-none bg-gray4 px-3 py-0 text-sm leading-control text-gray1 outline-none',
        'inset-ring-gray3 focus:inset-ring-[1.5px] lg:focus:inset-ring-[2px]',
        'aria-invalid:inset-ring-[1.5px] aria-invalid:inset-ring-red/75 lg:aria-invalid:inset-ring-[2px]',
        className,
      )}
    >
      {children}
    </input>
  ),
)

Input.displayName = 'Input'

export default Input
