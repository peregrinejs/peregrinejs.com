import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'

export type TableProps = React.HTMLAttributes<HTMLTableElement>

// See src/styles/table.css.
const Table = ({ className, ...props }: TableProps): JSX.Element => (
  <table {...props} className={clsx('content-table', className)} />
)

export interface ThProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  borderTop?: boolean
  borderRight?: boolean
  borderBottom?: boolean
  borderLeft?: boolean
}

export const Th = ({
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

export default Table
