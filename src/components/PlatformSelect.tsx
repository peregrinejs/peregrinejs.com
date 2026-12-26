import type { JSX } from 'react'

import clsx from 'clsx'

import type Platform from '@src/Platform'

import PlatformButton from '@src/components/PlatformButton'

export interface PlatformSelectProps {
  selectedPlatform?: Platform
  onPlatformSelect?: (platform: Platform) => void
  className?: string
}

const PlatformSelect = ({
  selectedPlatform,
  onPlatformSelect,
  className,
}: PlatformSelectProps): JSX.Element => {
  const createClickHandler = (platform: Platform) => () => {
    onPlatformSelect?.(platform)
  }

  return (
    <div className={clsx('flex items-center gap-[0.35em]', className)}>
      <PlatformButton.Apple
        active={selectedPlatform === 'ios'}
        onClick={createClickHandler('ios')}
      />
      <PlatformButton.Android
        active={selectedPlatform === 'android'}
        onClick={createClickHandler('android')}
      />
    </div>
  )
}

export default PlatformSelect
