import type { JSX } from 'react'

import { useEffect, useRef } from 'react'

import background from '@public/background.avif'
import background2x from '@public/background@2x.avif'

import heroPlaceholder from './heroPlaceholder'

// Set once the photo has loaded, so that it does not fade in again when
// visitors navigate back to the home page.
let hasLoaded = false

// Files in the memory cache can have no entry. Otherwise, `transferSize` is 0 for a cached file, 300 if the browser revalidated it (a
// fixed size for the headers), and 300 plus the size of the file otherwise.
const isFromCache = (url: string): boolean => {
  const [entry] = performance.getEntriesByName(url, 'resource')

  return entry instanceof PerformanceResourceTiming && entry.transferSize <= 300
}

/**
 * The photo behind the top of the home page, from the `sm` breakpoint up. It
 * fades in over a blurred placeholder.
 *
 * The photo is visible unless the effect hides it, so it also shows without
 * JavaScript. It does not fade if it loads before the effect runs or comes from
 * the browser cache.
 */
const HeroImage = (): JSX.Element => {
  const ref = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const image = ref.current

    // `complete` is also true when there is no image to load, as on phones.
    if (image?.complete && image.naturalWidth > 0) {
      hasLoaded = true
    }

    if (!image || image.complete || hasLoaded) {
      return
    }

    const show = () => {
      delete image.dataset.state
    }

    image.dataset.state = 'hidden'
    image.decode().then(() => {
      hasLoaded = true

      if (isFromCache(image.currentSrc)) {
        show()
      } else {
        image.dataset.state = 'fading'
      }
    }, show)

    return show
  }, [])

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
        <picture>
          {/* This is `sm` in pixels. WebKit bases `rem` here on our root font
              size, which would leave the photo out just above the breakpoint. */}
          <source
            media="(min-width: 640px)"
            srcSet={`${background.src} 1x, ${background2x.src} 2x`}
            type="image/avif"
          />
          {/* It has no `src`, so that phones do not download anything. With
              `sync`, a cached photo shows at once, not after the placeholder. */}
          <img
            ref={ref}
            alt=""
            className="size-full data-[state=hidden]:opacity-0 data-[state=fading]:motion-safe:transition-opacity data-[state=fading]:motion-safe:duration-800"
            decoding="sync"
            fetchPriority="high"
          />
        </picture>
        <div className="absolute inset-0 bg-[linear-gradient(in_srgb,--alpha(var(--color-contentbg)/52%)_33vh,--alpha(var(--color-contentbg)/85%)_80vh,var(--color-contentbg)_100vh)]" />
      </div>
    </div>
  )
}

export default HeroImage
