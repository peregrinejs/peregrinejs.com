import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'
import { forwardRef } from 'react'

export interface ButtonProps extends Omit<
  React.HTMLProps<HTMLButtonElement>,
  'ref' | 'type'
> {
  type?: 'button' | 'submit' | 'reset'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, className, ...props }, ref): JSX.Element => (
    // The type comes from the props.
    // eslint-disable-next-line react/button-has-type
    <button
      ref={ref}
      {...props}
      className={clsx(
        'relative m-0 h-control cursor-pointer border-none bg-gray4 px-3 py-0 text-md leading-control font-bold text-gray1',
        'before:absolute before:inset-0 before:bg-gray1 before:opacity-0 before:transition-opacity before:duration-200 before:ease-[ease]',
        'hover:outline-none hover:before:opacity-10 focus:outline-none focus:before:opacity-10',
        'aria-disabled:pointer-events-none aria-disabled:cursor-not-allowed aria-disabled:bg-gray5 aria-disabled:text-gray3 aria-disabled:before:opacity-0',
        className,
      )}
    >
      {children}
    </button>
  ),
)

Button.displayName = 'Button'

export default Button
