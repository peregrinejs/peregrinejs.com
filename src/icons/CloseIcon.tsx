import React, { forwardRef } from 'react'

import type IconProps from './IconProps'

const CloseIcon = forwardRef<SVGSVGElement, IconProps>(({ ...props }, ref) => (
  <svg
    ref={ref}
    {...props}
    viewBox="0 0 512 512"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M368 368L144 144M368 144L144 368"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="32"
    />
  </svg>
))

CloseIcon.displayName = 'CloseIcon'

export default CloseIcon
