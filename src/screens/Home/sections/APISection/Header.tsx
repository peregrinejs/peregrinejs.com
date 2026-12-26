import type { JSX } from 'react'

import { useAtom } from 'jotai'

import platformAtom from '@src/atoms/platformAtom'
import PlatformSelect from '@src/components/PlatformSelect'

export interface HeaderProps {
  children: React.ReactNode
}

const Header = ({ children }: HeaderProps): JSX.Element => {
  const [platform, setPlatform] = useAtom(platformAtom)

  return (
    <div className="flex items-center justify-between">
      <h2 className="m-0">{children}</h2>
      <PlatformSelect
        className="[--platform-button-size:18px] md:[--platform-button-size:20px] lg:[--platform-button-size:22px]"
        selectedPlatform={platform}
        onPlatformSelect={setPlatform}
      />
    </div>
  )
}

export default Header
