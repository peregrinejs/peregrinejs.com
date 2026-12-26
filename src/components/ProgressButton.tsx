import type { JSX } from 'react'
import type React from 'react'

import { useSize, useStatefulTransition } from '@imhoff/react-hooks'
import clsx from 'clsx'
import { useRef } from 'react'

import type { ButtonProps } from './Button'

import Button from './Button'
import ProgressSpinner from './ProgressSpinner'

export interface ProgressButtonProps extends ButtonProps {
  inProgress?: boolean
}

const ProgressButton = ({
  inProgress = false,
  children,
  className,
  style,
  ...props
}: ProgressButtonProps): JSX.Element => {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const size = useSize(buttonRef as React.RefObject<HTMLElement>)
  const inProgressState = useStatefulTransition(inProgress, {
    enterDelay: 500,
    enterDuration: 0,
    exitDelay: 0,
    exitDuration: 0,
  })

  const showSpinner = inProgressState === 'entered'

  return (
    <Button
      ref={buttonRef}
      {...props}
      aria-disabled={inProgress ? true : props['aria-disabled']}
      className={clsx(
        'flex items-center justify-center gap-[0.5em]',
        className,
      )}
      style={{
        ...style,
        width: showSpinner ? size?.width : undefined,
        height: showSpinner ? size?.height : undefined,
      }}
    >
      {showSpinner ? null : children}
      <ProgressSpinner
        className={clsx(
          'size-[1.5em] text-gray3',
          showSpinner ? 'block' : 'hidden',
        )}
      />
    </Button>
  )
}

export default ProgressButton
