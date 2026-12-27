import type { JSX } from 'react'

export interface LogoIconProps {
  alt: string
  className?: string
}

const LogoIcon = ({ alt, className }: LogoIconProps): JSX.Element => {
  return (
    <div className={className}>
      {/* `next/image` does not optimize SVG files, so it would only add
          JavaScript to every page. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={alt}
        className="size-full"
        decoding="async"
        height={32}
        loading="lazy"
        src="/peregrine.svg"
        width={32}
      />
    </div>
  )
}

export default LogoIcon
