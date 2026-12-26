import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'

export type SelectProps = Omit<React.HTMLProps<HTMLSelectElement>, 'ref'>

const Select = ({
  children,
  className,
  ...props
}: SelectProps): JSX.Element => {
  return (
    <select
      {...props}
      className={clsx(
        'h-9 cursor-pointer appearance-none bg-gray4 px-3 text-gray1 outline-none',
        className,
      )}
    >
      {children}
    </select>
  )
}

export default Select
