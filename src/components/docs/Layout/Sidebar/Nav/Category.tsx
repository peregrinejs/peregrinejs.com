import type { JSX } from 'react'
import type React from 'react'

import { useId } from 'react'

export interface CategoryProps {
  heading: string
  children?: React.ReactNode
}

const Category = ({ heading, children }: CategoryProps): JSX.Element => {
  const id = useId()

  return (
    <div>
      <span className="block px-5 pb-1 font-bold" id={id}>
        {heading}
      </span>
      <menu aria-labelledby={id}>{children}</menu>
    </div>
  )
}

export default Category
