import type { JSX } from 'react'

import { useStatefulTransition } from '@imhoff/react-hooks'
import clsx from 'clsx'

import type { ButtonProps } from './Button'

import Button from './Button'
import ProgressSpinner from './ProgressSpinner'

export interface ProgressButtonProps extends ButtonProps {
  inProgress?: boolean
}

const ProgressButton = ({
  inProgress = false,
  children,
  ...props
}: ProgressButtonProps): JSX.Element => {
  const inProgressState = useStatefulTransition(inProgress, {
    enterDelay: 500,
    enterDuration: 0,
    exitDelay: 0,
    exitDuration: 0,
  })

  const showSpinner = inProgressState === 'entered'

  return (
    <Button
      {...props}
      aria-disabled={inProgress ? true : props['aria-disabled']}
    >
      {/* Hidden rather than removed, so that the button keeps its size. */}
      <span className={clsx(showSpinner && 'invisible')}>{children}</span>
      {showSpinner ? (
        <ProgressSpinner className="absolute inset-0 m-auto size-6 text-gray3" />
      ) : null}
    </Button>
  )
}

export default ProgressButton
