import React, { forwardRef } from 'react'

import type IconProps from './IconProps'

const SearchIcon = forwardRef<SVGSVGElement, IconProps>(({ ...props }, ref) => (
  <svg
    ref={ref}
    {...props}
    viewBox="0 0 512 512"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M221.09 64a157.09 157.09 0 10157.09 157.09A157.1 157.1 0 00221.09 64z"
      fill="none"
      stroke="currentColor"
      strokeMiterlimit="10"
      strokeWidth="32"
    />
    <path
      d="M338.29 338.29L448 448"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeMiterlimit="10"
      strokeWidth="32"
    />
  </svg>
))

SearchIcon.displayName = 'SearchIcon'

export default SearchIcon
