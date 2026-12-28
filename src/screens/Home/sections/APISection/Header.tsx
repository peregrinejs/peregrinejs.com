import type { JSX } from 'react'

import type Platform from '@src/Platform'

import PlatformSelect from '@src/components/PlatformSelect'

export interface HeaderProps {
  children: React.ReactNode
  platform: Platform
  platformLabel: string
  onPlatformSelect: (platform: Platform) => void
}

const Header = ({
  children,
  platform,
  platformLabel,
  onPlatformSelect,
}: HeaderProps): JSX.Element => {
  return (
    <div className="flex items-center justify-between">
      <h2 className="m-0">{children}</h2>
      <PlatformSelect
        label={platformLabel}
        selectedPlatform={platform}
        onPlatformSelect={onPlatformSelect}
      />
    </div>
  )
}

export default Header
