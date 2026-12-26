import type { JSX } from 'react'

import type Platform from '@src/Platform'

import PlatformButton from '@src/components/PlatformButton'

export interface PlatformSelectProps {
  selectedPlatform?: Platform
  onPlatformSelect?: (platform: Platform) => void
}

const PlatformSelect = ({
  selectedPlatform,
  onPlatformSelect,
}: PlatformSelectProps): JSX.Element => {
  const createClickHandler = (platform: Platform) => () => {
    onPlatformSelect?.(platform)
  }

  return (
    <div
      aria-label="Platform"
      className="flex items-center gap-1.5"
      role="group"
    >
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
