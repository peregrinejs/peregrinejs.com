import React, { forwardRef } from 'react'

import type IconProps from './IconProps'

const Circle = forwardRef<SVGSVGElement, IconProps>(({ ...props }, ref) => (
  <svg
    ref={ref}
    {...props}
    viewBox="0 0 2 2"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="1" cy="1" fill="currentColor" r="1" />
  </svg>
))

Circle.displayName = 'Circle'

export default Circle
