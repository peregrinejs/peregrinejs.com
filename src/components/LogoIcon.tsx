import type { JSX } from 'react'

import Image from 'next/image'

export interface LogoIconProps {
  className?: string
}

const LogoIcon = ({ className }: LogoIconProps): JSX.Element => {
  return (
    <div className={className}>
      <Image
        alt="Peregrine Logo"
        className="size-full"
        height={32}
        src="/peregrine.svg"
        width={32}
      />
    </div>
  )
}

export default LogoIcon
