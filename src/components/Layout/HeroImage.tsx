import type { JSX } from 'react'

import background from '@public/background.avif'

import HeroPhoto from './HeroPhoto'
import heroPlaceholder from './heroPlaceholder'

/**
 * The photo behind the top of the home page, from the `sm` breakpoint up. It
 * fades in over a blurred placeholder.
 */
const HeroImage = (): JSX.Element => {
  return (
    <div className="absolute inset-0 -z-10 hidden overflow-hidden sm:block">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 bg-size-[100%_100%]"
        style={{
          backgroundImage: `url(${heroPlaceholder})`,
          height: background.height,
          width: background.width,
        }}
      >
        <HeroPhoto />
        <div className="absolute inset-0 bg-[linear-gradient(in_srgb,--alpha(var(--color-contentbg)/52%)_33vh,--alpha(var(--color-contentbg)/85%)_80vh,var(--color-contentbg)_100vh)]" />
      </div>
    </div>
  )
}

export default HeroImage
