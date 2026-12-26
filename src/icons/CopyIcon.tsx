import React, { forwardRef } from 'react'

import type IconProps from './IconProps'

const CopyIcon = forwardRef<SVGSVGElement, IconProps>(({ ...props }, ref) => (
  <svg
    ref={ref}
    {...props}
    viewBox="0 0 512 512"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      fill="none"
      height="336"
      rx="57"
      ry="57"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="32"
      width="336"
      x="128"
      y="128"
    />
    <path
      d="M383.5 128l.5-24a56.16 56.16 0 00-56-56H112a64.19 64.19 0 00-64 64v216a56.16 56.16 0 0056 56h24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="32"
    />
  </svg>
))

CopyIcon.displayName = 'CopyIcon'

export default CopyIcon
