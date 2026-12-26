import type { JSX } from 'react'

import Image from 'next/image'

export interface LogoIconProps {
  alt: string
  className?: string
}

const LogoIcon = ({ alt, className }: LogoIconProps): JSX.Element => {
  return (
    <div className={className}>
      <Image
        alt={alt}
        className="size-full"
        height={32}
        src="/peregrine.svg"
        width={32}
      />
    </div>
  )
}

export default LogoIcon
