import type { JSX } from 'react'
import type React from 'react'

export interface CategoryProps {
  heading: string
  children?: React.ReactNode
}

const Category = ({ heading, children }: CategoryProps): JSX.Element => {
  return (
    <div>
      <span className="block px-5 pb-1 font-bold">{heading}</span>
      {children}
    </div>
  )
}

export default Category
