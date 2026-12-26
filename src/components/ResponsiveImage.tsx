import type { ImageProps } from 'next/image'
import type { JSX } from 'react'

import Image from 'next/image'

export type ResponsiveImageProps = ImageProps

const ResponsiveImage = ({
  alt,
  ...props
}: ResponsiveImageProps): JSX.Element => {
  return (
    <Image
      alt={alt}
      {...props}
      style={{ width: '100%', height: 'auto', ...props.style }}
    />
  )
}

export default ResponsiveImage
