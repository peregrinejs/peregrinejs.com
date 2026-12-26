import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'

export interface ThProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  borderTop?: boolean
  borderRight?: boolean
  borderBottom?: boolean
  borderLeft?: boolean
}

const Th = ({
  borderTop = false,
  borderRight = false,
  borderBottom = false,
  borderLeft = false,
  className,
  ...props
}: ThProps): JSX.Element => (
  <th
    {...props}
    className={clsx(
      'border-0 border-solid border-bg',
      borderTop && 'border-t-2',
      borderRight && 'border-r-2',
      borderBottom && 'border-b-2',
      borderLeft && 'border-l-2',
      className,
    )}
  />
)

export default Th
