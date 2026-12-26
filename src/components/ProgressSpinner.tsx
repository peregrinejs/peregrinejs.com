import type { JSX } from 'react'

import clsx from 'clsx'

export interface ProgressSpinnerProps {
  /** Replaces the default size. */
  className?: string
}

const ProgressSpinner = ({
  className = 'size-[32px]',
}: ProgressSpinnerProps): JSX.Element => {
  return (
    <svg className={clsx('animate-spinner', className)} viewBox="0 0 100 100">
      <circle
        className="animate-spinner-dash"
        cx="50"
        cy="50"
        fill="none"
        r="40"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="10"
      />
    </svg>
  )
}

export default ProgressSpinner
