import React, { forwardRef } from 'react'

import type IconProps from './IconProps'

const MenuIcon = forwardRef<SVGSVGElement, IconProps>(({ ...props }, ref) => (
  <svg
    ref={ref}
    {...props}
    viewBox="0 0 512 512"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M80 160h352M80 256h352M80 352h352"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeMiterlimit="10"
      strokeWidth="32"
    />
  </svg>
))

MenuIcon.displayName = 'MenuIcon'

export default MenuIcon
