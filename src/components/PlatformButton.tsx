import type { JSX } from 'react'
import type React from 'react'

import clsx from 'clsx'

import AndroidIcon from '@src/icons/AndroidIcon'
import AppleIcon from '@src/icons/AppleIcon'

export interface PlatformButtonProps {
  active?: boolean
  onClick?: (event: React.MouseEvent) => void
}

const BasePlatformButton = ({
  active = false,
  children,
  onClick,
}: React.PropsWithChildren<PlatformButtonProps>): JSX.Element => (
  <button
    className={clsx(
      'flex size-7.5 cursor-pointer items-center justify-center rounded-full ring-[1.5px] ring-[#4b4b4b] hover:bg-gray4 focus:bg-gray4 focus-visible:outline-2 focus-visible:outline-accent2',
      active ? 'bg-gray4 text-gray1' : 'bg-contentbg/50 text-gray3',
    )}
    type="button"
    onClick={onClick}
  >
    {children}
  </button>
)

const Apple = (props: PlatformButtonProps): JSX.Element => (
  <BasePlatformButton {...props}>
    <AppleIcon className="size-5" />
  </BasePlatformButton>
)

const Android = (props: PlatformButtonProps): JSX.Element => (
  <BasePlatformButton {...props}>
    <AndroidIcon className="size-5" />
  </BasePlatformButton>
)

const PlatformButton = {
  Apple,
  Android,
}

export default PlatformButton
