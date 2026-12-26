import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'

import AndroidIcon from '@src/icons/AndroidIcon'
import AppleIcon from '@src/icons/AppleIcon'

export interface PlatformButtonProps {
  active?: boolean
  onClick?: (event: React.MouseEvent) => void
}

// Sized by the `--platform-button-size` variable, which can be set on any parent.
const BasePlatformButton = ({
  active = false,
  children,
  onClick,
}: React.PropsWithChildren<PlatformButtonProps>): JSX.Element => (
  <button
    className={clsx(
      'relative m-0 flex size-[calc(var(--platform-button-size,18px)*1.5)] cursor-pointer items-center justify-center rounded-[var(--platform-button-size,18px)] border-none p-0 shadow-[0_0_0_1.5px_#4b4b4b] hover:bg-gray4 focus:bg-gray4 focus-visible:outline-2 focus-visible:outline-accent2',
      active ? 'bg-gray4 text-gray1' : 'bg-contentbg/50 text-gray3',
    )}
    type="button"
    onClick={onClick}
  >
    {children}
  </button>
)

const iconClassName = 'size-[var(--platform-button-size,18px)]'

const Apple = (props: PlatformButtonProps): JSX.Element => (
  <BasePlatformButton {...props}>
    <AppleIcon className={iconClassName} />
  </BasePlatformButton>
)

const Android = (props: PlatformButtonProps): JSX.Element => (
  <BasePlatformButton {...props}>
    <AndroidIcon className={iconClassName} />
  </BasePlatformButton>
)

const PlatformButton = {
  Apple,
  Android,
}

export default PlatformButton
